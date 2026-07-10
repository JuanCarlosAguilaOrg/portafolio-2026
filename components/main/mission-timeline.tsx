"use client";

import { motion } from "framer-motion";

import { experiences } from "@/app/data/experience";

import { MissionCard } from "../sub/mission-card";


export const MissionTimeline =()=>{


return (

<section
id="experience"
className="
relative
w-full
py-24
px-8
lg:px-20
"
>


<motion.div
initial={{opacity:0,y:40}}
whileInView={{opacity:1,y:0}}
transition={{duration:.6}}
>


<h2
className="
text-4xl
md:text-5xl
font-bold
text-white
mb-12
"
>

🛰 Mission Timeline

</h2>



<div
className="
relative
space-y-10
"
>


{
experiences.map((exp)=>(
<MissionCard
key={exp.mission}
{...exp}
/>
))
}


</div>


</motion.div>


</section>

)

}