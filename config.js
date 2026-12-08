// One place to change links. Every Pay button goes straight to these Paystack pages.
(function () {
  var links = {
    website: "https://paystack.shop/pay/lucy-website",    // ₦80,000 business website
    page: "https://paystack.shop/pay/lucy-order-page",    // ₦35,000 WhatsApp order & booking page
    bot: "https://paystack.shop/pay/lucy-bot",            // ₦70,000 Telegram bot setup
    tracker: "https://paystack.shop/pay/lucy-tracker",    // ₦35,000 simple tracker
    care: "https://paystack.shop/pay/lucy-care",          // ₦10,000/month care plan (subscription)
    consult: "https://paystack.shop/pay/lucy-consult"     // ₦5,000 consultation
  };
  try { localStorage.removeItem("lucy-test"); } catch (e) {}

  window.LUCY_CFG = {
    email: "basseyekpenyong248@gmail.com",
    site: "https://btcbarbie.github.io/basseyonline/",
    live: true,
    pay: links,
    items: {
      website: { name: "Business website", price: "₦80,000", days: 7 },
      page: { name: "WhatsApp order & booking page", price: "₦35,000", days: 3 },
      bot: { name: "Auto-reply Telegram bot", price: "₦70,000 + ₦10,000/month", days: 7 },
      tracker: { name: "Simple tracker", price: "₦35,000", days: 5 },
      care: { name: "Care plan", price: "₦10,000/month", days: 1 },
      consult: { name: "Consultation", price: "₦5,000", days: 2 }
    }
  };
})();
