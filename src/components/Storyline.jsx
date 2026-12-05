const Storyline = ({ tagline, overview, noun = "title" }) => (
  <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 border-t border-neutral-900">
    <h2 className="text-2xl font-bold mb-4 text-neutral-100">Storyline</h2>
    {tagline && <p className="mb-3 text-sm italic text-red-400">“{tagline}”</p>}
    <p className="max-w-3xl text-base leading-8 text-neutral-300">
      {overview || `No description is available for this ${noun} yet.`}
    </p>
  </section>
);

export default Storyline;
