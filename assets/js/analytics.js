/**
 * Shared Google Analytics initialization.
 * Loads gtag.js once and configures all tracking IDs.
 */
(function () {
  var trackingIds = ["G-4BGMDBHW9H", "UA-129657838-1"];

  // Load the gtag.js script (using the first tracking ID)
  var script = document.createElement("script");
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=" + trackingIds[0];
  document.head.appendChild(script);

  // Initialize dataLayer and gtag function
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());

  for (var i = 0; i < trackingIds.length; i++) {
    gtag("config", trackingIds[i]);
  }
})();
