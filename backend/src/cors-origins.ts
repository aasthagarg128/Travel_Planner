export function buildCorsOrigins(): string[] {
  return (
    process.env.CORS_ORIGINS ??
    `${process.env.FRONTEND_URL ?? 'http://localhost:5173'},https://frontend-phi-sage-cauot3ewob.vercel.app`
  )
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}
