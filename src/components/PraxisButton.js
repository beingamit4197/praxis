import { useNavigate } from 'react-router-dom';
import SpecularButton from './SpecularButton';

const VARIANTS = {
  primary: {
    tint: '#ffffff',
    tintOpacity: 0.42,
    blur: 10,
    textColor: '#006251',
    lineColor: '#006251',
    baseColor: '#067D68',
    intensity: 1.25,
    idleIntensity: 0.62,
    thickness: 1.7,
  },
  secondary: {
    tint: '#ffffff',
    tintOpacity: 0.55,
    blur: 12,
    textColor: '#006251',
    lineColor: '#067D68',
    baseColor: '#006251',
    intensity: 1.15,
    idleIntensity: 0.55,
    thickness: 1.55,
  },
};

export default function PraxisButton({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  fullWidth = false,
  className = '',
  onClick,
  disabled = false,
  ...props
}) {
  const navigate = useNavigate();
  const theme = VARIANTS[variant] || VARIANTS.primary;

  return (
    <SpecularButton
      size={size}
      radius={12}
      disabled={disabled}
      href={href}
      className={`praxis-specular praxis-specular--${variant === 'secondary' ? 'secondary' : 'primary'}${fullWidth ? ' praxis-specular--full' : ''}${className ? ` ${className}` : ''}`}
      onClick={(event) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
        if (to && !event.defaultPrevented) navigate(to);
      }}
      {...theme}
      {...props}
    >
      {children}
    </SpecularButton>
  );
}
