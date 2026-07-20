import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from '@/components/ui/card';
import { Loader } from '@/components/Loader';
import { notificationsService } from '@/services/notificationsService';

export function Notifications() {
  const queryClient = useQueryClient();
  const { data: notifications, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: notificationsService.list,
  });

  const markRead = async (id: string) => {
    await notificationsService.markRead(id);
    queryClient.invalidateQueries({ queryKey: ['notifications'] });
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <h1 className="text-2xl font-bold">Notifications</h1>

      {isLoading ? (
        <Loader />
      ) : notifications && notifications.length > 0 ? (
        notifications.map((n) => (
          <Card key={n.id} className={n.read ? 'opacity-60' : ''}>
            <CardContent
              className="flex cursor-pointer items-center justify-between p-4 text-sm"
              onClick={() => !n.read && markRead(n.id)}
            >
              <div>
                <p className="font-medium">{n.type.replaceAll('_', ' ')}</p>
                <p className="text-muted-foreground">{n.message}</p>
              </div>
              {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-sm text-muted-foreground">You&apos;re all caught up.</p>
      )}
    </div>
  );
}
