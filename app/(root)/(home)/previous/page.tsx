import CallList from '@/components/CallList'
import React from 'react'

const PreviousPage = () => {
  return (
    <section className="flex size-full  relative top-10  flex-col gap-5 text-white">
        <h2 className="font-bold">PreviousPage</h2>
        <div className="endedcallLists">
          <CallList type='ended'/>
        </div>
    </section>
  )
}

export default PreviousPage