import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  fill?: string;
  fontSize?: number;
  fontWeight?: number | string;
  letterSpacing?: number;
}

const SvgTextLogo: React.FC<SvgTextLogoProps> = ({
  text,
  className = '',
  fill = 'currentColor',
  fontSize = 24,
  fontWeight = 700,
  letterSpacing = 0,
}) => {
  const textLength = text.length;
  const charWidth = fontSize * 0.6;
  const width = textLength * charWidth + letterSpacing * (textLength - 1) + 40;
  const height = fontSize + 20;
  const x = 20;
  const y = fontSize + 10;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x={x}
        y={y}
        fill={fill}
        fontSize={fontSize}
        fontWeight={fontWeight}
        letterSpacing={letterSpacing}
        dominantBaseline="central"
      >
        {text}
      </text>
    </svg>
  );
};

export default SvgTextLogo;
