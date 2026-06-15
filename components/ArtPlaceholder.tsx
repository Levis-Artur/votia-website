type ArtPlaceholderProps = {
  label: string;
  className?: string;
  pattern?: "shirt" | "portrait" | "square";
};

export function ArtPlaceholder({
  label,
  className = "",
  pattern = "shirt",
}: ArtPlaceholderProps) {
  return (
    <div className={`placeholder-art ${className}`} role="img" aria-label={label}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.78),transparent_22%),radial-gradient(circle_at_76%_72%,rgba(67,36,93,0.18),transparent_30%)]" />
      <div className="absolute left-8 top-8 h-20 w-20 rounded-full border border-white/55 bg-white/30 blur-sm" />
      <div className="absolute bottom-8 right-8 h-28 w-28 rounded-full bg-sage/35 blur-2xl" />
      {pattern === "shirt" && (
        <div className="absolute inset-x-8 bottom-6 top-8 flex items-center justify-center">
          <div className="relative h-[82%] w-[68%] rounded-b-[2.5rem] rounded-t-[1.5rem] bg-cream/78 shadow-soft">
            <div className="absolute -left-10 top-8 h-28 w-20 rotate-12 rounded-[2rem] bg-cream/70" />
            <div className="absolute -right-10 top-8 h-28 w-20 -rotate-12 rounded-[2rem] bg-cream/70" />
            <div className="absolute left-1/2 top-4 h-12 w-20 -translate-x-1/2 rounded-b-full border-b border-plum/20 bg-milk" />
            <div className="absolute left-1/2 top-1/2 h-32 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-plum/75 via-lavender to-sage/80 opacity-80" />
            <div className="absolute left-1/2 top-1/2 h-20 w-1 -translate-x-1/2 -translate-y-1/2 rotate-12 rounded-full bg-cream/80" />
          </div>
        </div>
      )}
      {pattern === "portrait" && (
        <div className="absolute inset-x-10 bottom-0 top-10">
          <div className="mx-auto h-24 w-24 rounded-full bg-cream/80 shadow-soft" />
          <div className="mx-auto mt-5 h-52 max-w-56 rounded-t-[4rem] bg-cream/75 shadow-soft" />
          <div className="absolute bottom-12 left-1/2 h-24 w-40 -translate-x-1/2 rotate-[-8deg] rounded-full border border-plum/20 bg-white/35" />
        </div>
      )}
      {pattern === "square" && (
        <div className="absolute inset-5 rounded-[1.4rem] border border-white/60 bg-white/25" />
      )}
    </div>
  );
}
