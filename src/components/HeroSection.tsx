
import Link from 'next/link'
import React from 'react'
import { Button } from "./ui/moving-border";
import { Spotlight } from './ui/spotlight'
function HeroSection() {
  return (
    <div className=' h-auto md:h-160 w-full rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0'>
      <div className='text-center w-full relative p-4 z-10'>

          <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="cyan"
      />
       <Spotlight
        className="-top-40 right-0 md:-top-20 md:right-60 -scale-x-100"
        fill="cyan"
      />
      <h1  className="mt-20 md:mt-0 text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-400"
       >Master the art of music</h1>
       <p
        className="mt-4 font-normal text-base md:text-lg text-neutral-300 max-w-lg mx-auto"
            >Dive into our comprehensive music courses and transform your musical journey today. Whether you're a beginner or looking to refine your skills, join us to unlock your true potential.
        </p>
            <div className='mt-4'>
                <Link href={"/courses"}>
                 <Button
        borderRadius="1.75rem"
        className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800 active:scale-50"
      >
        Explore Courses
      </Button>
                </Link>
            </div>
      </div>
    </div>
  )
}

export default HeroSection
