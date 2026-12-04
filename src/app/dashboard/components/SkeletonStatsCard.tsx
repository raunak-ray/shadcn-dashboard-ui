import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonStatsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <Skeleton className="h-4 w-10" />
        </CardTitle>
        <CardAction>
          <Skeleton className="h-8 w-8 rounded-full" />
        </CardAction>
      </CardHeader>
      <CardContent className="-mt-2 space-y-2">
        {/*<div>
          <h2 className="text-xl mb-2">{stat.value}</h2>
          <p className="font-normal text-muted-foreground text-sm">{stat.subtitle}</p>
        </div>*/}
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-4 w-40" />
      </CardContent>
    </Card>
  );
}
