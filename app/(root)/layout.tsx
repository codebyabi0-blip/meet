import { AppSidebar } from '@/components/app-sidebar';
import { NavbarPage } from '@/components/NavbarPage';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { TooltipProvider } from "@/components/ui/tooltip"
import { StreamClientProvider } from '@/providers/StreamClientProviderPage';
import { Metadata } from 'next';
import { ReactNode } from 'react';

// import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
 title: "Meet",
  description: "Connecting You To Your Loved Ones !",
  icons:'./icons/logo.svg'
};

const RootLayout = ({ children }: Readonly<{children: ReactNode}>) => {
  return (
    <TooltipProvider delayDuration={0}>
    <main className="relative">
        {/* <SidebarProvider> */}
        <StreamClientProvider>
      <NavbarPage/>

      <div className="flex">
        <AppSidebar/>

        <section className="flex min-h-screen flex-1 flex-col  pb-6  max-md:pb-14 sm:px-14">
          <div className="w-full">{children}</div>
        </section>
      </div>
        </StreamClientProvider>
         {/* </SidebarProvider> */}
    </main>
    </TooltipProvider>
  );
};

export default RootLayout;