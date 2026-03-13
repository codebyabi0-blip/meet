import { useUser } from "@clerk/nextjs";
import { Call, useStreamVideoClient } from "@stream-io/video-react-sdk";
import { useEffect, useMemo, useState } from "react";

export const useGetCalls= ()=>{
    const [calls, setcalls] = useState<Call []>([]);
    const [isLoading, setisLoading] = useState(false);
    const client = useStreamVideoClient();
    const {user} = useUser();

    useEffect(()=>{
        const LoadCalls= async()=>{
            if(!client||
                !user?.id) return ;

                setisLoading(true);
        try {
            const {calls}= await client?.queryCalls({
            sort:[{
                field:'starts_at',
                direction:-1
            }],
            filter_conditions:{
                starts_at:{$exists:true},
                $or:[
                   { created_by_user_id:user.id},
                   {members:{$in:[user.id]}}

                ]
            }
            })
            // console.log('Result from api ',calls)
            setcalls(calls);
        } catch (error) {
            console.log(error)
        }finally{
            setisLoading(false);
        }
           
        }
        LoadCalls();
    },[client,user?.id])

    const now = new Date(); //  getting now time and date if it is after now then 
    // it is endedCalls if before then upcoming calls 
    console.log('Raw StartsAt:', calls.map(c => c.state.startsAt));

    const endedCalls = calls.filter(({state:{startsAt,endedAt}}:Call)=>{
        return (startsAt&& new Date(startsAt)<now || !!endedAt)
    });
     const upcomingCalls = useMemo(() => {
        return calls.filter(({ state: { startsAt } }: Call) => {
            return startsAt && new Date(startsAt) > now;
        }); // Filter ends here
    }, [calls]);
    // const upcomingCalls = calls.filter(({state:{startsAt}}:Call)=>{
    //     return (startsAt&& new Date(startsAt)>now);
    // });
    console.log('upcoming Calls',upcomingCalls); // why giving [] empty array jbhi upaar calls mein calls aa rhi h 
    console.log('ended Calls',endedCalls);

    return{
        endedCalls,
        upcomingCalls,
        recordings:calls,
        isLoading
    }
}