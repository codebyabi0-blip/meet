import CallList from '@/components/CallList';
import CardDemo from '@/components/cards-demo-2'
import React from 'react'

const UpcomingPage = () => {
  return (
    <section className="flex size-full relative top-10 flex-col gap-5 text-white">
        <h2 className="font-bold">UpcomingPage</h2>
        <div className="CardsLists">
          <CallList type={'upcoming'} />
        </div>
    </section>
  )
}

export default UpcomingPage