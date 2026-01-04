import React from 'react'
import video1 from '../assets/video1.mp4'
import video2 from '../assets/video2.mp4'

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20 px-4">
      
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide font-bold  ">
        VissionIR build tools
        <span className="bg-linear-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
          {" "}for developers
        </span>
      </h1>

      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
        VR app coding involves creating immersive digital environments that users
        can interact with using VR headsets and controllers. It combines programming,
        3D graphics, and user interaction design to simulate real or imagined worlds.
      </p>

      <div className="flex justify-center my-10">
        <a
          href="/Subscribe"
          className="bg-linear-to-r from-orange-500 to-red-800 py-3 px-6 mx-3 rounded-md text-white font-medium"
        >
          Get started for free
        </a>
        <a
          href="/Documentation"
          className="py-3 px-6 mx-3 rounded-md border border-neutral-700 text-neutral-300"
        >
          Documentation
        </a>
      </div>

      <div className="flex flex-col lg:flex-row mt-10 justify-center gap-6 lg:gap-6 ">
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-full lg:w-1/2 border border-orange-700 shadow-lg shadow-orange-400"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-full lg:w-1/2 border border-orange-700 shadow-lg shadow-orange-400"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

    </div>
  )
}

export default HeroSection
