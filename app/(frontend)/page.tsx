"use client";
import {
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Banner from "@/components/web/home/banner";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Page() {
  const isMobile = useIsMobile();
  return (
    <>
        {isMobile && <SidebarTrigger className="-ml-1" />}
      <Banner />
    </>
  );
}
