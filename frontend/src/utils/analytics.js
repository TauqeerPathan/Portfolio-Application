export const trackEvent = (eventName, eventData = {}) => {
  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: eventName,
    ...eventData,
  });
};
