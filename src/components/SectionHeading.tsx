export default function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-title">{title}</h2>
      {intro && <p className="mt-2 max-w-[56ch] text-body text-muted">{intro}</p>}
    </div>
  );
}
