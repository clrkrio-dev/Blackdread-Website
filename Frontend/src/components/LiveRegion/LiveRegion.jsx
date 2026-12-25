import { useCart } from '../../hooks/useCart';

// Screen-reader announcements, for example "Logo Tee, Black, added to bag".
export default function LiveRegion() {
  const { announcement } = useCart();
  return (
    <div className="vh" aria-live="polite">
      {announcement}
    </div>
  );
}
