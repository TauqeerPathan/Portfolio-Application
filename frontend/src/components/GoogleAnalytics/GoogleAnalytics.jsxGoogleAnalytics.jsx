import React, { useEffect } from "react";

function GoogleAnalytics() {
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

    // Do not initialize if the Measurement ID is missing.
    if (!measurementId || !measurementId.startsWith("G-")) {
      return;
    }

    // Prevent duplicate initialization.
    if (window.googleAnalyticsInitialized) {
      return;
    }

    window.googleAnalyticsInitialized = true;

    // Initialize Google Analytics.
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());

    window.gtag("config", measurementId);

    // Load Google Analytics script.
    const script = document.createElement("script");

    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;

    document.head.appendChild(script);
  }, []);

  return null;
}

export default GoogleAnalytics;
