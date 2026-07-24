const LIGHT_BG_PHOTO =
  'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=1920&q=70&auto=format&fit=crop';
const DARK_BG_PHOTO =
  'https://images.unsplash.com/photo-1435777902907-6ff2bafa0829?w=1920&q=70&auto=format&fit=crop';

/**
 * A theme-aware backdrop shared by the public and dashboard layouts.
 * Light mode: a vibrant, colorful travel photo (hot air balloons) under a
 * light scrim. Dark mode: a colorful aurora photo with a multi-hue gradient
 * mesh layered on top, for a livelier feel without competing with cards.
 */
export function AppBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-white dark:bg-slate-950">
      <img
        src={LIGHT_BG_PHOTO}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover opacity-35 dark:hidden"
      />
      <div className="absolute inset-0 bg-white/55 dark:hidden" />

      <img
        src={DARK_BG_PHOTO}
        alt=""
        aria-hidden="true"
        className="hidden h-full w-full object-cover opacity-35 dark:block"
      />
      <div className="absolute inset-0 hidden bg-slate-950/55 dark:block" />
      <div
        className="absolute inset-0 hidden opacity-45 dark:block"
        style={{
          backgroundImage:
            'radial-gradient(circle at 8% 12%, rgba(99,102,241,0.55), transparent 42%),' +
            'radial-gradient(circle at 88% 8%, rgba(236,72,153,0.45), transparent 42%),' +
            'radial-gradient(circle at 12% 88%, rgba(20,184,166,0.4), transparent 42%),' +
            'radial-gradient(circle at 92% 85%, rgba(251,146,60,0.45), transparent 42%)',
        }}
      />
    </div>
  );
}
