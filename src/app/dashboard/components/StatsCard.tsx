import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

export default function StatsCard({
  stat,
}: {
  stat: { label: string; icon: LucideIcon; subtitle: string; value: string };
}) {
  const Icon = stat.icon;
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{stat.label}</CardTitle>
        <CardAction>
          <Icon />
        </CardAction>
      </CardHeader>
      <CardContent className="-mt-2">
        <div>
          <h2 className="text-xl mb-2">{stat.value}</h2>
          <p className="font-normal text-muted-foreground text-sm">{stat.subtitle}</p>
        </div>
      </CardContent>
    </Card>
  );
}
