const faqs = [
  {
    q: "Does Celestial Oracle 444 claim supernatural certainty?",
    a: "No. It offers reflective guidance with explicit boundaries and does not present metaphysical certainty as fact.",
  },
  {
    q: "Can I try it before paying?",
    a: "Yes. The product supports a free trial and then upgrades users into a paid subscription flow.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-10">
      <div className="space-y-4">
        {faqs.map((item) => (
          <div key={item.q} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold">{item.q}</h3>
            <p className="mt-2 text-sm leading-7 text-white/65">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
