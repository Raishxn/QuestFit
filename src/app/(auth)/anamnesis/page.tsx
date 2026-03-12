export default function AnamnesisPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-base">
      <div className="glass-card p-8 w-full max-w-lg text-center">
        <h1 className="font-display text-3xl font-bold text-text-primary mb-2">
          Anamnesis
        </h1>
        <p className="text-text-secondary mb-6">
          Tell us about yourself so we can calculate your goals
        </p>
        <div className="space-y-4">
          {/* Step indicators */}
          <div className="flex gap-2 justify-center mb-6">
            <div className="w-3 h-3 rounded-full bg-accent-primary" />
            <div className="w-3 h-3 rounded-full bg-elevated" />
            <div className="w-3 h-3 rounded-full bg-elevated" />
          </div>
          <div className="h-12 rounded-lg bg-elevated animate-pulse" />
          <div className="h-12 rounded-lg bg-elevated animate-pulse" />
          <div className="h-12 rounded-lg bg-elevated animate-pulse" />
          <div className="h-12 rounded-lg bg-elevated animate-pulse" />
        </div>
        <p className="text-text-muted text-sm mt-6">
          Anamnesis form — coming soon
        </p>
      </div>
    </main>
  );
}
