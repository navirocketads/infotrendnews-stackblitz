// Analytics utilities - currently disabled
// All tracking functions are no-ops to maintain compatibility

export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  // Analytics tracking disabled
  console.log('Analytics disabled - would track:', eventName, parameters);
};

export const trackPageView = (pageName: string) => {
  // Page view tracking disabled
  console.log('Analytics disabled - would track page view:', pageName);
};

export const trackQuizStart = (quizId: string) => {
  // Quiz tracking disabled
  console.log('Analytics disabled - would track quiz start:', quizId);
};

export const trackQuizComplete = (quizId: string, results?: Record<string, any>) => {
  // Quiz completion tracking disabled
  console.log('Analytics disabled - would track quiz complete:', quizId, results);
};

export const trackPurchaseIntent = (productId?: string) => {
  // Purchase intent tracking disabled
  console.log('Analytics disabled - would track purchase intent:', productId);
};