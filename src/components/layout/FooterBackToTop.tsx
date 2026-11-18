"use client";

import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { scrollToId } from "@/lib/utils";

export function FooterBackToTop() {
  return (
    <Button variant="outline" size="sm" icon={<ArrowUp className="h-4 w-4" aria-hidden="true" />} onClick={() => scrollToId("home")}>
      Back to top
    </Button>
  );
}
