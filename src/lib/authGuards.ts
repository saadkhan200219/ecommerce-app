import { redirect } from '@tanstack/react-router';
import type { AuthContext } from './auth';


/**
 * Protect routes that require authentication
 * Redirects to login if not authenticated
 */
export const requireAuth = (context: AuthContext) => {
  if (!context.isAuthenticated) {
    throw redirect({ to: '/auth/login' });
  }
};

/**
 * Protect routes that require admin role
 * Redirects to login if not authenticated
 * Redirects to unauthorized page if not admin
 */
export const requireAdmin = (context: AuthContext) => {
  if (!context.isAuthenticated) {
    throw redirect({ to: '/auth/login' });
  }
  
  if (context.user?.role !== 'admin') {
    throw redirect({ to: '/unauth-page' });
  }
};

/**
 * Protect routes that require customer role
 * Redirects to login if not authenticated
 * Redirects to admin dashboard if user is admin
 */
export const requireCustomer = (context: AuthContext) => {
  if (!context.isAuthenticated) {
    throw redirect({ to: '/auth/login' });
  }
  
  if (context.user?.role === 'admin') {
    throw redirect({ to: '/admin/dashboard' });
  }
};

/**
 * Redirect authenticated users away from auth pages
 * Redirects to appropriate dashboard based on role
 */
export const redirectIfAuthenticated = (context: AuthContext) => {
  if (context.isAuthenticated) {
    if (context.user?.role === 'admin') {
      throw redirect({ to: '/admin/dashboard' });
    } else {
      throw redirect({ to: '/shop/home' });
    }
  }
};