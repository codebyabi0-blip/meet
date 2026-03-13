'use client';

import Loader from '@/components/Loader';
import MeetingRoom from '@/components/meetingRoom';
import MeetingSetup from '@/components/meetingSetup';
import { useGetCallById } from '@/hooks/useGetCallById';
import { useUser } from '@clerk/nextjs';
import { StreamCall, StreamTheme, useStreamVideoClient } from '@stream-io/video-react-sdk';
import { main } from 'motion/react-client';
import React, { use, useState } from 'react'; // [1] Import 'use' hook
import { toast } from "sonner";

// [2] params is now a Promise in Next.js 15
interface MeetingPageProps {
  params: Promise<{ id: string }>;
}

const MeetingPage = ({ params }: MeetingPageProps) => {
  // [3] Unwrap the params promise using React.use()
  const { id } = use(params);
  const {user,isLoaded}=useUser();
  const [isSetupComplete, setisSetupComplete] = useState(false);
  const {call ,loader}=useGetCallById(id);
  const client = useStreamVideoClient();
   if (!client) { return <div>Initializing video client...</div>; }
 

   if (loader) <Loader/> 
  //  if (!call) { return <div>Call not found</div>; }
     if (!call) return (
    <div className="flex-center h-screen w-full text-white flex-col gap-5">
      <h1 className="text-2xl">Call Not Found</h1>
      <p>Searching for ID: {id}</p>
      <button onClick={() => window.location.reload()} className="bg-blue-500 p-2 rounded">
        Retry Connection
      </button>
    </div>
  );
  return (
    <main className="h-screen w-full">
      <StreamCall call={call}>
        <StreamTheme>
          {!isSetupComplete?<MeetingSetup setisSetupComplete={setisSetupComplete} />:<MeetingRoom/>}
        </StreamTheme>
      </StreamCall>
    </main>
  );
};

export default MeetingPage;
