import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';

// Middleware to validate Clerk session
export const requireAuth = ClerkExpressRequireAuth();

// Middleware to attach user data to request
export const attachUser = async (req, res, next) => {
  if (!req.auth) {
    return next();
  }

  try {
    // Add any custom user data processing here
    req.userId = req.auth.userId;
    next();
  } catch (error) {
    next(error);
  }
};