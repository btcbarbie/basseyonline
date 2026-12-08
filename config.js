// One place to change links.
// LIVE = false: visitors get the "I'll send your payment link" fallback.
// Test: open any designer/order page with ?test=1 and every Pay button goes to the ₦100 TEST_LINK page
// (only on that browser; turn off with ?test=0). Once the ₦100 test works, set LIVE = true.
(function () {
  var LIVE = false;
  var links = {
    website: "https://paystack.shop/pay/lucy-website",    // ₦80,000 business website
    page: "https://paystack.shop/pay/lucy-order-page",    // ₦35,000 WhatsApp order & booking page
    bot: "https://paystack.shop/pay/lucy-bot",            // ₦70,000 Telegram bot setup
    tracker: "https://paystack.shop/pay/lucy-tracker",    // ₦35,000 simple tracker
    care: "https://paystack.shop/pay/lucy-care",          // ₦10,000/month care plan (subscription)
    consult: "https://paystack.shop/pay/lucy-consult"     // ₦5,000 consultation
  };
  var TEST_LINK = "https://paystack.shop/pay/lucy-test";   // temporary ₦100 page, delete after the test
  var testing = false;
  try {
    var t = new URLSearchParams(location.search).get("test");
    if (t === "1") localStorage.setItem("lucy-test", "1");
    if (t === "0") localStorage.removeItem("lucy-test");
    testing = localStorage.getItem("lucy-test") === "1";
  } catch (e) {}

  if (testing && !LIVE) document.addEventListener("DOMContentLoaded", function () {
    var b = document.createElement("div");
    b.textContent = "TEST MODE: every Pay button opens the ₦100 test page";
    b.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:70px;z-index:9999;background:#dc2626;color:#fff;font:600 12px sans-serif;padding:6px 12px;border-radius:999px;pointer-events:none";
    document.body.appendChild(b);
  });

  window.LUCY_CFG = {
    email: "basseyekpenyong248@gmail.com",
    site: "https://btcbarbie.github.io/basseyonline/",
    live: LIVE,
    testing: testing,
    pay: LIVE ? links : testing ? Object.keys(links).reduce(function (o, k) { o[k] = TEST_LINK; return o; }, {}) : {},
    items: {
      website: { name: "Business website", price: "₦80,000", days: 7 },
      page: { name: "WhatsApp order & booking page", price: "₦35,000", days: 3 },
      bot: { name: "Auto-reply Telegram bot", price: "₦70,000 + ₦10,000/month", days: 7 },
      tracker: { name: "Simple tracker", price: "₦35,000", days: 5 },
      care: { name: "Care plan", price: "₦10,000/month", days: 1 }
    }
  };
})();
