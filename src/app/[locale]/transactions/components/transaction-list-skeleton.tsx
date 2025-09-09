import { Skeleton } from '@/components/ui/skeleton';

export function TransactionListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="mb-2 h-7 w-40" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-10 w-36 rounded-md" />
      </div>
      <div className="bg-card text-card-foreground rounded-xl border shadow">
        <div className="border-b px-6 py-4">
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="space-y-4 px-6 py-4">
          {/* Table header skeleton */}
          <div className="grid grid-cols-12 gap-4 pb-2">
            <Skeleton className="col-span-1 h-4" />
            <Skeleton className="col-span-3 h-4" />
            <Skeleton className="col-span-2 h-4" />
            <Skeleton className="col-span-2 h-4" />
            <Skeleton className="col-span-2 h-4" />
            <Skeleton className="col-span-2 h-4" />
          </div>
          {/* Skeleton rows */}
          {[...Array(5)].map((_, i) => (
            <div key={i} className="grid h-12 grid-cols-12 items-center gap-4">
              <Skeleton className="col-span-1 h-4" />
              <Skeleton className="col-span-3 h-4" />
              <Skeleton className="col-span-2 h-4" />
              <Skeleton className="col-span-2 h-4" />
              <Skeleton className="col-span-2 h-4" />
              <div className="col-span-2 flex gap-2">
                <Skeleton className="h-8 w-8 rounded-md" />
                <Skeleton className="h-8 w-8 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
