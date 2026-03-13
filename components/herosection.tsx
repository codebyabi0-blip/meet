'use client'
import React, { useEffect, useState } from 'react'
import CardDemo from './cards-demo-2'
import { FaPlus } from 'react-icons/fa'
import { BsPersonAdd } from 'react-icons/bs'
import { SlCalender } from 'react-icons/sl'
import { BiCameraMovie } from 'react-icons/bi'
import { useRouter } from 'next/navigation'
import ModalComp from './Modal'
import { useUser } from '@clerk/nextjs'
import { Call, useStreamVideoClient } from '@stream-io/video-react-sdk'
import { toast } from "sonner"
import { Textarea } from './ui/textarea'
import ReactDatePicker from 'react-datepicker'
import { Input } from './ui/input'
import { useGetCalls } from '@/hooks/useGetCalls'

const Herosection = () => {
  const router = useRouter();
  const [meetingState, setMeetingState] = useState<'New-Meeting' | 'Joining-Meeting' | 'Scheduling-Meeting' | 'Scheduling-Meeting-Success' | ''>('');
  
  const [currenttime, setCurrentTime] = useState(new Date());
  const {user} = useUser();
  const client = useStreamVideoClient();
  const [values, setvalues] = useState({
    DateTime:new Date(),
    discription:'',
    link:''
  });
  const {upcomingCalls}=useGetCalls();
  const [callDetails, setcallDetails] = useState<Call>();
  const [UpcomingCallState, setUpcomingCallState] = useState<Call>();
  const handleDateChange = (date: any) => {
    setvalues({
      ...values,
      DateTime: date,
    });
  };
  useEffect(()=>{
    if(upcomingCalls.length>0){
      setUpcomingCallState(Object.values(upcomingCalls).at(-1));
    }
    
  },[upcomingCalls])
  // const createMeeting = async () => {
  //   // Logic for creating meeting
  //   if(!user || !client) return;
  //   try {
  //     if(!values.DateTime){
  //       toast.info('Please Select a Date Time');
  //       return;
  //     }
  //     const id = crypto.randomUUID();
  //     const call = client.call('default',id);
  //     if(!call)throw new Error('Failed to Create Call');
  //     const startsAt = values.DateTime.toISOString() || new Date(Date.now()).toISOString();
  //     const discription = values.discription || 'Instant Meeting'

  //     await call.getOrCreate({
  //       data:{
  //         starts_at:startsAt,
  //         custom:{
  //           discription
  //         }
  //       }
  //     })
      
  //     setcallDetails(call);
  //     if(!values.discription){
  //       router.push(`/meeting/${call.id}`)
  //     }
  //     toast.success('Meeting Created')
  //   } catch (error) {
  //     console.log('error');
  //     toast.error('Failed to create Meeting ');
  //   }

  // }
 const createMeeting = async () => {
  if (!user || !client) return;
  try {
    const id = crypto.randomUUID();
    const call = client.call('default', id);
    if (!call) throw new Error('Failed to Create Call');

    const startsAt = values.DateTime.toISOString() || new Date(Date.now()).toISOString();
    const description = values.discription || 'Instant Meeting'; // Fixed spelling: description

    await call.getOrCreate({
      data: {
        starts_at: startsAt,
        custom: { description }
      }
    });

    setcallDetails(call);

    // Logic: If there's no description, it's an "Instant Meeting", go straight to room
    if (!values.discription) {
      router.push(`/meeting/${call.id}`);
    } else {
      // If it's a scheduled meeting, show the Success Modal (Link copy)
      setMeetingState('Scheduling-Meeting-Success');
    }
    
    toast.success('Meeting Created');
  } catch (error) {
    console.error(error);
    toast.error('Failed to create Meeting');
  }
};



  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000);
    return () => clearInterval(timer);
  }, [])
  const meetingLink = ` ${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${callDetails?.id}`
  return (
    // Changed w-[80%] to w-full with padding and max-width for large screens
    // Changed h-screen to min-h-screen to avoid content cutoff on mobile
    <div className='w-full min-h-screen flex flex-col p-4 md:p-6 lg:p-10 lg:ml-auto lg:w-[82%]'>
      
      {/* Hero Card Section */}
      <section className="w-full mb-6 flex ">
        <CardDemo 
          className='text-4xl md:text-6xl lg:text-7xl' 
          topContent={`${upcomingCalls.length>0?`Upcoming meeting at ${UpcomingCallState})}`:''}`}
          bottomHeading={currenttime.toLocaleTimeString().slice(0,5)} 
          bottomContent={currenttime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        />
      </section>

      {/* Interactive Buttons Grid */}
      {/* Used grid-cols-1 for mobile, 2 for tablets, and 4 for desktops */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        <CardDemo 
          handleClick={() => setMeetingState('New-Meeting')} 
          CardClassName='rounded-xl bg-orange-500 min-h-[180px]' 
          bottomHeading='New Meeting' 
          cardColor='orange'
          bottomContent='Setup a New Recording' 
          icon={<FaPlus size={28}/>} 
        />
        <CardDemo 
          handleClick={() => setMeetingState('Joining-Meeting')} 
          CardClassName='rounded-xl bg-sky-500 min-h-[180px]'
          cardColor='sky' 
          bottomHeading='Join Meeting' 
          bottomContent='Via Invitation Link' 
          icon={<BsPersonAdd size={28}/>} 
        />
        <CardDemo 
          handleClick={() => setMeetingState('Scheduling-Meeting')} 
          CardClassName='rounded-xl bg-purple-500 min-h-[180px]' 
          cardColor='purple'
          bottomHeading='Schedule Meeting' 
          bottomContent='Plan Your Meetings' 
          icon={<SlCalender size={28}/>} 
        />
        <CardDemo 
          handleClick={() => router.push('/recordings')} 
          CardClassName='rounded-xl bg-yellow-500 min-h-[180px]' 
          cardColor='yellow'
          bottomHeading='View Recordings' 
          bottomContent='Check Saved Media' 
          icon={<BiCameraMovie size={28}/>} 
        />
      </section>

      <ModalComp  
       isOpen={meetingState === 'Scheduling-Meeting'}
        onClose={() => setMeetingState('')}
        title='Schedule A Meeting'
        className='text-white '
        handleClick={()=>{createMeeting()
        }} 
        buttonText='Schedule Meeting' >
         <div className="flex flex-col gap-2 5">
          <label htmlFor="" className="text-base text-normal leading-[22px] text-[#ECF0FF]">Add a Discription</label>
          <Textarea onChange={(e)=>{
            setvalues({...values,discription:e.target.value})
          }} className='border-none bg-[#252A41] focus-visible:ring-0 focus-visible-ring-ofsset-09'/>
        
        <div className="flex gap-2 5 w-full flex-col">
           <label htmlFor="" className="text-base text-normal leading-[22px] text-[#ECF0FF]">Select Date And Time</label>
           <ReactDatePicker className='border-1 border-[#252A41] w-full focus:outline-none rounded-xs bg-[#252A41] pl-2 cursor-pointer' selected={values.DateTime} 
           onChange={handleDateChange}
           showTimeSelect
           timeFormat='HH:mm'
           timeIntervals={15}
           timeCaption='time'
           dateFormat={'MMMM d, yyyy h:mm aa'}

           />
           

        </div>
         </div>

      </ModalComp>
      <ModalComp  isOpen={meetingState === 'Scheduling-Meeting-Success'}
        onClose={() => setMeetingState('')}
        title='Meeting Created'
        className='text-center text-white`'
        buttonText='Copy Meeting Link'
        handleClick={()=>{
          navigator.clipboard.writeText(meetingLink);
          toast.success('Link Copied')
        }}
        image='/icons/checked.svg'
        buttonIcon='/icons/copy.svg'>
          </ModalComp>

      <ModalComp 
        isOpen={meetingState === 'New-Meeting'}
        onClose={() => setMeetingState('')}
        title='Start An Instant Meeting'
        className='text-center text-white`'
        buttonText='Start Meeting'
        handleClick={createMeeting}
      />

        <ModalComp 
        isOpen={meetingState === 'Joining-Meeting'}
        onClose={() => setMeetingState('')}
        title='Type Your Meeting Link Here'
        className='text-center text-white`'
        buttonText='Join Meeting'
        handleClick={()=>{
          router.push(`meeting/${values.link}`);
        }}
      >
        <Input
        placeholder='Meeting Link'
        className='border-none bg-[#161925] text-white focus-visible:ring-0'
        onChange={(e)=>{
          setvalues({
            ...values,
            link:e.currentTarget.value
          })
        }}
        />
     </ModalComp>

    </div>
  )
}

export default Herosection
function useToast() {
  throw new Error('Function not implemented.')
}

