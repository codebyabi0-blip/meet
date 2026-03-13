'use client'
import { useParams } from "next/navigation"
import { use } from "react"

interface testingParams{
  params:string
}

const page = ({params}:testingParams) => {
  const {id} = useParams();
  // console.log(param);
  return (
    <div className='text-white text-center'>page {id}</div>
  )
}

export default page