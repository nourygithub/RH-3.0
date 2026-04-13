const express = require('express');
const router = express.Router();
const db = require('../db/database');
const { v4: uuidv4 } = require('uuid');

// POST /api/contact
router.post('/', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Name, email, subject, and message are required.' });
  }

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  if (message.length < 10) {
    return res.status(400).json({ error: 'Message is too short.' });
  }

  if (message.length > 2000) {
    return res.status(400).json({ error: 'Message is too long (max 2000 characters).' });
  }

  const contact = {
    id: uuidv4(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    phone: phone ? phone.trim() : '',
    subject: subject.trim(),
    message: message.trim(),
    status: 'new',      // new | read | replied | archived
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.get('contacts').push(contact).write();

  res.status(201).json({
    success: true,
    message: 'Thank you! We\'ll be in touch within 1–2 business days.'
  });
});

module.exports = router;
