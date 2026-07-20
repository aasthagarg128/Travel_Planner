import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="text-muted-foreground">This page doesn&apos;t exist, or you took a wrong turn.</p>
      <Link to="/">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}
