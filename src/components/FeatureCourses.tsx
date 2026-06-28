'use client'
import Link from 'next/link'
import React from 'react'
import CourseData from '../data/music_courses.json'
import { Button } from "./ui/moving-border";
import { BackgroundGradient } from './ui/background-gradient';
interface Course{
    id: number,
       title: string,
       slug: string,
       description: string,
       price: number,
       instructor: string,
       isFeatured: boolean,
      
}
function FeatureCourses() {
   const featuredCourses=CourseData.courses.filter((course:Course)=>course.isFeatured)
  return (
    <div className='py-12 bg-gray-900'>
      <div >
        <div className='text-center'>
            <h2 className='text-base text-teal-600 font font-semibold tracking-wide uppercase'>
                FEATURED COURSES
            </h2>
            <p>LEARN WITH THE BEST</p>
        </div>
      </div>
      <div className='mt-10'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center'>
        {featuredCourses.map((course:Course)=>(
            <div key={course.id} className='flex justify-center'>
                    <BackgroundGradient className='flex flex-col rounded-[22px] bg-white dark:bg-zinc-900
                    overflow-hidden h-full max-w-sm'>
                        <div className='p-4 sm:p-6 flex flex-col items-center text-center grow'>
                            <p className='font-bold text-2xl py-3'>{course.title}</p>
                            <p className='text-sm'>{course.description}</p>
                            <Link href={`/courses/${course.slug}`} className='mt-auto inline-block w-full max-w-40 text-center px-4 py-2 border border-purple-500 hover:bg-purple-500/10 text-purple-400 font-medium rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]'>Learn More</Link>
                        </div>
                    </BackgroundGradient>
            </div>
        ))}
        </div>
      </div>
      <div className='text-center mt-20'>
        <Link href={"/courses"}>
        <Button
                borderRadius="1.75rem"
                className="bg-white dark:bg-black text-black dark:text-white border-neutral-200 dark:border-slate-800 active:scale-50"
              >
                View All Courses
              </Button>
        </Link>
      </div>
    </div>
  )
}

export default FeatureCourses
