export const HeroSection = () => {
  return (
    <section className="flex flex-col items-center justify-center py-24 px-8 text-center">
      <h1 className="text-5xl md:text-7xl font-bold font-mono tracking-wider text-accent mb-4">
        Salum Guitars
      </h1>
      <p className="text-lg text-muted max-w-xl mb-8">
        Handcrafted electric guitars, built with passion and precision.
      </p>
      <div className="w-full max-w-3xl h-64 bg-surface rounded-lg flex items-center justify-center text-muted">
        [ Hero Image Placeholder ]
      </div>
    </section>
  );
};
