import { type InputHTMLAttributes, type ReactNode, useId, useRef, useState } from 'react';
import { Icon } from './icons';
import './password-field.css';

type PasswordFieldProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  'name' | 'autoComplete' | 'required' | 'minLength' | 'placeholder'
> & {
  label?: string;
  labelAction?: ReactNode;
  className?: string;
};

export function PasswordField({
  label = 'Password',
  labelAction,
  className,
  ...inputProps
}: PasswordFieldProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [visible, setVisible] = useState(false);

  return (
    <div className={`sona-password-field${className ? ` ${className}` : ''}`}>
      <div className="sona-password-field__heading">
        <label htmlFor={id}>{label}</label>
        {labelAction}
      </div>
      <div className="sona-password-field__control">
        <input
          {...inputProps}
          id={id}
          ref={input}
          type={visible ? 'text' : 'password'}
          autoCapitalize="none"
          spellCheck={false}
        />
        <button
          className="sona-password-field__toggle"
          type="button"
          aria-controls={id}
          aria-label={visible ? 'Hide password' : 'Show password'}
          onMouseDown={(event) => {
            if (input.current === event.currentTarget.ownerDocument.activeElement) event.preventDefault();
          }}
          onClick={() => setVisible((previous) => !previous)}
        >
          <Icon name={visible ? 'eye-off' : 'eye'} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
