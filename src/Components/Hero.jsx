import React from 'react';
import homeImage from '../assets/home.JPG';

const Hero = ({ onExploreMenu, onOrderNow }) => {
  return (
    <section
      id="home"
      className="grid min-h-[calc(100vh-96px)] scroll-mt-24 items-start gap-8 py-6 sm:py-10 md:grid-cols-2 md:gap-10"
    >
      <div className="order-2 space-y-5 self-start md:order-1 md:space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">
          Fresh Flavors Daily
        </p>
        <h1 className="max-w-xl text-3xl font-bold leading-tight sm:text-5xl lg:text-4xl">
          Discover the taste of your favorite food at Tasty Town
        </h1>
        <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-lg">
          Order delicious meals, snacks, and desserts made to brighten your day.
          Fast delivery, fresh ingredients, and flavors you will keep coming back for.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOrderNow}
            className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105 hover:bg-orange-400"
          >
            Order Now
          </button>
          <button
            type="button"
            onClick={onExploreMenu}
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-orange-500 hover:text-orange-500"
          >
            Explore Menu
          </button>
        </div>
      </div>

      <div className="order-1 relative flex justify-center md:order-2 md:justify-end">
        <div className="absolute inset-6 -z-10 rounded-full bg-[#d62016] blur-3xl" />
        <img
          src={homeImage}
          alt="Delicious featured food"
          className="w-full max-w-sm rounded-[2rem] object-cover shadow-[0_20px_80px_rgba(249,115,22,0.22)] sm:max-w-md"
        />
      </div>
    </section>
  );
};

export default Hero;
