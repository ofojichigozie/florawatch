import { toast } from 'sonner';

/**
 * Thin wrapper around sonner so the rest of the app never imports
 * `toast` directly. Keeps copy and styling decisions in one place.
 */
export const notify = {
  success: (message: string) => toast.success(message),
  error: (message: string) => toast.error(message),
  info: (message: string) => toast(message),
  loading: (message: string) => toast.loading(message),
  dismiss: (id?: string | number) => toast.dismiss(id),
};
