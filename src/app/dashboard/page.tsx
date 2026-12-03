import { Activity, DollarSign, ShoppingCart, Users } from "lucide-react";
import StatsCard from "./components/StatsCard";

const STATS = [
  { label: "Users", subtitle: "+8 % this month", value: "1248", icon: Users },
  {
    label: "Orders",
    subtitle: "+4 % this month",
    value: "320",
    icon: ShoppingCart,
  },
  {
    label: "Revenue",
    subtitle: "+6 % this month",
    value: "$12,400",
    icon: DollarSign,
  },
  {
    label: "Uptime",
    subtitle: "Last 30 days",
    value: "99.99%",
    icon: Activity,
  },
];

export default function Dashboard() {
  return (
    <div className="">
      <h1 className="font-semibold tracking-wider text-primary">Dashboard</h1>
      <p className="font-normal text-primary/60">Overview Of the workspace.</p>

      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-3">
        {STATS.map((stat) => (
          <StatsCard stat={stat} key={stat.label}/>
        ))}
        <div className="bg-secondary p-4 col-span-1 md:col-span-2">5</div>
        <div className="bg-secondary p-4 col-span-1 md:col-span-2">6</div>
      </div>
    </div>
  );
}
