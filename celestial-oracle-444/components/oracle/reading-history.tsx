export function ReadingHistory({
  readings,
}: {
  readings: Array<{
    id: string;
    question: string;
    domain: string;
    character: string;
    tradition: string;
    responseText: string;
    createdAt: Date;
  }>;
}) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-white/5 p-6">
      <h3 className="text-xl font-semibold">Reading history</h3>
      <div className="mt-4 space-y-3">
        {readings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-5 text-sm text-white/60">
            No readings yet.
          </div>
        ) : (
          readings.map((reading) => (
            <div key={reading.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="font-medium">{reading.question}</div>
              <div className="mt-1 text-xs text-white/50">
                {reading.character} · {reading.tradition} · {new Date(reading.createdAt).toLocaleString()}
              </div>
              <div className="mt-3 text-sm leading-7 text-white/75">{reading.responseText}</div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
