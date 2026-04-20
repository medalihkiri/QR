import { useEffect, useRef } from 'react';

/**
 * StickyCategoryNav — horizontal scroll + CSS snap nav bar.
 * Pills auto-scroll into view when the active category changes.
 * Min 44px tall touch targets. No hover states — :active via press-scale class.
 */
export const StickyCategoryNav = ({
  categories,
  activeCategory,
  onSelectCategory,
}: {
  categories: { id: string; name: string }[];
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}) => {
  const navRef = useRef<HTMLDivElement>(null);
  const activeBtnRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active pill into view
  useEffect(() => {
    activeBtnRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeCategory]);

  return (
    <div
      className="sticky top-0 z-50 border-b-2 border-ghost bg-paper"
      style={{ boxShadow: '0 2px 12px rgba(26,26,26,0.08)' }}
    >
      <div
        ref={navRef}
        className="flex snap-scroll-x no-scrollbar gap-0 px-0 mx-auto w-max max-w-full"
        role="tablist"
        aria-label="Catégories du menu"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              ref={isActive ? activeBtnRef : null}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(cat.id)}
              className="press-scale font-display font-bold uppercase whitespace-nowrap flex-shrink-0 px-5 border-r-2 border-ghost last:border-r-0"
              style={{
                minHeight: 48,
                minWidth: 44,
                fontSize: 11,
                letterSpacing: '0.1em',
                scrollSnapAlign: 'start',
                background: isActive ? 'var(--color-chili)' : 'var(--color-paper)',
                color: isActive ? 'var(--color-inverse)' : 'var(--color-stone)',
                borderBottom: isActive
                  ? '3px solid var(--color-chili-dark)'
                  : '3px solid transparent',
                transition: 'background 150ms ease, color 150ms ease',
              }}
            >
              {cat.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
