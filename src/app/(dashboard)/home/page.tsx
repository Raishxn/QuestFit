export default function DashboardHomePage() {
  return (
    <div className="space-y-6">
      {/* Hero / Welcome Section */}
      <div className="glass-card p-6">
        <h1 className="font-display text-2xl font-bold text-text-primary mb-1">
          Dashboard
        </h1>
        <p className="text-text-secondary">
          Your fitness journey at a glance
        </p>
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {["XP Today", "Streak", "Level", "Workouts"].map((label) => (
          <div key={label} className="glass-card p-4">
            <p className="text-text-muted text-sm">{label}</p>
            <div className="h-8 rounded bg-elevated animate-pulse mt-2" />
          </div>
        ))}
      </div>

      {/* XP Progress Skeleton */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-text-secondary text-sm">Level Progress</span>
          <span className="text-text-muted text-sm">-- / -- XP</span>
        </div>
        <div className="xp-bar h-3">
          <div className="xp-bar-fill" style={{ width: "0%" }} />
        </div>
      </div>

      {/* Attributes Skeleton */}
      <div className="glass-card p-6">
        <h2 className="font-display text-lg font-bold text-text-primary mb-4">
          Attributes
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { name: "STR", color: "var(--attr-str)", icon: "⚔️" },
            { name: "END", color: "var(--attr-end)", icon: "🛡️" },
            { name: "VIT", color: "var(--attr-vit)", icon: "💚" },
            { name: "AGI", color: "var(--attr-agi)", icon: "⚡" },
          ].map((attr) => (
            <div key={attr.name} className="flex items-center gap-3">
              <span className="text-xl">{attr.icon}</span>
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-text-secondary">{attr.name}</span>
                  <span className="text-text-muted">--</span>
                </div>
                <div className="stat-bar">
                  <div
                    className="stat-bar-fill"
                    style={{ width: "0%", backgroundColor: attr.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-text-muted text-center text-sm py-8">
        Dashboard coming soon — full metrics, charts, and activity feed
      </p>
    </div>
  );
}
