import React from 'react';

interface CornerBracketsProps {
  color?: string;
  size?: number;
  className?: string;
}

export const CornerBrackets: React.FC<CornerBracketsProps> = ({
  color = '#00E5FF',
  size = 8,
  className = '',
}) => {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* Top Left */}
      <span
        className="absolute top-0 left-0 border-t-2 border-l-2 transition-all duration-300"
        style={{
          borderColor: color,
          width: `${size}px`,
          height: `${size}px`,
          boxShadow: `0 0 6px ${color}80`,
        }}
      />
      {/* Top Right */}
      <span
        className="absolute top-0 right-0 border-t-2 border-r-2 transition-all duration-300"
        style={{
          borderColor: color,
          width: `${size}px`,
          height: `${size}px`,
          boxShadow: `0 0 6px ${color}80`,
        }}
      />
      {/* Bottom Left */}
      <span
        className="absolute bottom-0 left-0 border-b-2 border-l-2 transition-all duration-300"
        style={{
          borderColor: color,
          width: `${size}px`,
          height: `${size}px`,
          boxShadow: `0 0 6px ${color}80`,
        }}
      />
      {/* Bottom Right */}
      <span
        className="absolute bottom-0 right-0 border-b-2 border-r-2 transition-all duration-300"
        style={{
          borderColor: color,
          width: `${size}px`,
          height: `${size}px`,
          boxShadow: `0 0 6px ${color}80`,
        }}
      />
    </div>
  );
};
