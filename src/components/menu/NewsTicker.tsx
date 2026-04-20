/**
 * NewsTicker — bandeau défilant CSS pur, aucun JS.
 * Texte en français, promotions tunisiennes.
 */

const TICKER_ITEMS = [
  '🔥  Spécial du jour : Le Sandwich Royal — Quantités limitées',
  '⚡  Transformez votre sandwich en DOUBLE pour seulement +4 DT',
  '🧃  Citronnade maison à volonté avec tout menu',
  '⭐  Fait maison · Jamais congelé · Toujours croustillant',
  '📍  Sur place · À emporter · Demandez notre carte fidélité',
  '🌶️  Harissa maison disponible en supplément · Authentiquement tunisien',
];

export const NewsTicker = () => {
  const content = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="w-full overflow-hidden bg-chili"
      style={{ minHeight: 36 }}
      aria-hidden="true"
    >
      <div className="ticker-track py-2">
        {content.map((item, i) => (
          <span
            key={i}
            className="font-mono text-inverse text-[11px] font-bold uppercase tracking-widest px-8 whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
