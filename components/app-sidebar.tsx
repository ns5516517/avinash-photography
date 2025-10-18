"use client";
import * as React from "react";
import { Compass, GalleryVerticalEnd, Images, Mail } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollArea } from "./ui/scroll-area";

// This is sample data.
const data = {
  navMain: [
    {
      title: "Home",
      url: "/",
      icon: Compass,
    },
    {
      title: "Contact",
      url: "/contact-us",
      icon: Mail,
    },
    {
      title: "Gallery",
      url: "/gallery",
      icon: Images,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathName = usePathname();
  return (
    <Sidebar variant="floating" {...props} className="p-7 pr-0">
      <SidebarHeader className="p-5">
        <Link href="/">
          <span className="text-5xl grid place-items-center font-lavish text-center">
            Avinash Photography
          </span>
        </Link>
      </SidebarHeader>
      <ScrollArea className="h-[calc(100%_-_136px)]">
        <SidebarContent>
          <SidebarGroup className="p-5">
            <SidebarMenu className="gap-2">
              {data.navMain.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="hover:bg-transparent active:bg-transparent">
                    <Link
                      href={item.url}
                      className={`font-medium transition-all py-2 h-auto border  ${
                        pathName === item.url
                          ? " border-background text-foreground "
                          : " text-muted-foreground border-transparent"
                      } `}
                    >
                      {item.icon && <item.icon />}
                      {item.title}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </ScrollArea>
    </Sidebar>
  );
}
