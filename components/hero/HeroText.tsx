"use client"

import React, { useRef } from "react"
import { AnimateWords } from "./AnimateWords"
import { motion } from "framer-motion"
import Image from "next/image"

export default function HeroText() {
  const constraintsRef = useRef<HTMLDivElement | null>(null)
  return (
    <div className="flex flex-col items-center justify-center">
      {/* constraint box for the draggable element */}
      <div
        ref={constraintsRef}
        className="relative flex flex-col items-center justify-center"
        style={{ touchAction: "none" }} // helps on touch devices
      >
        <AnimateWords
          title="MELAL FEYISA DEBELE"
          style="inline-block overflow-hidden pt-1 -mr-4 sm:-mr-5 md:-mr-7 lg:-mr-9 -mb-1 sm:-mb-2 md:-mb-3 lg:-mb-4"
        />

        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: `0em`,
            transition: {
              delay: 1.5,
              duration: 1,
              ease: [0.2, 0.65, 0.3, 0.9],
            },
          }}
          className="absolute bottom-14 mx-auto md:bottom-24 xl:bottom-32"
        >
          {/* draggable wrapper */}
          <motion.div
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.25}
            dragMomentum={false}      // turn off momentum so it snaps back predictably
            dragSnapToOrigin          // returns to origin on release
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="cursor-grab active:cursor-grabbing inline-block"
            style={{ touchAction: "none", display: "inline-block" }}
          >
            {/* wrapper to ensure consistent size and overflow */}
            <div className="h-full w-[100px] md:w-[200px] lg:w-[245px] rounded-[16px] md:rounded-[32px] overflow-hidden">
              <Image
                src={"/images/og-images.jpg"}
                width={150}
                height={150}
                priority
                alt="MELAL FEYISA DEBELE"
                draggable={false} // avoid default browser image-drag interference
                className="object-cover w-full h-full grayscale hover:grayscale-0"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
