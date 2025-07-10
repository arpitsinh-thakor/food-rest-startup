import rateLimit from 'next-rate-limit';
import { rateLimits } from './config/rateLimits';

export const createLimiter = (key = 'DEFAULT') => {
  const config = rateLimits[key] || rateLimits.DEFAULT;

  return rateLimit({
    interval: config.interval,
    uniqueTokenPerInterval: 500,
    limit: config.limit,
  });
};
