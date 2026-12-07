import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg items-center justify-center">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The route you requested does not exist in DevDock. Browse the tool directory or head back to the dock."
        action={
          <div className="flex items-center gap-2">
            <Link href="/tools" className={buttonVariants({ variant: "default" })}>
              Browse tools
            </Link>
            <Link href="/" className={buttonVariants({ variant: "outline" })}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Home
            </Link>
          </div>
        }
      />
    </div>
  );
}
