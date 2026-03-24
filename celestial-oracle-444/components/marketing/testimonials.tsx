const testimonials = [
  { quote: "It feels spiritual without becoming vague.", name: "Early tester" },
  { quote: "The best part is that it feels grounded.", name: "Beta user" },
  { quote: "It helped me think more clearly about a hard decision.", name: "Launch list member" },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <div key={item.quote} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-white/80">“{item.quote}”</p>
            <div className="mt-4 text-sm text-white/50">— {item.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
