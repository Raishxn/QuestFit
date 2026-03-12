export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-base">
      <div className="glass-card p-8 w-full max-w-md text-center">
        <h1 className="font-display text-3xl font-bold text-text-primary mb-2">
          QuestFit
        </h1>
        <p className="text-text-secondary mb-6">
          Level up your body. Conquer your limits.
        </p>
        <div className="space-y-4">
          <div className="h-12 rounded-lg bg-elevated animate-pulse" />
          <div className="h-12 rounded-lg bg-elevated animate-pulse" />
          <div className="h-12 rounded-lg accent-gradient opacity-60 animate-pulse" />
        </div>
        <p className="text-text-muted text-sm mt-6">
          Login page — coming soon
        </p>
      </div>
    </main>
  );
}
