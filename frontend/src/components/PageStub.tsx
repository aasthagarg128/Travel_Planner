import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface PageStubProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function PageStub({ title, description, children }: PageStubProps) {
  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardHeader>
        {children && <CardContent>{children}</CardContent>}
      </Card>
    </div>
  );
}
