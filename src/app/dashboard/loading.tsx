import { Skeleton } from "@/components/ui/skeleton";
import RevenueChartSkeleton from "./components/RevenueChartSkeleton";
import SkeletonStatsCard from "./components/SkeletonStatsCard";
import UserTableSkeleton from "./components/UserTableSkeleton";

export default function DashboardLoading() {
  return (
    <div className="pb-8 flex flex-col gap-2">
      <Skeleton className="h-4 w-30" />
      <Skeleton className="h-4 w-60" />

      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((item) => (
          <SkeletonStatsCard key={item} />
        ))}
        <div className="col-span-1 md:col-span-2">
          {/*<RevenueChart />*/}
          <RevenueChartSkeleton />
        </div>

        <div className="col-span-1 md:col-span-2">
          <UserTableSkeleton />
        </div>
      </div>
    </div>
  );
}
