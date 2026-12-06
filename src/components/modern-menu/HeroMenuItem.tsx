export const HeroMenuItem = ({
  title,
  price,
  imageUrl,
  picturedWith,
  picturedWithPrice,
  onClick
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
      className="w-full flex flex-col mb-6 border-b border-text-muted/10 pb-6 text-left group hover:bg-off-white/50 transition-colors"
    >
      <div className="relative w-full aspect-[4/3] bg-off-white mb-4 overflow-hidden relative">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          loading="lazy" 
        />
        {/* Subtle overlay hint */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
        </div>
      </div>
      <div className="px-4 flex flex-col w-full">
        <div className="flex justify-between items-start mb-2">
          <h2 className="font-display text-2xl font-bold text-text-heading uppercase tracking-normal leading-none flex-1 pr-4">
            {title}
          </h2>
          <span className="font-display text-2xl font-bold text-primary">${price.toFixed(2)}</span>
        </div>
        {picturedWith && picturedWithPrice !== undefined && (
          <p className="text-sm font-body text-text-muted italic bg-accent-yellow/10 border border-accent-yellow/30 px-3 py-1.5 rounded-md self-start inline-flex mt-1">
            Pictured with {picturedWith} <strong className="text-text-heading ml-1">+${picturedWithPrice.toFixed(2)}</strong>. 
          </p>
        )}
      </div>
    </button>
  );
};
