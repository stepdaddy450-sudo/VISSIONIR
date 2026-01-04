import React from 'react'
import SubscribeForm from '../components/SubscribeForm'

const Subscribe = () => {
  return (
    <main className="pt-20 pb-24">
      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-4xl font-bold mb-2 ">Subsc<span className=" bg-linear-to-r from-orange-500 to-red-800 text-transparent bg-clip-text tracking-tight">ribe</span></h1>
        <p className="text-neutral-400 mb-8">Pick a package that suits your needs and complete checkout to start your subscription.</p>

        <div className="bg-neutral-900/40 rounded-xl p-6">
          <SubscribeForm />
        </div>

      </div>
    </main>
  )
}

export default Subscribe
