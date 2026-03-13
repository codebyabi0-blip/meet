'use client'
import { DeviceSettings, useCall, VideoPreview } from '@stream-io/video-react-sdk'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import { Button } from './ui/button';

const MeetingSetup = ({setisSetupComplete}:{setisSetupComplete:(value:boolean)=>void}) => {
  const [iscamToggleOn, setiscamToggleOn] = useState(false);
  const call = useCall();

  if(!call){
    // Stream mai call argument doo 
    throw new Error('use call must be used within StreaamCall Component');
    toast.error('Can\'t get call !')
  }

  useEffect(()=>{
    if(iscamToggleOn){
      call?.camera.disable();
      call?.microphone.disable();
    }else{
      call?.camera.enable();
      call?.microphone.enable();
    }
  },[iscamToggleOn,call])
  return (
    <div className="flex py-10 items-center gap-3 h-screen w-full flex-col text-white">
        <h2 className="text-2xl font-bold">Setup</h2>
        <span className='w-full text-center flex flex-col justify-center items-center'>
          <VideoPreview className=''/>
          <div className="flex justify-center items-center gap-3 h-16 ">
            <label htmlFor="" className="flex tems-center justify-center gap-2 fontMedium">
              <input type="checkbox" checked={iscamToggleOn} onChange={(e)=>{setiscamToggleOn(e.target.checked)}} name="" id="" />
              Join With Mic And Camera Turned Off !
            </label>
            <DeviceSettings/>
          </div>
          <Button onClick={()=>{
            call.join();
            setisSetupComplete(true);
          }} className='rounded-md cursor-pointer bg-green-500 px-10 py-3'>
            Join Meeting
          </Button>
          
        </span>

    </div>
  )
}

export default MeetingSetup