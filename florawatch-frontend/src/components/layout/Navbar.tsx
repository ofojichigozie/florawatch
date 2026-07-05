import { LogOut, Sprout } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export function Navbar() {
  const { admin, logout } = useAuth();

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-surface/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
            <Sprout className="h-4 w-4" />
          </div>
          <span className="text-base font-semibold tracking-tight text-ink">FloraWatch</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-ink-muted sm:inline">{admin?.name}</span>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-primary-faint hover:text-ink"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Log out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
