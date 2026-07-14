import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "./Button";

export function AlertBar() {
  return (
    <div className="bg-crimson text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-2.5 text-sm sm:flex-row sm:px-6 lg:px-8">
        <p className="font-medium">{siteConfig.alertText}</p>
        <Button
          href={siteConfig.alertLink}
          variant="outline-white"
          className="!px-4 !py-1.5 !text-xs"
        >
          View Details
        </Button>
      </div>
    </div>
  );
}
