'use client'
import { useGetCalls } from '@/hooks/useGetCalls'
// import { CallRecording } from '@stream-io/node-sdk';
import { Call ,CallRecording} from '@stream-io/video-react-sdk';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import CardDemo from './cards-demo-2';
import { CalendarCog } from 'lucide-react';
import MeetingCard from './MeetingCard';
import { SlCalender, SlCallEnd } from 'react-icons/sl';
import { h2 } from 'motion/react-client';
import { toast } from 'sonner';
import { GiVideoCamera } from 'react-icons/gi';
import { MdEventSeat } from 'react-icons/md';

const CallList = ({type}:{type:'ended'|'upcoming'|'recordings'}) => {
    const {upcomingCalls,endedCalls,isLoading,recordings}= useGetCalls();
    const [recording, setrecordings] = useState<CallRecording[]>([]);
    const router = useRouter();
    // const Url = process.env.NEXT_PUBLIC_BASE_URL;
    const GetCalls = ()=>{
        switch (type) {
            case 'ended':
                return endedCalls;
            case 'upcoming':
                return upcomingCalls;
            case 'recordings':
                return recording;
            default:
                [];
        }
    }

     const GetNoCallsMessage = ()=>{
        switch (type) {
            case 'ended':
                return 'No Previous Calls';
            case 'upcoming':
                return 'No Upcoming Calls';
            case 'recordings':
                return 'No Recordings ';
            default:
                [];
        }
    }
    useEffect(()=>{
        const fetchRecordings = async ()=>{
            try{
                const callData = await Promise.all(recordings.map((meeting)=>meeting.queryRecordings()))
      
                const callRecording = callData
                .filter(call=>call.recordings.length>0)
                .flatMap(call=> call.recordings);
      
                setrecordings(callRecording);

            }catch(error){
                toast('Try Again After SomeTime.')
            }

        }
        if(type==='recordings')fetchRecordings();
    },[type,recordings])

    const calls = GetCalls();
    console.log(calls);
    const NoCallsMessage= GetNoCallsMessage();
    console.log(type)
  return (
    <div className='grid md:grid-cols-2 gap-5 xl:grid-cols-3'>
        {calls&& calls.length>0?calls.map((meeting:Call|CallRecording)=>{
             const isRecording = type === 'recordings';
            const date = isRecording? 
            (meeting as CallRecording).start_time.toLocaleString()
            :(meeting as Call).state.startsAt?.toLocaleString();
            const discription = isRecording?
            (meeting as CallRecording).filename
            
            :(meeting as Call).state?.custom.discription || 'No Discription';
           

            const id = isRecording?
            (meeting as CallRecording).url
            
            :(meeting as Call).id;
        return <MeetingCard key={id}   type={type} CardClassName='rounded-md ' starthandleClick={()=>{
            router.push(`/meeting/${id}`);
        }}
        CopyhandleClick={()=>{
            navigator.clipboard.writeText(id);
            toast.success('Metting Link Copied')
        }}
        bottomContent={date} bottomHeading={discription} icon={type==='recordings'?<GiVideoCamera/>:type==='upcoming'?<MdEventSeat/>:<SlCallEnd/>}/>
}):
    <h2>{NoCallsMessage}</h2>}

    </div>
  )
}

export default CallList