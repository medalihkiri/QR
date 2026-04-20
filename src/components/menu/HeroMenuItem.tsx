/**
 * HeroMenuItem — carte héro plein écran 16/9.
 * Superposition de texte sur dégradé. Retour tactile au toucher.
 */
import { formatPrice } from '../../data/menu';

export const HeroMenuItem = ({
  title,
  price,
  imageUrl,
  picturedWith,
  picturedWithPrice,
  onClick,
}: {
  title: string;
  price: number;
  imageUrl: string;
  picturedWith?: string;
  picturedWithPrice?: number;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className="press-scale w-full text-left block border-b-2 border-ghost"
      aria-label={`Voir les détails de ${title}`}
    >
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="spotlight-scrim absolute inset-0" />

        {/* Badge prix */}
        <div
          className="absolute top-4 right-0 bg-chili px-4 py-2 font-display font-bold text-inverse"
          style={{ fontSize: 18, lineHeight: 1, letterSpacing: '-0.01em' }}
        >
          {formatPrice(price)}
        </div>

        {/* Titre en superposition */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3
            className="font-display font-bold uppercase text-inverse leading-none"
            style={{ fontSize: 'clamp(1.4rem, 6vw, 1.9rem)', lineHeight: 0.92 }}
          >
            {title}
          </h3>
        </div>
      </div>

      {/* Ligne « Présenté avec » */}
      {picturedWith && picturedWithPrice !== undefined && (
        <div className="flex items-center justify-between px-4 py-3 bg-dough border-b border-ghost">
          <p className="font-mono text-[10px] uppercase tracking-widest text-stone">
            ↳ Présenté avec {picturedWith}
          </p>
          <span className="font-mono text-[10px] font-bold text-charcoal">
            +{formatPrice(picturedWithPrice)}
          </span>
        </div>
      )}
    </button>
  );
};
