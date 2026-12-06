export const StickyCategoryNav = ({
  categories,
  activeCategory,
  onSelectCategory,
}: {
  categories: { id: string; name: string }[];
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}) => {
  return (
    <div className="sticky top-0 z-50 bg-paper-white/95 backdrop-blur-md border-b border-text-muted/10 shadow-sm">
      <div className="flex w-full p-2 gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex-1 flex items-center justify-center p-2 rounded-md font-display font-black text-[11px] sm:text-xs uppercase tracking-wider transition-colors min-h-[48px] leading-tight text-center ${
              activeCategory === cat.id
                ? 'bg-primary text-text-inverse shadow-md shadow-primary/30'
                : 'bg-off-white text-text-muted hover:text-text-heading border border-text-muted/10'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
};
