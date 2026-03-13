"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";


interface CardDemoProps {
  topContent?: string;
  bottomHeading?: string;
  bottomContent?: string;
  handleClick?: ()=>void;
  cardColor?: string;
  className?:string;
  CardClassName?:string;
  icon?: React.ReactNode; // Icon yahan define hoga
}

export default function CardDemo(
  {
     topContent = 'Upcoming Meeting At 12:30PM',
  bottomHeading = '12:04',
  bottomContent = ' Friday, 29March 2024',
  cardColor = '',
  className,
  handleClick,
  CardClassName,
  icon // Icon ko yahan destructure kiya
  }:CardDemoProps
) {
  return (
    <div className={` w-full h-full  group/card  ${CardClassName} `}>
      <div
        className={cn(
          " cursor-pointer gap-8 overflow-hidden relative card h-full w-full rounded-md shadow-xl   mx-auto backgroundImage flex flex-col justify-between p-4",
          cardColor.length===0?"bg-[url(https://images.unsplash.com/photo-1544077960-604201fe74bc?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1651&q=80)] bg-cover":`bg-${cardColor}-600  `,
        )}
        onClick={handleClick}
      >
        <div className="absolute flex  w-full h-full top-0 left-0 transition duration-300 group-hover/card:bg-black opacity-60"></div>
        <div className="flex flex-row items-center space-x-4 z-10">
          {/* <img
            height="100"
            width="100"
            alt="Avatar"
            src="/manu.png"
            className="h-10 w-10 rounded-full border-2 object-cover"
          /> */}
          <div className="flex flex-col">
            <p className={` bg-[#fffff738]  px-2 py-1 rounded-sm  font-bold text-gray-50 relative z-10`}>
              {icon?icon:topContent}
            </p>
          </div>
        </div>
        <div className="text content">
          <div className=" flex gap-2">
          <h1 className={`font-bold  text-gray-50 relative z-10 ${className}`}>
            {bottomHeading}
          </h1>
          {icon?'':<p className="self-end font-normal text-xl">PM</p>}

          </div>
          <p className="font-normal text-sm text-gray-50 relative z-10 my-4">
          {bottomContent}
          </p>
        </div>
      </div>
    </div>
  );
}

