import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Search />
        </EmptyMedia>
        <EmptyTitle>Page not found</EmptyTitle>
        <EmptyDescription>
          Sorry, we couldn't find the page you're looking for. It may have been
          moved or no longer exists.
        </EmptyDescription>
      </EmptyHeader>

      <EmptyContent className="flex-row justify-center">
        <Button asChild>
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>

        <Button asChild variant="outline">
          <Link href="/">Back to Home</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
