import { Skeleton } from '@/components/ui/skeleton';

export default function ArticleLoading() {
  return (
    <div className="container max-w-3xl pt-32">
      <Skeleton className="h-5 w-28" />
      <Skeleton className="mt-8 h-6 w-24 rounded-full" />
      <Skeleton className="mt-4 h-12 w-full" />
      <Skeleton className="mt-3 h-12 w-3/4" />
      <Skeleton className="mt-6 h-16 w-full" />
      <Skeleton className="mt-10 aspect-[16/9] w-full rounded-3xl" />
      <div className="mt-14 space-y-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-5 w-full" />
        ))}
      </div>
    </div>
  );
}
