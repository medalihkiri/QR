import React from 'react';

export const InlineCalloutBanner = ({
  message,
  highlightedText,
  icon
}: {
  message: string;
  highlightedText: string;
  icon?: React.ReactNode;
}) => {
  return (
    <div className="w-full bg-accent-yellow py-5 px-6 flex items-center justify-center text-center my-2 shadow-sm border-y border-text-muted/10">
      {icon && <div className="text-text-heading mr-3">{icon}</div>}
      <p className="font-body text-sm font-bold text-text-heading uppercase tracking-widest leading-snug">
        {message} <strong className="font-display font-black text-primary text-lg ml-1 bg-white/50 px-2 py-0.5 rounded backdrop-blur-sm shadow-sm">{highlightedText}</strong>
      </p>
    </div>
  );
};
