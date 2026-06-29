import { Skeleton } from '@/components/ui/skeleton';

/** Root route loading skeleton — mirrors the hero layout to avoid CLS. */
export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 pt-28">
      <Skeleton className="h-7 w-64 rounded-full" />
      <div className="flex w-full max-w-3xl flex-col items-center gap-4">
        <Skeleton className="h-12 w-full max-w-2xl" />
        <Skeleton className="h-12 w-full max-w-xl" />
        <Skeleton className="h-12 w-72" />
      </div>
      <Skeleton className="mt-2 h-20 w-full max-w-md" />
      <div className="mt-4 grid w-full max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full" />
        ))}
      </div>
    </div>
  );
}
