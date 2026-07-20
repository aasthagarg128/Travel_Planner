import { useQuery } from '@tanstack/react-query';
import { MapPin } from 'lucide-react';
import { integrationsService } from '@/services/integrationsService';
import { cn } from '@/lib/utils';

const GRADIENTS = [
  'from-blue-500 to-cyan-400',
  'from-purple-500 to-pink-400',
  'from-emerald-500 to-teal-400',
  'from-orange-500 to-amber-400',
  'from-rose-500 to-fuchsia-400',
];

function gradientFor(query: string) {
  let hash = 0;
  for (let i = 0; i < query.length; i++) hash = (hash + query.charCodeAt(i)) % GRADIENTS.length;
  return GRADIENTS[hash];
}

interface DestinationImageProps {
  query: string;
  className?: string;
  showLabel?: boolean;
}

export function DestinationImage({ query, className, showLabel = true }: DestinationImageProps) {
  const { data, isLoading } = useQuery({
    queryKey: ['destination-photo', query],
    queryFn: () => integrationsService.photo(query),
    enabled: Boolean(query),
    staleTime: 60 * 60 * 1000,
  });

  if (isLoading) {
    return <div className={cn('animate-pulse bg-slate-200 dark:bg-slate-800', className)} />;
  }

  if (data?.url) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <img src={data.url} alt={query} className="h-full w-full object-cover" loading="lazy" />
        {showLabel && (
          <span className="absolute bottom-2 left-2 rounded-md bg-black/50 px-2 py-1 text-xs font-medium text-white">
            {query}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex items-center justify-center bg-gradient-to-br text-white',
        gradientFor(query),
        className,
      )}
    >
      <MapPin className="absolute left-2 top-2 h-5 w-5 opacity-70" />
      {showLabel && <span className="px-2 text-center font-semibold">{query}</span>}
    </div>
  );
}
