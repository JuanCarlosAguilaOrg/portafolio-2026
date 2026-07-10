"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

const stats = [
  {
    value: "10+",
    label: "Years Experience",
  },
  {
    value: "40+",
    label: "Projects",
  },
  {
    value: "20+",
    label: "API Integrations",
  },
  {
    value: "6+",
    label: "SaaS Platforms",
  },
];

const technologies = [
  "Laravel",
  "FastAPI",
  "React",
  "Next.js",
  "TypeScript",
  "OpenAI",
  "Docker",
];

export const HeroContent = () => {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      className="relative flex flex-col lg:flex-row items-center justify-between px-8 lg:px-20 mt-36 w-full z-20"
    >
      {/* LEFT CONTENT */}
      {/* LEFT CONTENT */}
<div
  className="
    relative
    z-20
    flex
    flex-col
    justify-center
    gap-6
    max-w-3xl

    p-6
    md:p-0

    rounded-3xl

    bg-black/45
    md:bg-transparent

    backdrop-blur-md
    md:backdrop-blur-0

    border
    border-white/10
    md:border-0
  "
>
        {/* Badge */}
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box w-fit py-2 px-3 border border-[#7042f88b]"
        >
                      <div
              className="
                absolute
                inset-0

                bg-gradient-to-b
                from-black/70
                via-black/50
                to-transparent

                md:hidden

                z-0
              "
          />
          <SparklesIcon className="text-[#b49bff] mr-2 h-5 w-5" />
          <h1 className="Welcome-text text-sm">
            Senior Full Stack Engineer • AI • SaaS • Cloud
          </h1>
        </motion.div>

        {/* Title */}
       <motion.h1
          variants={slideInFromLeft(0.3)}
          className="text-5xl md:text-7xl font-bold leading-tight text-white"
        >
          Ingeniería de Software para{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
            Productos Digitales
          </span>
        </motion.h1>

        <motion.p
          variants={slideInFromLeft(0.5)}
          className="text-lg text-gray-300 leading-8 max-w-2xl"
        >
          Diseño y desarrollo plataformas SaaS, aplicaciones empresariales y soluciones
          impulsadas por Inteligencia Artificial. A lo largo de más de una década he
          participado en todo el ciclo de vida del software, desde la arquitectura y el
          desarrollo hasta el despliegue y la evolución de productos que resuelven
          problemas reales de negocio.
        </motion.p>
        {/* Stats */}
        <motion.div
          variants={slideInFromLeft(0.7)}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2"
        >
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4"
            >
              <h3 className="text-3xl font-bold text-cyan-400">
                {item.value}
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={slideInFromLeft(0.9)}
          className="flex flex-wrap gap-4 mt-4"
        >
          <a
            href="#projects"
            className="button-primary px-8 py-3 rounded-lg text-white text-center"
          >
            Explore Missions
          </a>

          <a
            href="/JuanCarlosAguilaCV.pdf"
            target="_blank"
            className="
              border
              border-purple-500
              px-8
              py-3
              rounded-lg
              text-white
              hover:bg-purple-600/20
              transition-all
            "
  >
            Download Resume
          </a>
          <a
              href="https://wa.me/522212082035?text=Hello%20Juan%20Carlos,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20talk%20about%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-green-600
                hover:bg-green-700
                px-8
                py-3
                rounded-lg
                text-white
                font-medium
                transition-all
                hover:scale-105
                shadow-lg
                shadow-green-500/20
              "
            >Whatsapp</a>
        </motion.div>

        {/* Technologies */}
        <motion.div
          variants={slideInFromLeft(1.1)}
          className="flex flex-wrap gap-3 mt-6"
        >
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 hover:border-cyan-400 transition-all"
            >
              {tech}
            </span>
          ))}
        </motion.div>

      </div>

      {/* RIGHT IMAGE */}
      <motion.div
        variants={slideInFromRight(0.8)}
        className="flex justify-center items-center mt-12 lg:mt-0"
      >
        <Image
          src="/hero-bg.svg"
          alt="Space Background"
          width={650}
          height={650}
          draggable={false}
          className="select-none pointer-events-none"
          priority
        />
      </motion.div>
    </motion.section>
  );
};