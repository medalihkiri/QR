import { formatPrice } from '../../data/menu';

/**
 * StandardMenuItem — carte grille éditoriale avec vignette + tarification style reçu.
 * Libellés en français, prix en DT.
 */
export const StandardMenuItem = ({
  title,
  description,
  imageUrl,
  aLaCartePrice,
  comboPrice,
  comboName = 'Menu Complet',
  onClick,
}: {
  title: string;
  description: string;
  imageUrl: string;
  aLaCartePrice: number;
  comboPrice: number;
  comboName?: string;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className="press-scale w-full text-left flex gap-0 border-b-2 border-ghost bg-paper"
      style={{ minHeight: 96 }}
      aria-label={`Voir les détails de ${title}`}
    >
      {/* Vignette carrée sans border-radius */}
      <div className="shrink-0 overflow-hidden bg-dough" style={{ width: 96, minHeight: 96 }}>
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
          style={{ display: 'block', height: '100%' }}
          loading="lazy"
        />
      </div>

      {/* Contenu */}
      <div className="flex-1 flex flex-col justify-between px-4 py-3">
        <div>
          <h3
            className="font-display font-bold uppercase text-charcoal leading-none mb-1"
            style={{ fontSize: 15, letterSpacing: '0.04em' }}
          >
            {title}
          </h3>
          <p className="font-body text-stone leading-snug line-clamp-2" style={{ fontSize: 11 }}>
            {description}
          </p>
        </div>

        {/* Tarification style reçu */}
        <div className="flex items-end justify-between mt-2">
          <div>
            <p className="font-mono text-stone uppercase" style={{ fontSize: 9, letterSpacing: '0.15em' }}>
              À LA CARTE
            </p>
            <p className="font-mono text-stone line-through" style={{ fontSize: 12 }}>
              {formatPrice(aLaCartePrice)}
            </p>
          </div>

          <div
            className="flex flex-col items-end px-3 py-2"
            style={{ background: 'var(--color-chili)', minWidth: 88 }}
          >
            <p className="font-mono text-inverse uppercase" style={{ fontSize: 8, letterSpacing: '0.15em', opacity: 0.8 }}>
              {comboName}
            </p>
            <p className="font-display font-bold text-inverse leading-none" style={{ fontSize: 16 }}>
              {formatPrice(comboPrice)}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
};
