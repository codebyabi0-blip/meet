"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarRail
} from "@/components/ui/sidebar"

import { sidebarLinks } from "@/app/data/data"

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" className="bg-[#1C1F2E] overflow-visible border-none z-20">
      <SidebarHeader/>
      <SidebarContent>
        <SidebarMenu>
          {sidebarLinks.map((item) => {
            const isActive = pathname === item.route

            return (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton className="py-6"
                  asChild
                  isActive={isActive}
                  tooltip={item.label}
                >
                  <Link
                    href={item.route}
                    className="flex items-center gap-3"
                  >
                    <Image
                      src={item.imgURL}
                      alt={item.label}
                      width={20}
                      height={20}
                      className="opacity-80"
                    />
                    <span className="group-data-[state=collapsed]:hidden">{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarRail className="bg-[#252A41] hover:bg-[#0E78F9] w-1.5 opacity-100"/>
      <SidebarFooter />
    </Sidebar>
  )
}