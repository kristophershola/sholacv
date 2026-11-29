import type { Metadata } from "next";
import { NotFoundContent } from "@/components/NotFoundContent";
import { SITE_METADATA } from "@/data/wedding";

export const metadata: Metadata = {
  title: SITE_METADATA.notFoundTitle,
  description: SITE_METADATA.notFoundDescription,
};

export default function NotFoundPageRoute() {
  return <NotFoundContent />;
}
