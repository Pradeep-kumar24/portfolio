import React from 'react';

type MarqueeProps = {
  text: string;
  repeat?: number;
  className?: string;
};

const Marquee = ({ text, repeat = 4, className = '' }: MarqueeProps) => {
  const items = Array.from({ length: repeat });

  return (
    <div id="Marquee" data-type-widget="Marquee" className={`marquee ${className}`}>
      <div className='marquee__track'>
        {items.map((_, i) => (
          <span key={`a-${i}`} className='marquee__item'>
            {text}
            <span className='marquee__sep' aria-hidden='true'>•</span>
          </span>
        ))}
        {items.map((_, i) => (
          <span key={`b-${i}`} className='marquee__item' aria-hidden='true'>
            {text}
            <span className='marquee__sep'>•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
