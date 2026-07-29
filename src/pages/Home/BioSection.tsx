export const BioSection = () => {
  return (
    <section className="py-16 px-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold font-mono text-accent mb-6">About</h2>
      <p className="text-muted leading-relaxed mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="aspect-square bg-surface rounded-lg flex items-center justify-center text-muted"
          >
            [ Image {i} ]
          </div>
        ))}
      </div>
    </section>
  );
};
