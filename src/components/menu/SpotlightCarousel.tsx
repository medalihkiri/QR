import { useRef, useState } from 'react';

interface SpotlightItem {
  id: string;
  label: string;
  title: string;
  sub: string;
  imageUrl: string;
  badge?: string;
}

const SPOTLIGHT_DATA: SpotlightItem[] = [
  {
    id: 'spotlight-1',
    label: "COUP DE CŒUR DU CHEF · AUJOURD'HUI",
    title: 'Le\nSandwich\nRoyal',
    sub: 'À PARTIR DE 14,500 DT',
    imageUrl:
      'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800',
    badge: '🔥 Best-seller',
  },
  {
    id: 'spotlight-2',
    label: 'NOUVEAU',
    title: 'Merguez\nGrillé\nMaison',
    sub: 'À PARTIR DE 16,000 DT · +FRITES +BOISSON',
    imageUrl:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800',
    badge: '⭐ Nouveau',
  },
  {
    id: 'spotlight-3',
    label: 'À PARTAGER',
    title: 'Brik\nau Thon\nCroustillant',
    sub: '8,500 DT · MALSOUKA FRAÎCHE DU JOUR',
    imageUrl:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=800',
  },
];

/**
 * SpotlightCarousel — carrousel plein-écran à défilement natif CSS.
 * scroll-snap-type: x mandatory. Aucune dépendance JS d'animation.
 */
export const SpotlightCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const idx = Math.round(
      scrollRef.current.scrollLeft / scrollRef.current.offsetWidth
    );
    setActiveIdx(idx);
  };

  return (
    <section className="w-full relative" aria-label="Produits mis en avant">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="snap-scroll-x no-scrollbar w-full"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {SPOTLIGHT_DATA.map((item) => (
          <div
            key={item.id}
            className="relative w-full shrink-0"
            style={{ width: '100%', aspectRatio: '4/5', scrollSnapAlign: 'start' }}
          >
            <img
              src={item.imageUrl}
              alt={item.title.replace('\n', ' ')}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="spotlight-scrim absolute inset-0" />

            {item.badge && (
              <span
                className="absolute top-4 left-4 font-mono text-[10px] font-bold text-inverse
                           bg-chili px-2 py-1 uppercase tracking-widest z-10"
              >
                {item.badge}
              </span>
            )}

            <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
              <p
                className="font-mono text-[9px] uppercase tracking-[0.25em] mb-2"
                style={{ color: 'rgba(255,255,255,0.65)' }}
              >
                {item.label}
              </p>
              <h2
                className="font-display font-bold text-inverse leading-none mb-3 uppercase"
                style={{ fontSize: 'clamp(2.2rem, 10vw, 3rem)', lineHeight: 0.9, whiteSpace: 'pre-line' }}
              >
                {item.title}
              </h2>
              <p
                className="font-mono text-[11px] uppercase tracking-widest"
                style={{ color: 'rgba(255,255,255,0.7)' }}
              >
                {item.sub}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Points de navigation */}
      <div className="flex justify-center gap-2 py-3 bg-paper">
        {SPOTLIGHT_DATA.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              if (!scrollRef.current) return;
              scrollRef.current.scrollTo({
                left: i * scrollRef.current.offsetWidth,
                behavior: 'smooth',
              });
            }}
            aria-label={`Voir l'article ${i + 1}`}
            className="press-scale"
            style={{
              height: 4,
              width: i === activeIdx ? 24 : 8,
              borderRadius: 9999,
              background: i === activeIdx ? 'var(--color-chili)' : 'var(--color-ghost)',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              transition: 'width 250ms ease, background 250ms ease',
              minWidth: 8,
            }}
          />
        ))}
      </div>
    </section>
  );
};
