import { type ReactNode } from 'react';

type ButtonColor =
   | 'primary'
   | 'secondary'
   | 'success'
   | 'danger'
   | 'warning'
   | 'info'
   | 'light'
   | 'dark';
interface ButtonProps {
   children: ReactNode;
   color?: ButtonColor;
   outline?: boolean;
   size?: 'sm' | 'md' | 'lg';
   fullWidth?: boolean;
   onClick?: () => void;
}
const Button = ({
   children,
   color = 'primary',
   onClick,
   outline = false,
   size = 'md',
   fullWidth = false,
}: ButtonProps) => {
   const sizeClass = size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : '';
   const variantClass = outline ? `btn-outline-${color}` : `btn-${color}`;
   return (
      <button
         className={`btn ${variantClass} ${sizeClass} ${fullWidth ? 'w-100' : ''} app-btn`}
         onClick={onClick}
      >
         {children}
      </button>
   );
};

export default Button;
