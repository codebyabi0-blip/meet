import React, { ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import Image from 'next/image';
import { div } from 'motion/react-client';

interface MeetingModalProps{
    isOpen:boolean,
    onClose:()=>void,
    title:string,
    className?:string,
    buttonText?:string,
    handleClick?:()=>void,
    children?:ReactNode,
    image?:string,
    buttonIcon?:string,

}

const ModalComp = (
  {
    isOpen,
    onClose,
    title,
    className,
    buttonText,
    handleClick,
    children,
    image,
    buttonIcon,
}:MeetingModalProps
) => {
  
  console.log(isOpen);
  return (
    <div className=''><Dialog  open={isOpen} onOpenChange={onClose}>
  <DialogContent className='bg-[#1C1F2E]'>
    <DialogHeader>
      <div className={`flex flex-col gap-8 ${className} `}>
        {image?<div className='flex align-center justify-center '>
          <Image
        className=''
        alt=''
        width={30}
        height={30}
        src={image||'/icons/share.svg'}/>
        </div>:''}
      <DialogTitle className='text-white'>{title}</DialogTitle>

      {children?<div className={`${className}`}>
        {children}
      </div>:''}
      <DialogDescription>
        
       <button onClick={handleClick} className=' flex gap-2 items-center justify-center cursor-pointer w-full bg-purple-400 px-2 py-3 rounded-md'>
        {buttonIcon? <Image
        className=''
        alt=''
        width={30}
        height={30}
        src={buttonIcon}/>:''}
        <h3 className='text-white font-normal'>{buttonText}</h3>
       </button>
      </DialogDescription>
      </div>
    </DialogHeader>
  </DialogContent>
</Dialog></div>
  )
}

export default ModalComp