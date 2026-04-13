import React from 'react';

const Container = ({ children }: { children?: React.ReactNode }) => {
  return (
    <div id="Container" data-type-widget="Container" className="w-full mx-auto px-5 max-w-[540px] sm:max-w-[720px] md:max-w-[960px] lg:max-w-[1140px] xl:max-w-[1320px] 2xl:max-w-[1396px]">
      {children}
    </div>
  );
};

export default Container;
