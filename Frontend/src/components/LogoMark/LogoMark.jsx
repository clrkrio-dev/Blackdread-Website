import { BRAND } from '../../data/site';
import './LogoMark.css';

export default function LogoMark({ variant = 'full', className = '' }) {
  const mask = variant === 'full' ? 'mask-full' : 'mask-let';
  const label = variant === 'full' ? `${BRAND.name} logo` : BRAND.name;
  return <span className={`mk ${mask} ${className}`.trim()} role="img" aria-label={label} />;
}
