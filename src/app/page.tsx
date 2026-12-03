import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Button variant={"secondary"} size={"lg"} asChild>
        <Link href={"/dashboard"} className="flex items-center gap-2">
          <span>Go to Dashboard</span>
          <ExternalLink />
        </Link>
      </Button>
    </div>
  );
}
