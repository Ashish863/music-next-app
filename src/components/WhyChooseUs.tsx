"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const content = [
  {
    title: "Expert Instructors",
    description:
      "Learn directly from world-class musicians, certified educators, and industry veterans. Our mentors bring years of stage performance and studio production experience straight to your personalized lessons, guiding you from absolute beginner to master.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--purple-500),var(--indigo-500))] text-white font-semibold text-xl px-4 text-center">
       Learn from pros
      </div>
    ),
  },
  {
    title: "State-of-the-Art Studios",
    description:
      "Get hands-on experience with industry-standard gear. From acoustic piano lounges and soundproofed guitar suites to professional mixing desks, our modern facilities ensure you practice on the exact equipment used in major studios today.",
    content: (
      <div className="flex h-full w-full items-center justify-center text-white">
        <img
          src="/studio-demo.webp" // Make sure to place an image of a studio or instruments in your public folder
          width={300}
          height={300}
          className="h-full w-full object-cover"
          alt="Modern music school recording studio equipment"
        />
      </div>
    ),
  },
  {
    title: "Flexible Learning Formats",
    description:
      "Whether you prefer structured physical classrooms, flexible evening slots, or fully interactive remote video lessons, our curriculum adapts entirely to your busy routine. Track your weekly milestones and pick up right where you left off.",
    content: (
      <div className=" flex h-full w-full items-center justify-center text-white">
         <img
          src="/music-studio1.jpg" // Make sure to place an image of a studio or instruments in your public folder
          width={300}
          height={300}
          className="h-full w-full object-cover block"
          alt="Learn Anywhere Any Time"
        />
      </div>
    ),
  },
  {
    title: "Live Performance Opportunities",
    description:
      "Music is meant to be shared. Build real-world confidence through our monthly student recitals, seasonal ensemble jams, and open-mic nights. Step out of the bedroom studio and onto real local stages with a community that supports you.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--blue-600))] text-white font-semibold text-xl px-4 text-center">
        Own The Stage
      </div>
    ),
  },
];


function WhyChooseUs() {
  return (
    <div>
      <StickyScroll content={content} />
    </div>
  )
}

export default WhyChooseUs
