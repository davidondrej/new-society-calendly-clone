export default function ProfileCard() {
  return (
    <div className="flex flex-col items-center gap-4 fade-in">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan p-[2px]">
        <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center text-3xl font-bold gradient-text">
          A
        </div>
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-text-primary">Alex Morgan</h2>
        <p className="text-text-secondary mt-1">Product Consultant & Advisor</p>
        <p className="text-text-muted text-sm mt-2 max-w-sm">
          Helping startups scale with the right strategy. Pick a time that works for you.
        </p>
      </div>
    </div>
  );
}
