import React from 'react';
import { tokenizeMathChemText } from '../utils/quizLogic';

interface RichSciTextProps {
  text: string;
  className?: string;
}

export const RichSciText: React.FC<RichSciTextProps> = ({ text, className }) => {
  const tokens = tokenizeMathChemText(text);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.type === 'sup') {
          return (
            <sup key={idx} className="font-mono text-[0.72em] leading-none mx-[1px]">
              {token.value}
            </sup>
          );
        }
        if (token.type === 'sub') {
          return (
            <sub key={idx} className="font-mono text-[0.72em] leading-none mx-[1px]">
              {token.value}
            </sub>
          );
        }
        return <React.Fragment key={idx}>{token.value}</React.Fragment>;
      })}
    </span>
  );
};
