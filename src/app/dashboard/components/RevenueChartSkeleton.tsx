import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function RevenueChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Skeleton className="h-4 w-10" />
        </CardTitle>
        <CardDescription>
          <Skeleton className="h-4 w-30" />
        </CardDescription>
      </CardHeader>
      <CardContent className="h-[290px]">
        <Skeleton className="h-full w-full" />
      </CardContent>
    </Card>
  );
}
