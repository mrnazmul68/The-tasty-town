import React from 'react';

const SearchResults = ({ query, results, onAddToCart, onRemoveFromCart, cartItems }) => {
  if (!query.trim()) {
    return null;
  }

  return (
    <section className="py-8 sm:py-10">
      {results.length > 0 && (
        <div className="mb-6 space-y-2">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
            Search Results
          </p>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Showing matches for "{query}"
          </h2>
        </div>
      )}

      {results.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 px-6 py-12 text-center">
          <p className="text-lg font-semibold">Nothing found</p>
          <p className="mt-2 text-sm text-slate-300">Try another name or category.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <article
              key={item._id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/70 p-1 shadow-lg backdrop-blur">
                  <button
                    type="button"
                    onClick={() => onRemoveFromCart(item._id)}
                    disabled={!cartItems[item._id]}
                    className="rounded-full px-3 py-2 text-slate-200 transition-colors duration-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center text-sm font-semibold text-white">
                    {cartItems[item._id] || 0}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item._id)}
                    className="rounded-full bg-orange-500 px-3 py-2 text-white transition-colors duration-200 hover:bg-orange-400"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="rounded-full bg-orange-500/15 px-3 py-1 text-sm font-bold text-orange-400">
                    {'\u09F3'}{item.price}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  {item.category}
                </p>
                <p className="text-sm leading-6 text-slate-300">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default SearchResults;
