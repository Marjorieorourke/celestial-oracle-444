const features = [
  { title: "Multiple guide personas", body: "Choose the style of guidance that fits your moment." },
  { title: "Grounded, not fantasy", body: "Built with ethical boundaries and practical reflection." },
  { title: "Journal + memory", body: "Keep insights and revisit patterns over time." },
  { title: "Quantum reflection layer", body: "Explore uncertainty and emergence as bounded reflective ideas." },
  { title: "Free trial to Pro conversion", body: "Launch with a low-friction entry point and convert engaged users." },
  { title: "Launch-ready architecture", body: "Next.js, Prisma, Stripe, auth, and API routes for a real rollout." },
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h3 className="text-xl font-semibold">{feature.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/65">{feature.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
