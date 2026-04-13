import React from 'react';
import Marquee from './Marquee';
import Container from './Container';
import ImageReveal from './ImageReveal';

const HomeBanner = () => {
  return (
    <section id="HomeBanner" data-type-widget="HomeBanner" className='overflow-hidden'>
      <div className='relative h-full min-h-[calc(100vh-70px)] flex flex-col justify-center'>
        <Container>
          <div className="grid grid-cols-12 px-5 mb-10">
            <div className="col-span-12 lg:col-span-3 ">
              <div className='relative z-2 flex justify-center flex-col'>
                <p className='fontfamily-dance text-[1em] lg:text-[1.3em]'>
                  Hi, I'm,
                </p>
                <h1 className='fontfamily-dance text-[2rem] lg:text-[3em]'>
                  Pradeep kumar
                </h1>
              </div>
            </div>
            <div className="col-span-6">
            </div>
            <div className="col-span-3">
              <div className='relative z-2 flex justify-center flex-col items-center'>
              </div>
            </div>
          </div>
        </Container>

        <div className='w-full z-1 max-w-[1000px] md:absolute bottom-0 left-0 right-0 mx-auto'>
          <ImageReveal topImage="/profile9.png" revealImage="/profile5.png" />
        </div>

        <div className='z-[0] font-bebas tracking-[10.2px] absolute bottom-0 left-0 w-full text-[4em] lg:text-[10em] leading-none font-bold'>
          <Marquee text='UI Developer' />
        </div>

      </div>
    </section>
  );
};

export default HomeBanner;
