const BACKGROUND_PHOTO =
  'https://images.unsplash.com/photo-1448518340475-e3c680e9b4be?w=1920&q=70&auto=format&fit=crop';

/**
 * A subtle, fixed photo backdrop shared by the public and dashboard layouts.
 * Heavily muted so it reads as texture rather than a loud photo, keeping
 * foreground text and cards fully legible in both themes.
 */
export function AppBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <img
        src={BACKGROUND_PHOTO}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover opacity-[0.06] dark:opacity-[0.14]"
      />
      <div className="absolute inset-0 bg-white/90 dark:bg-slate-950/85" />
    </div>
  );
}
