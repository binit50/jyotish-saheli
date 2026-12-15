/* Backend contract for the production version.
 *
 * Nothing here is connected. Every call throws NotConnectedError until `config.connected`
 * is set and real endpoints exist. The UI catches that error and shows honest "needs server"
 * states. It never fakes a calculation, a payment or a report.
 *
 * SECURITY RULES
 *  - No secret ever lives in frontend code. Razorpay key_secret, the AI key and the email key
 *    stay on the server. The browser may only receive the public Razorpay key_id from the server.
 *  - The ₹199 amount is fixed on the server when the order is created. The client never sends it.
 *  - A report is released only after the server verifies the Razorpay signature
 *    (HMAC SHA256 of order_id|payment_id with the key secret).
 *
 * SERVER PIPELINE
 *  1. POST /api/chart            birth details -> structured chart JSON from an ephemeris engine
 *                                (for example Swiss Ephemeris, Lahiri ayanamsa): lagna, Moon sign and
 *                                nakshatra, Venus, 5th/7th houses and lords, D9, yogas found by rules.
 *  2. POST /api/orders           create Razorpay order -> { orderId, keyId }
 *  3. POST /api/orders/verify    verify signature on the server -> { paid: true }
 *  4. POST /api/reports          after verified payment:
 *                                 a. compute chart (step 1) and store it
 *                                 b. AI writes explanation ONLY from the structured JSON + answers,
 *                                    in the visitor's language, labelling tradition vs fact
 *                                 c. render the PDF (Devanagari-capable fonts) in that language
 *                                 d. email the PDF; store a delivery record
 *  5. Admin dashboard            separate authenticated app: orders, payment status, report status,
 *                                resend email, language split, failed jobs.
 */
(function (JS) {
  'use strict';

  class NotConnectedError extends Error {
    constructor(what) { super(what + ' is not connected in this prototype.'); this.name = 'NotConnectedError'; }
  }

  const config = { connected: false, baseUrl: '/api' };

  async function post(path, body, label) {
    if (!config.connected) throw new NotConnectedError(label);
    const res = await fetch(config.baseUrl + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(label + ' failed with status ' + res.status);
    return res.json();
  }

  JS.api = {
    config,
    NotConnectedError,
    calculateChart: (birth, lang) => post('/chart', { birth, lang }, 'The chart calculation engine'),
    createOrder: (lang) => post('/orders', { product: 'full-report', lang }, 'Payment'),
    verifyPayment: (payload) => post('/orders/verify', payload, 'Payment verification'),
    requestReport: (orderId, answers, birth, lang) => post('/reports', { orderId, answers, birth, lang }, 'Report generation')
  };
})(window.JS = window.JS || {});
