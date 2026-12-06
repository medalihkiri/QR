export const StandardMenuItem = ({
  title,
  description,
  imageUrl,
  aLaCartePrice,
  comboPrice,
  comboName = "Combo",
  onClick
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
      className="w-full px-4 py-5 flex gap-4 border-b border-text-muted/10 text-left group hover:bg-off-white transition-colors cursor-pointer"
    >
      <div className="w-[100px] h-[100px] shrink-0 bg-off-white rounded-lg overflow-hidden shadow-sm">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          loading="lazy" 
        />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-medium text-lg text-text-heading uppercase tracking-wide leading-tight mb-1">{title}</h3>
          <p className="font-body text-xs text-text-muted leading-relaxed line-clamp-2 pr-2">{description}</p>
        </div>
        <div className="mt-3 flex justify-between items-end">
          <div className="flex flex-col text-left">
             <span className="text-[9px] text-text-muted uppercase font-bold tracking-widest mb-0.5">A La Carte</span>
             <span className="text-sm font-body font-bold text-text-muted/60 line-through">${aLaCartePrice.toFixed(2)}</span>
          </div>
          <div className="flex flex-col text-right bg-primary/10 px-3 py-1.5 rounded-md border border-primary/20 group-hover:bg-primary group-hover:border-primary transition-colors">
             <span className="text-[10px] text-primary-dark uppercase font-black tracking-widest mb-0.5 group-hover:text-text-inverse/80 transition-colors">{comboName}</span>
             <span className="text-lg font-display font-bold text-primary leading-none group-hover:text-text-inverse transition-colors">${comboPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </button>
  );
};
