// Authentication utility functions

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}

// Simulated authentication functions
export const authService = {
  // Google OAuth Sign In
  signInWithGoogle: async (): Promise<User> => {
    // In a real app, this would integrate with Google OAuth
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: '1',
          name: 'John Google User',
          email: 'john.google@example.com',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150'
        });
      }, 1000);
    });
  },

  // GitHub OAuth Sign In
  signInWithGitHub: async (): Promise<User> => {
    // In a real app, this would integrate with GitHub OAuth
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: '2',
          name: 'Jane GitHub User',
          email: 'jane.github@example.com',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
        });
      }, 1000);
    });
  },

  // Email/Password Sign Up
  signUpWithEmail: async (fullName: string, email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'test@example.com') {
          reject(new Error('Email already exists'));
        } else {
          resolve({
            id: '3',
            name: fullName,
            email: email,
          });
        }
      }, 1500);
    });
  },

  // Sign Out
  signOut: async (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(resolve, 500);
    });
  },

  // Get Current User
  getCurrentUser: async (): Promise<User | null> => {
    // In a real app, this would check authentication state
    return new Promise((resolve) => {
      setTimeout(() => {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
          resolve(JSON.parse(savedUser));
        } else {
          resolve(null);
        }
      }, 500);
    });
  }
};