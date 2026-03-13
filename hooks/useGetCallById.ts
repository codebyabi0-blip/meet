import { Call, useStreamVideoClient} from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";


export const useGetCallById=(id:string | string[])=>{
    const client = useStreamVideoClient();
    const [loader, setloader] = useState(true);
    const [call, setcall] = useState<Call>();
    console.log('from hook got id '+id);
    useEffect(()=>{
      if(!client || !id){
        console.dir(client);
        console.log('got no client ')
        return
      };
      console.log('from hook got client')
        
            const LoadCall= async()=>{
                const {calls}= await client.queryCalls({
                    filter_conditions:{
                        id:id
                    }
                })
                if(calls.length>0)setcall(calls[0]);

                setloader(false);
            }
            LoadCall()
        
    },[client,id])

    return {call ,loader}
}
