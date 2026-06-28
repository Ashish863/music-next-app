"use client";
 
import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const testimonials = [
  {
    quote:
      "The personalized guitar lessons completely changed how I practice. My instructor broke down complex music theory into simple concepts, helping me play my favorite classic rock solos in just three weeks.",
    name: "Alex Rivera",
    title: "Advanced Guitar Student",
  },
  {
    quote:
      "Accessing their state-of-the-art recording studios was a game-changer for my music production journey. Using industry-standard mixing desks gave me the confidence to finish and release my first EP.",
    name: "Sarah Chen",
    title: "Audio Engineering Graduate",
  },
  {
    quote:
      "As a busy working professional, the flexible learning format was exactly what I needed. Being able to shift between late evening video classes and weekend physical sessions kept me consistent.",
    name: "Marcus Brody",
    title: "Adult Piano Student",
  },
  {
    quote:
      "Stepping onto a real local stage for the monthly live showcase was terrifying at first, but the incredibly supportive community helped me overcome my stage fright. I can't wait for the next open mic!",
    name: "Elena Rostova",
    title: "Vocal Performance Student",
  },
  {
    quote:
      "The instructors here aren't just teaching from a book—they are active, working musicians who know the modern industry. Their mentorship gave me real insights into studio recording and performance.",
    name: "David Kim",
    title: "Songwriting & Composition Student",
  },
];


function InfiniteMovingCardsDemo() {
  return (
     <div className="h-160 rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
     <h1 className="text-3xl font-bold text-center mb-8">Hear our Harmony: Voices of success</h1>
     <div>
      <InfiniteMovingCards
        items={testimonials}
        speed="slow"
      />
     </div>
    </div>
  )
}

export default InfiniteMovingCardsDemo
