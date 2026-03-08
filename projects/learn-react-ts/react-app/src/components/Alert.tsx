import type { ReactNode } from 'react';

interface AlertProps {
   children: ReactNode;
   onClose: () => void;
   variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info';
}
const Alert = ({ children, onClose, variant = 'primary' }: AlertProps) => {
   return (
      <div
         className={`alert alert-${variant} alert-dismissible fade show app-alert`}
         role="alert"
      >
         {' '}
         <span className="alert-icon">ℹ</span>
         <span>{children}</span>
         <button
            type="button"
            className="btn-close"
            onClick={onClose}
            data-bs-dismiss="alert"
            aria-label="Close"
         />
      </div>
   );
};

export default Alert;
