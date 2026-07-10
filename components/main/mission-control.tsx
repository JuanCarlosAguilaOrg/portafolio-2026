"use client";


import { motion } from "framer-motion";

import { technologySystems } from "@/app/data/technologies";

import { SystemPanel } from "../sub/system-panel";


export const MissionControl =()=>{


return (

<section
id="skills"
className="
relative
w-full
py-24
px-8
lg:px-20
"
>


<motion.div

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
duration:.6
}}

>


<div className="mb-12">


<p
className="
text-cyan-400
tracking-widest
text-sm
"
>

SYSTEMS ONLINE

</p>


<h2
className="
text-4xl
md:text-5xl
font-bold
text-white
mt-3
"
>

⚙ Mission Control

</h2>


<p
className="
text-gray-300
mt-4
max-w-3xl
"
>

Technology ecosystem used to design,
build and deploy scalable digital systems.

</p>


</div>




<div
className="
grid
md:grid-cols-2
gap-6
"
>

{
technologySystems.map((system)=>(
<SystemPanel
key={system.category}
{...system}
/>
))
}


</div>



</motion.div>


</section>

)

}