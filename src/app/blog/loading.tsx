import { Skeleton } from '@/components/ui/skeleton';

export default function BlogLoading() {
  return (
    <div className="container pt-32">
      <Skeleton className="h-5 w-28" />
      <div className="mt-10 flex flex-col items-center gap-4">
        <Skeleton className="h-7 w-40 rounded-full" />
        <Skeleton className="h-12 w-96 max-w-full" />
        <Skeleton className="h-16 w-full max-w-2xl" />
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="aspect-[16/10] w-full rounded-3xl" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-6 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
