export interface User {
  id: string;
  name: string;
  role: 'admin' | 'customer';
}

export interface AuthContext {
  isAuthenticated: boolean;
  user: User | null;
}

// Get current auth state - replace with your actual implementation
export const getAuthContext = (): AuthContext => {
  // Example: Get from localStorage, Redux, Context, etc.
//   const userStr = localStorage.getItem('user');
//   const user = userStr ? JSON.parse(userStr) : null;
  return {
    isAuthenticated: true,
    user: {
      id: '1',
      name: 'Saad Khan',
      role: 'admin', // or 'customer'
    },
  };
};