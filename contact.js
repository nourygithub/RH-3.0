const express = require('express');
const router = express.Router();
const db = require('../db/database');
const bcrypt = require('bcryptjs');

// ── Auth middleware ──
function requireAuth(req, res, next) {
  if (req.session && req.session.adminId) return next();
  res.status(401).json({ error: 'Unauthorized' });
}

// ── POST /api/admin/login ──
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required.' });

  const admin = db.get('admins').find({ username: username.trim() }).value();
  if (!admin) return res.status(401).json({ error: 'Invalid credentials.' });

  const valid = bcrypt.compareSync(password, admin.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials.' });

  req.session.adminId = admin.id;
  req.session.username = admin.username;
  res.json({ success: true, username: admin.username });
});

// ── POST /api/admin/logout ──
router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

// ── GET /api/admin/me ──
router.get('/me', requireAuth, (req, res) => {
  res.json({ username: req.session.username });
});

// ── POST /api/admin/change-password ──
router.post('/change-password', requireAuth, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) return res.status(400).json({ error: 'Both fields required.' });
  if (newPassword.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters.' });

  const admin = db.get('admins').find({ id: req.session.adminId }).value();
  if (!bcrypt.compareSync(currentPassword, admin.password)) {
    return res.status(401).json({ error: 'Current password is incorrect.' });
  }

  db.get('admins').find({ id: req.session.adminId })
    .assign({ password: bcrypt.hashSync(newPassword, 10) })
    .write();

  res.json({ success: true, message: 'Password updated.' });
});

// ════════════════════════════════════════
// RESERVATIONS
// ════════════════════════════════════════

// GET /api/admin/reservations
router.get('/reservations', requireAuth, (req, res) => {
  const { status, date, search, page = 1, limit = 20 } = req.query;
  let list = db.get('reservations').value();

  if (status && status !== 'all') list = list.filter(r => r.status === status);
  if (date) list = list.filter(r => r.date === date);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.phone.includes(q)
    );
  }

  // Sort newest first
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const total = list.length;
  const start = (parseInt(page) - 1) * parseInt(limit);
  const paginated = list.slice(start, start + parseInt(limit));

  res.json({
    reservations: paginated,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit))
  });
});

// PATCH /api/admin/reservations/:id
router.patch('/reservations/:id', requireAuth, (req, res) => {
  const { status, notes } = req.body;
  const validStatuses = ['confirmed', 'cancelled', 'completed', 'no-show'];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status.' });
  }

  const res_ = db.get('reservations').find({ id: req.params.id });
  if (!res_.value()) return res.status(404).json({ error: 'Not found.' });

  const update = { updatedAt: new Date().toISOString() };
  if (status) update.status = status;
  if (notes !== undefined) update.adminNotes = notes;

  res_.assign(update).write();
  res.json({ success: true, reservation: res_.value() });
});

// DELETE /api/admin/reservations/:id
router.delete('/reservations/:id', requireAuth, (req, res) => {
  const item = db.get('reservations').find({ id: req.params.id }).value();
  if (!item) return res.status(404).json({ error: 'Not found.' });
  db.get('reservations').remove({ id: req.params.id }).write();
  res.json({ success: true });
});

// ════════════════════════════════════════
// CONTACTS
// ════════════════════════════════════════

// GET /api/admin/contacts
router.get('/contacts', requireAuth, (req, res) => {
  const { status, search, page = 1, limit = 20 } = req.query;
  let list = db.get('contacts').value();

  if (status && status !== 'all') list = list.filter(c => c.status === status);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.subject.toLowerCase().includes(q)
    );
  }

  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const total = list.length;
  const start = (parseInt(page) - 1) * parseInt(limit);
  const paginated = list.slice(start, start + parseInt(limit));

  res.json({ contacts: paginated, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
});

// PATCH /api/admin/contacts/:id
router.patch('/contacts/:id', requireAuth, (req, res) => {
  const { status, adminNotes } = req.body;
  const validStatuses = ['new', 'read', 'replied', 'archived'];
  if (status && !validStatuses.includes(status)) return res.status(400).json({ error: 'Invalid status.' });

  const item = db.get('contacts').find({ id: req.params.id });
  if (!item.value()) return res.status(404).json({ error: 'Not found.' });

  const update = { updatedAt: new Date().toISOString() };
  if (status) update.status = status;
  if (adminNotes !== undefined) update.adminNotes = adminNotes;

  item.assign(update).write();
  res.json({ success: true, contact: item.value() });
});

// DELETE /api/admin/contacts/:id
router.delete('/contacts/:id', requireAuth, (req, res) => {
  const item = db.get('contacts').find({ id: req.params.id }).value();
  if (!item) return res.status(404).json({ error: 'Not found.' });
  db.get('contacts').remove({ id: req.params.id }).write();
  res.json({ success: true });
});

// ════════════════════════════════════════
// STATS
// ════════════════════════════════════════

router.get('/stats', requireAuth, (req, res) => {
  const reservations = db.get('reservations').value();
  const contacts = db.get('contacts').value();

  const today = new Date().toISOString().split('T')[0];
  const todayRes = reservations.filter(r => r.date === today && r.status === 'confirmed');

  // Upcoming (next 7 days)
  const upcoming = reservations.filter(r => {
    const d = new Date(r.date);
    const now = new Date(); now.setHours(0,0,0,0);
    const week = new Date(); week.setDate(week.getDate() + 7);
    return d >= now && d <= week && r.status === 'confirmed';
  });

  res.json({
    reservations: {
      total: reservations.length,
      confirmed: reservations.filter(r => r.status === 'confirmed').length,
      cancelled: reservations.filter(r => r.status === 'cancelled').length,
      todayCount: todayRes.length,
      upcomingWeek: upcoming.length
    },
    contacts: {
      total: contacts.length,
      new: contacts.filter(c => c.status === 'new').length,
      read: contacts.filter(c => c.status === 'read').length
    }
  });
});

// ════════════════════════════════════════
// SETTINGS
// ════════════════════════════════════════

router.get('/settings', requireAuth, (req, res) => {
  res.json(db.get('settings').value());
});

router.patch('/settings', requireAuth, (req, res) => {
  const allowed = ['restaurantName', 'phone', 'address', 'hours', 'maxPartySize', 'reservationOpenDays'];
  const update = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) update[key] = req.body[key];
  }
  db.set('settings', { ...db.get('settings').value(), ...update }).write();
  res.json({ success: true, settings: db.get('settings').value() });
});

module.exports = router;
