'use client'
import { p } from "motion/react-m";
import { HoverEffect } from "./ui/card-hover-effect";
const projects = [
  {
    id: 1,
    title: "Mastering Vocal Control & Range",
    description:
      "Join our head vocal coach to unlock head voice transition techniques, breath stamina, and vocal care routines designed for live performers.",
    link: "https://musicschool.com",
  },
  {
    id: 2,
    title: "Introduction to Music Production",
    description:
      "A deep-dive session covering layout design, digital audio workstation (DAW) basics, mixing fundamentals, and capturing clean studio vocals.",
    link: "https://musicschool.com",
  },
  {
    id: 3,
    title: "The Art of Modern Songwriting",
    description:
      "Learn structured melody composition, emotional lyric drafting pipelines, and effective harmonic chord choices from active industry veterans.",
    link: "https://musicschool.com",
  },
  {
    id: 4,
    title: "Guitar Improvisation & Solos",
    description:
      "Unlock creative phrasing across blues, rock, and jazz styles. Master scale extensions, dynamic picking, and fingerboard navigation systems.",
    link: "https://musicschool.com",
  },
  {
    id: 5,
    title: "Conquering Live Stage Fright",
    description:
      "Practical mental conditioning and preparation frameworks to turn performance anxiety into positive stage energy and dynamic audience presence.",
    link: "https://musicschool.com",
  },
  {
    id: 6,
    title: "Music Business & Self-Marketing",
    description:
      "Essential career building strategies covering independent streaming distribution systems, smart social media growth, and music licensing pathways.",
    link: "https://musicschool.com",
  },
];


function CardHoverEffectDemo() {
  return (
    <div className="max-w-5xl mx-auto px-8" >
      <HoverEffect items={projects.map(project=>
       ( {
        id:project.id,
            title:project.title,
            description:project.description,
            link:project.link
        })
      )}  />
    </div>
  )
}

export default CardHoverEffectDemo
