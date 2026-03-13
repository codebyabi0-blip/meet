import CallList from '@/components/CallList'
import React from 'react'

const RecordingsPage = () => {
  return (
    <section className="flex size-full  relative top-10 flex-col gap-5 text-white">
        <h2 className="font-bold">RecordingsPage</h2>
        <CallList type='recordings'/>
    </section>
  )
}

export default RecordingsPage