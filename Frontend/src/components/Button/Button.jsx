import { Link } from 'react-router-dom';
import './Button.css';

/**
 * A router link when `to` is given, an anchor link when `href` is given,
 * otherwise a button.
 * variant "solid" (default) or "ghost"; any other props go straight to the element.
 */
export default function Button({ href, to, variant = 'solid', className = '', children, ...rest }) {
  const classes = ['btn', variant === 'ghost' && 'ghost', className].filter(Boolean).join(' ');

  if (to) {
    return (
      <Link className={classes} to={to} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
