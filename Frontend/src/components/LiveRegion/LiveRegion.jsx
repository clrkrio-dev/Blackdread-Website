import { useCart } from '../../hooks/useCart';

export default function LiveRegion() {
  const { announcement } = useCart();
  return (
    <div className="vh" aria-live="polite">
      {announcement}
    </div>
  );
}
