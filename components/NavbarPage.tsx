"use client";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState } from "react";
import { SidebarTrigger } from "./ui/sidebar";
import { IoMenu } from "react-icons/io5";

export function NavbarPage({FirstButton='Default Txt'}) {
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full ">
      <Navbar className="bg-[#1C1F2E] py-7">
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <div className="flex items-center gap-4">
            <NavbarButton variant="secondary"><SidebarTrigger className="text-white"/></NavbarButton>
            <NavbarButton variant="secondary"  >
              <Avatar onClick={()=>{}} className="lg:size-[47px] sm:size-[40px]  ">
  <AvatarImage  src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
            </NavbarButton>
          </div>
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <div className="flex items-center gap-4">
            <NavbarButton variant="secondary"><SidebarTrigger  icon=<IoMenu/> className="text-white  "/></NavbarButton>
            <NavbarButton variant="secondary"  >
              <Avatar className="lg:size-[47px] sm:size-[40px]  ">
  <AvatarImage  src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
            </NavbarButton>
          </div>
          </MobileNavHeader>

          {/* <MobileNavMenu
          
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          > */}
            {/* {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">{item.name}</span>
              </a>
            ))} */}
            {/* hello
          </MobileNavMenu> */}
        </MobileNav>
      </Navbar>

      {/* Navbar */}
    </div>
  );
}
