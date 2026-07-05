import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * UI components never call auth.service or AuthContext directly -
 * they go through this hook.
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
