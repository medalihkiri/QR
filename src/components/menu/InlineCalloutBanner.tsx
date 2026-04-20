import React from 'react';

/**
 * InlineCalloutBanner — full-bleed promotional strip.
 * Chili-red background, large Oswald text. High visual weight, utilitarian.
 */
export const InlineCalloutBanner = ({
  message,
  highlightedText,
  icon,
}: {
  message: string;
  highlightedText: string;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className="w-full bg-chili flex items-center justify-center gap-3 px-5 py-5"
      style={{
        minHeight: 64,
        borderTop: '2px solid var(--color-chili-dark)',
        borderBottom: '2px solid var(--color-chili-dark)',
      }}
    >
      {icon && (
        <span className="text-inverse shrink-0" style={{ fontSize: 22 }}>
          {icon}
        </span>
      )}

      <p
        className="font-display font-bold text-inverse uppercase text-center leading-snug"
        style={{ fontSize: 15, letterSpacing: '0.07em' }}
      >
        {message}{' '}
        <span
          className="font-display font-black"
          style={{
            color: 'var(--color-inverse)',
            fontSize: 20,
            display: 'inline-block',
            borderBottom: '3px solid rgba(255,255,255,0.5)',
            lineHeight: 1,
          }}
        >
          {highlightedText}
        </span>
      </p>
    </div>
  );
};
