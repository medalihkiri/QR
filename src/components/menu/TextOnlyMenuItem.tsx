import { formatPrice } from '../../data/menu';

/**
 * TextOnlyMenuItem — style menu imprimé classique.
 * Ligne pointillée entre le nom et le prix. Prix en DT.
 */
export const TextOnlyMenuItem = ({
  title,
  description,
  price,
}: {
  title: string;
  description: string;
  price: number;
}) => {
  return (
    <div className="w-full px-4 py-4 border-b-2 border-ghost bg-paper" style={{ minHeight: 64 }}>
      {/* Ligne titre avec pointillés */}
      <div className="flex items-baseline gap-1 mb-1">
        <h3
          className="font-display font-bold uppercase text-charcoal shrink-0"
          style={{ fontSize: 14, letterSpacing: '0.06em', lineHeight: 1.1 }}
        >
          {title}
        </h3>
        <span
          className="flex-1 self-end mb-[3px]"
          style={{ borderBottom: '2px dotted var(--color-ghost)', minWidth: 16 }}
        />
        <span
          className="font-display font-bold text-chili shrink-0"
          style={{ fontSize: 14, letterSpacing: '-0.01em', lineHeight: 1 }}
        >
          {formatPrice(price)}
        </span>
      </div>

      {/* Description — style reçu monospace */}
      <p
        className="font-mono text-stone uppercase"
        style={{ fontSize: 9, letterSpacing: '0.12em', lineHeight: 1.5 }}
      >
        {description}
      </p>
    </div>
  );
};
