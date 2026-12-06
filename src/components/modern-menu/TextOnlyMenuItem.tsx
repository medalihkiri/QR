export const TextOnlyMenuItem = ({
  title,
  description,
  price
}: {
  title: string;
  description: string;
  price: number;
}) => {
  return (
    <div className="px-4 py-4 border-b border-text-muted/10 bg-paper-white">
      <div className="flex justify-between items-start mb-1 gap-4">
        <h3 className="font-body font-bold text-base text-text-heading leading-tight">{title}</h3>
        <span className="font-body font-bold text-text-body">${price.toFixed(2)}</span>
      </div>
      <p className="font-body text-xs text-text-muted pr-6 leading-relaxed">{description}</p>
    </div>
  );
};
