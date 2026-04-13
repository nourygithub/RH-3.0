<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Contact | RH Raleigh</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@200;300;400&display=swap" rel="stylesheet">
<style>
:root{--cream:#F5F0E8;--warm:#FAF8F4;--charcoal:#1C1C1A;--mid:#5A5751;--gold:#B8975A;--gold-light:#D4B483;--stone:#C8BFB0;--pale:#EDE8DF;--red:#C0392B;--green:#2E7D54;}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
body{background:var(--warm);color:var(--charcoal);font-family:'Jost',sans-serif;font-weight:300;min-height:100vh;}

nav{display:flex;align-items:center;justify-content:space-between;padding:1.2rem 3rem;border-bottom:1px solid rgba(184,151,90,.15);background:var(--warm);}
.nav-logo{font-family:'Cormorant Garamond',serif;font-size:1.1rem;letter-spacing:.35em;text-transform:uppercase;color:var(--charcoal);text-decoration:none;}
.nav-back{font-size:.7rem;letter-spacing:.2em;text-transform:uppercase;color:var(--mid);text-decoration:none;transition:color .3s;}
.nav-back:hover{color:var(--gold);}

.page{max-width:700px;margin:0 auto;padding:4rem 2rem 6rem;display:grid;grid-template-columns:1fr 1.5fr;gap:4rem;align-items:start;}
@media(max-width:640px){.page{grid-template-columns:1fr;gap:2.5rem;padding:2.5rem 1.4rem 4rem;}}

.page-eyebrow{font-size:.63rem;letter-spacing:.3em;text-transform:uppercase;color:var(--gold);margin-bottom:.9rem;}
.page-title{font-family:'Cormorant Garamond',serif;font-size:clamp(2rem,5vw,2.8rem);font-weight:300;line-height:1.1;margin-bottom:1.2rem;}
.page-title em{font-style:italic;}
.page-body{font-size:.83rem;line-height:1.85;color:var(--mid);margin-bottom:2.5rem;}

.info-item{display:flex;align-items:flex-start;gap:.9rem;margin-bottom:1.4rem;}
.info-icon{width:16px;height:16px;color:var(--gold);flex-shrink:0;margin-top:2px;}
.info-text{font-size:.82rem;line-height:1.7;color:var(--mid);}
.info-text strong{color:var(--charcoal);font-weight:400;}

/* ── Form ── */
.form-col{}
.field{margin-bottom:1.3rem;}
.field-label{font-size:.63rem;letter-spacing:.22em;text-transform:uppercase;color:var(--gold);margin-bottom:.55rem;display:block;}
input,select,textarea{width:100%;padding:.85rem 1rem;background:var(--pale);border:1px solid rgba(184,151,90,.2);color:var(--charcoal);font-family:'Jost',sans-serif;font-size:.88rem;font-weight:300;outline:none;transition:border .3s;resize:none;border-radius:0;appearance:none;}
input::placeholder,textarea::placeholder{color:var(--stone);}
input:focus,select:focus,textarea:focus{border-color:var(--gold);background:var(--warm);}
select{cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23B8975A' d='M6 8L1 3h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 1rem center;}
.field-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.char-count{font-size:.68rem;color:var(--stone);text-align:right;margin-top:.3rem;}

.btn-gold{background:var(--charcoal);color:var(--cream);padding:1rem 2rem;font-family:'Jost',sans-serif;font-size:.72rem;font-weight:400;letter-spacing:.2em;text-transform:uppercase;border:none;cursor:pointer;transition:all .3s;width:100%;margin-top:.3rem;}
.btn-gold:hover{background:var(--gold);}
.btn-gold:disabled{opacity:.5;cursor:not-allowed;}

.alert{padding:.9rem 1.2rem;border-left:3px solid;margin-bottom:1.2rem;font-size:.82rem;line-height:1.6;display:none;}
.alert.error{border-color:var(--red);background:rgba(192,57,43,.08);color:var(--red);}
.alert.success{border-color:var(--green);background:rgba(46,125,84,.08);color:var(--green);}
.alert.show{display:block;}

.success-state{display:none;text-align:center;padding:2rem 0;}
.success-state.show{display:block;}
.check-circle{width:56px;height:56px;border-radius:50%;border:1px solid var(--green);display:flex;align-items:center;justify-content:center;margin:0 auto 1.5rem;color:var(--green);}
</style>
</head>
<body>

<nav>
  <a href="/" class="nav-logo">RH &nbsp;Raleigh</a>
  <a href="/" class="nav-back">← Back to Gallery</a>
</nav>

<div class="page">
  <!-- Left: info -->
  <div class="info-col">
    <p class="page-eyebrow">Get In Touch</p>
    <h1 class="page-title">We'd love<br>to hear<br><em>from you</em></h1>
    <p class="page-body">Whether you have a question about our collections, need design advice, or want to learn about our trade program — our team is here to help.</p>

    <div class="info-item">
      <svg class="info-icon" viewBox="0 0 16 16" fill="none"><path d="M3 2h3l1.5 3.5L6 7a8 8 0 004 4l1.5-1.5L15 11v3a1 1 0 01-1 1A13 13 0 012 3a1 1 0 011-1z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>
      <div class="info-text"><strong>(984) 789-3260</strong><br>Mon – Sat 10 AM – 7 PM<br>Sun 10 AM – 6 PM</div>
    </div>
    <div class="info-item">
      <svg class="info-icon" viewBox="0 0 16 16" fill="none"><path d="M8 1.5a4.5 4.5 0 014.5 4.5c0 3-4.5 8.5-4.5 8.5S3.5 9 3.5 6A4.5 4.5 0 018 1.5z" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="6" r="1.5" stroke="currentColor" stroke-width="1.2"/></svg>
      <div class="info-text"><strong>The Gallery at North Hills</strong><br>4120 Lassiter Mill Rd<br>Raleigh, NC 27609</div>
    </div>
    <div class="info-item">
      <svg class="info-icon" viewBox="0 0 16 16" fill="none"><rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" stroke-width="1.2"/><path d="M2 5.5l6 4 6-4" stroke="currentColor" stroke-width="1.2"/></svg>
      <div class="info-text">We typically respond<br>within <strong>1–2 business days</strong></div>
    </div>
  </div>

  <!-- Right: form -->
  <div class="form-col">
    <div id="alert" class="alert error"></div>

    <div id="formWrap">
      <div class="field-row">
        <div class="field">
          <label class="field-label">Your Name *</label>
          <input type="text" id="cName" placeholder="Jane Smith" autocomplete="name">
        </div>
        <div class="field">
          <label class="field-label">Phone</label>
          <input type="tel" id="cPhone" placeholder="(919) 555-0100" autocomplete="tel">
        </div>
      </div>
      <div class="field">
        <label class="field-label">Email Address *</label>
        <input type="email" id="cEmail" placeholder="you@example.com" autocomplete="email">
      </div>
      <div class="field">
        <label class="field-label">Subject *</label>
        <select id="cSubject">
          <option value="">Select a topic…</option>
          <option>Collections & Furniture</option>
          <option>Interior Design Services</option>
          <option>Custom Orders</option>
          <option>Trade Program</option>
          <option>Delivery & Installation</option>
          <option>RH Rooftop Restaurant</option>
          <option>Gift Registry</option>
          <option>Other</option>
        </select>
      </div>
      <div class="field">
        <label class="field-label">Message *</label>
        <textarea id="cMessage" rows="5" placeholder="How can we help you?" maxlength="2000" oninput="document.getElementById('charCount').textContent = this.value.length + ' / 2000'"></textarea>
        <div class="char-count" id="charCount">0 / 2000</div>
      </div>
      <button class="btn-gold" id="btnContact">Send Message</button>
    </div>

    <div class="success-state" id="successState">
      <div class="check-circle">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h3 style="font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:300;margin-bottom:.8rem;">Message <em style="font-style:italic;">received</em></h3>
      <p style="font-size:.84rem;line-height:1.8;color:var(--mid);">Thank you for reaching out. A member of our team will be in touch within 1–2 business days.</p>
      <a href="/" style="display:inline-block;margin-top:2rem;font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);text-decoration:none;border-bottom:1px solid var(--gold);padding-bottom:2px;">Return to Gallery</a>
    </div>
  </div>
</div>

<script>
document.getElementById('btnContact').addEventListener('click', async () => {
  const btn = document.getElementById('btnContact');
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value;
  const message = document.getElementById('cMessage').value.trim();
  const phone = document.getElementById('cPhone').value.trim();

  hideAlert();
  if (!name || !email || !subject || !message) { showAlert('Please fill in all required fields.'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAlert('Please enter a valid email address.'); return; }
  if (message.length < 10) { showAlert('Please write a bit more in your message.'); return; }

  btn.disabled = true; btn.textContent = 'Sending…';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, subject, message })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Something went wrong.');
    document.getElementById('formWrap').style.display = 'none';
    document.getElementById('successState').classList.add('show');
  } catch(e) {
    showAlert(e.message);
    btn.disabled = false; btn.textContent = 'Send Message';
  }
});

function showAlert(msg) {
  const el = document.getElementById('alert');
  el.textContent = msg; el.className = 'alert error show';
}
function hideAlert() { document.getElementById('alert').className = 'alert error'; }
</script>
</body>
</html>
