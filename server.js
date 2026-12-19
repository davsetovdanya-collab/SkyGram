// SMS-вход для SkyGram через Twilio Verify. Запуск: npm install && npm start
const express = require('express'), cors = require('cors'), rateLimit = require('express-rate-limit');
const tw = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
const VS = process.env.TWILIO_VERIFY_SID;
const app = express();
app.set('trust proxy', 1);
app.use(cors(), express.json());
const limit = rateLimit({ windowMs: 60 * 60 * 1000, max: 10 }); // защита от спама SMS
app.post('/send', limit, async (req, res) => {
  try { await tw.verify.v2.services(VS).verifications.create({ to: req.body.phone, channel: 'sms' }); res.json({ ok: true }); }
  catch (e) { res.status(400).json({ ok: false, error: e.message }); }
});
app.post('/verify', limit, async (req, res) => {
  try {
    const r = await tw.verify.v2.services(VS).verificationChecks.create({ to: req.body.phone, code: req.body.code });
    res.json({ ok: r.status === 'approved' });
  } catch (e) { res.status(400).json({ ok: false }); }
});
app.listen(process.env.PORT || 3000);
