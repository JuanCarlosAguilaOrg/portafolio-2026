"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

import { TechnologyBadge } from "./technology-badge";


const expertise = [
  "SaaS Architecture",
  "Enterprise Software",
  "Backend Engineering",
  "Cloud Infrastructure",
  "Artificial Intelligence",
  "REST APIs",
  "Payment Integrations",
  "System Modernization",
];


const industries = [
  "FinTech",
  "Healthcare",
  "Education",
  "E-Commerce",
  "Business Management",
  "Professional Services",
];


const focus = [
  "Artificial Intelligence",
  "Automation",
  "Cloud",
  "System Architecture",
];


export const MissionBriefingContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="
      flex 
      flex-col 
      lg:flex-row
      gap-12
      items-center
      justify-between
      "
    >

      {/* IMAGE */}
      <motion.div
        variants={slideInFromRight(0.4)}
        className="
        relative
        flex
        justify-center
        "
      >

        <div
          className="
          relative
          p-1
          rounded-2xl
          bg-gradient-to-r
          from-purple-500
          to-cyan-500
          "
        >

          <Image
            src="/profile.jpg"
            width={380}
            height={380}
            alt="Juan Carlos Aguila"
            className="
            rounded-2xl
            object-cover
            "
          />

        </div>


        {/* STATUS CARD */}

        <div
          className="
          absolute
          -bottom-6
          -right-6
          bg-black/70
          backdrop-blur-md
          border
          border-white/10
          rounded-xl
          p-4
          "
        >

          <p className="text-xs text-gray-400">
            Mission Status
          </p>

          <p
            className="
            text-green-400
            font-bold
            "
          >
            ● AVAILABLE
          </p>


          <p className="text-sm text-gray-300 mt-2">
            Mexico
          </p>

          <p className="text-sm text-gray-300">
            10+ Years Experience
          </p>

        </div>

      </motion.div>




      {/* CONTENT */}

      <div
        className="
        max-w-3xl
        flex
        flex-col
        gap-6
        "
      >

        <motion.div
          variants={slideInFromTop}
        >

          <span
            className="
            text-sm
            text-cyan-400
            tracking-widest
            "
          >
            MISSION BRIEFING
          </span>


          <h2
            className="
            text-4xl
            md:text-5xl
            font-bold
            text-white
            mt-3
            "
          >

            Juan Carlos Aguila

          </h2>


          <h3
            className="
            text-xl
            text-purple-400
            mt-2
            "
          >
            Senior Full Stack Engineer
          </h3>

        </motion.div>



        <motion.p
          variants={slideInFromLeft(0.4)}
          className="
          text-gray-300
          leading-8
          "
        >

          I'm a Senior Full Stack Engineer with over 10 years of experience
          building scalable web applications, SaaS platforms, enterprise
          software and AI-powered solutions.

          <br/><br/>

          Throughout my career, I have designed backend architectures,
          modernized legacy systems, developed API ecosystems and delivered
          reliable software solutions that solve real business problems.

        </motion.p>




        {/* EXPERTISE */}

        <motion.div
          variants={slideInFromLeft(0.6)}
        >

          <h4 className="text-white font-semibold mb-3">
            Core Expertise
          </h4>


          <div
            className="
            flex
            flex-wrap
            gap-3
            "
          >

            {
              expertise.map(item=>(
                <TechnologyBadge
                  key={item}
                  text={item}
                />
              ))
            }

          </div>

        </motion.div>





        {/* INDUSTRIES */}

        <motion.div
          variants={slideInFromLeft(0.8)}
        >

          <h4 className="text-white font-semibold mb-3">
            Industries
          </h4>


          <div
            className="
            flex
            flex-wrap
            gap-3
            "
          >

            {
              industries.map(item=>(
                <TechnologyBadge
                  key={item}
                  text={item}
                />
              ))
            }

          </div>

        </motion.div>





        {/* CURRENT FOCUS */}

        <motion.div
          variants={slideInFromLeft(1)}
        >

          <h4 className="text-white font-semibold mb-3">
            Current Focus
          </h4>


          <div
            className="
            flex
            flex-wrap
            gap-3
            "
          >

            {
              focus.map(item=>(
                <TechnologyBadge
                  key={item}
                  text={item}
                />
              ))
            }

          </div>

        </motion.div>


      </div>


    </motion.div>
  );
};