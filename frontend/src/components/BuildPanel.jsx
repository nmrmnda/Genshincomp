import { Sparkles, Swords, Shield, Gem } from "lucide-react";

/**
 * Compact build panel: artifact set, main stats (Sands/Goblet/Circlet),
 * substats priority and (optionally) weapon options.
 */
export default function BuildPanel({ build, weapons = true, compact = false, testId }) {
  if (!build) return null;
  return (
    <div
      data-testid={testId}
      className={`space-y-4 ${compact ? "text-sm" : "text-base"}`}
    >
      <section>
        <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80 flex items-center gap-2">
          <Sparkles className="h-3 w-3" />
          Artifact Set
        </p>
        <p
          className="mt-1 text-white/95"
          style={{ fontFamily: "'Cinzel', serif", letterSpacing: "0.02em" }}
        >
          {build.artifact_set || build.artifact}
        </p>
        {build.artifact_note ? (
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">
            {build.artifact_note}
          </p>
        ) : null}
      </section>

      <section>
        <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80 flex items-center gap-2">
          <Gem className="h-3 w-3" />
          Main Stats
        </p>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {["Sands", "Goblet", "Circlet"].map((k) => {
            const val =
              (build.main_stats && (build.main_stats[k] || build.main_stats[k.toLowerCase()])) ||
              "—";
            return (
              <div
                key={k}
                className="rounded-lg border border-white/10 bg-[#0A0F1D]/60 px-3 py-2"
              >
                <p className="text-[10px] uppercase tracking-widest text-slate-500">
                  {k}
                </p>
                <p className="text-white/90 text-sm mt-0.5">{val}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80 flex items-center gap-2">
          <Shield className="h-3 w-3" />
          Substat Priority
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(build.substats || []).map((s, i) => (
            <span
              key={s + i}
              className="text-xs px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-slate-200"
            >
              <span className="text-yellow-500/70 mr-1">{i + 1}.</span>
              {s}
            </span>
          ))}
        </div>
      </section>

      {weapons && build.weapons ? (
        <section>
          <p className="text-[10px] uppercase tracking-[0.24em] text-yellow-500/80 flex items-center gap-2">
            <Swords className="h-3 w-3" />
            Weapon Options
          </p>
          <div className="mt-2 space-y-2">
            {[
              { key: "premium", label: "Premium", tint: "text-yellow-300", ring: "border-yellow-500/30" },
              { key: "gacha", label: "Budget", tint: "text-sky-300", ring: "border-sky-500/30" },
              { key: "f2p", label: "F2P", tint: "text-emerald-300", ring: "border-emerald-500/30" },
            ].map(({ key, label, tint, ring }) => {
              const w = build.weapons[key];
              if (!w) return null;
              return (
                <div
                  key={key}
                  className={`rounded-lg border ${ring} bg-white/[0.02] p-3`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-white/95 text-sm font-medium">{w.name}</p>
                    <span className={`text-[10px] uppercase tracking-widest ${tint}`}>
                      {label}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] mt-0.5">{w.type}</p>
                  {w.note ? (
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      {w.note}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
