import { InputHTMLAttributes, forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PasswordInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label, error, id, className = '', ...rest }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-medium text-ink">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            type={isVisible ? 'text' : 'password'}
            className={`w-full rounded-lg border border-border bg-white px-3.5 py-2.5 pr-11 text-sm text-ink placeholder:text-ink-faint focus:border-primary ${
              error ? 'border-status-critical' : ''
            } ${className}`}
            aria-invalid={Boolean(error)}
            {...rest}
          />
          <button
            type="button"
            onClick={() => setIsVisible((prev) => !prev)}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-faint hover:text-ink-muted"
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {error && <span className="text-xs text-status-critical">{error}</span>}
      </div>
    );
  },
);

PasswordInput.displayName = 'PasswordInput';
