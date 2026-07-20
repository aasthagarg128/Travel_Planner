import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';

export function Profile() {
  const { user } = useAuth();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-2xl font-bold">Profile</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal information</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <Input defaultValue={user?.name} />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <Input defaultValue={user?.email} disabled />
          </div>
          <Button className="self-start">Save changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Travel preferences</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Travel style, budget range, favorite cuisine, and preferred language settings will appear here.
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Security</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Change password and manage connected accounts (Google, GitHub).
        </CardContent>
      </Card>
    </div>
  );
}
