JYOTISH SAHELI - Frontend prototype
===================================

WHAT THIS IS
A mobile-first, bilingual (Hindi / English) Vedic astrology relationship-pattern website.
It is a plain HTML, CSS and JavaScript project. There is no build step and no package to install.

FILES
  index.html          Page shell
  css/styles.css      All styling
  js/i18n.js          Hindi and English strings, language helper
  js/content.js       Questions, answer weights, pattern text, report outline, validation
  js/api.js           Backend contract (NOT connected; every call throws "not connected")
  js/art.js           Inline SVG artwork (kundli, diya mark, icons)
  js/app.js           Views, state and event handling
  README.txt          This file

There are no image files. All artwork is inline SVG drawn by js/art.js.

HOW TO RUN LOCALLY
Option 1 (simplest): double-click index.html to open it in a modern browser
(Chrome, Edge, Firefox, Safari).

Option 2 (local server, closer to production). In this folder run ONE of:
  python3 -m http.server 8000
  npx serve .
Then open http://localhost:8000

FONTS
Fonts (Marcellus, Mukta, Tiro Devanagari Hindi) load from Google Fonts, so an internet
connection is needed to see the intended typography. Offline, the site still works with
fallback fonts. To self-host, download those three families and add @font-face rules
in css/styles.css.

LANGUAGE
The chosen language is saved in the browser (localStorage key: jyotish-saheli-lang).
To see the first-visit language screen again, clear site data for the page.

PROTOTYPE LIMITS
  - No planetary calculation is done. Chart observations show "Calculation not connected".
  - The Get Full Report - Rs 199 button is a demo and takes no payment.
  - No report or PDF is generated and no email is sent.
  - Birth details stay in the browser page and are not sent anywhere.

BACKEND PREPARATION
See the comment at the top of js/api.js for the planned server pipeline:
chart calculation, Razorpay order creation and server-side verification, AI explanation,
PDF generation, email delivery and an admin dashboard.
Never put API keys or secrets in frontend code.
