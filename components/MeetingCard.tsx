"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { FaCopy } from "react-icons/fa";


interface MeetigCardProps {
  topContent?: string;
  bottomHeading?: string;
  bottomContent?: string;
  starthandleClick?: ()=>void;
  CopyhandleClick?: ()=>void;
  className?:string;
  type:'upcoming'|'ended'|'recordings'
  CardClassName?:string;
  icon?: React.ReactNode; // Icon yahan define hoga
}

export default function MeetingCard(
  {
     topContent = 'Upcoming Meeting At 12:30PM',
  bottomHeading = '12:04',
  bottomContent = ' Friday, 29March 2024',
  className,
  type,
  starthandleClick,
   CopyhandleClick,
  CardClassName,
  icon // Icon ko yahan destructure kiya
  }:MeetigCardProps
) {
    /// Make It responsive for ended calls also 
  return (
    <div className={` w-full h-full  group/card bg-[#252A41]  ${CardClassName} `}>
      <div
        className={cn(
          "gap-3 overflow-hidden relative card h-full w-full rounded-md shadow-xl hover:border-purple-500 hover:border-2  mx-auto backgroundImage flex flex-col  justify-between p-4",
        )}
      >
        <div className="absolute pointer-events-none flex   w-full h-full top-0 left-0 transition duration-300"></div>
        <div className="flex flex-row items-center space-x-4 z-10">
          <div className="flex flex-col">
            <p className={` bg-[#fffff738]  px-2 py-1 rounded-sm  font-bold text-gray-50 relative z-10`}>
              {icon?icon:topContent}
            </p>
          </div>
        </div>
        <div className="text content flex flex-col gap-2 ">
          <div className=" flex gap-2">
          <h1 className={`font-bold  text-gray-50 relative z-10 ${className}`}>
            {bottomHeading}
          </h1>
          {icon?'':<p className="self-end font-normal text-xl">PM</p>}

          </div>
          <p className="font-normal text-sm text-gray-50 relative z-10 ">
          {bottomContent}
          </p>
        </div>
        {/* // check these on all pages items-center */}
        <div className={`Buttons pt-5 flex ${type==='recordings'?'justify-center':''} gap-10`}>
           {type==='recordings'?'':
            <div className="">
                <AvatarGroup className="grayscale">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/maxleiter.png"
            alt="@maxleiter"
          />
          <AvatarFallback>LR</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage
            src="https://github.com/evilrabbit.png"
            alt="@evilrabbit"
          />
          <AvatarFallback>ER</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
            </div>}
           
            {type==='upcoming' || type ==='recordings'? <div className="flex gap-1.5">
                <Button onClick={starthandleClick} className="py-2 px-4 font-medium cursor-pointer  bg-green-500">
                   {type==='recordings'?'Play':'Start'} 
                </Button>
                <Button onClick={CopyhandleClick} className="py-2 px-4 font-medium cursor-pointer  bg-[#161925]">
                    {type==='recordings'?`Download Recording` :'Copy Invitation Link'} {<FaCopy/>}
                </Button>
            </div>:''}
           
        </div>
      </div>
    </div>
  );
}

