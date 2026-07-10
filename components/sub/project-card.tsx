import Image from "next/image";
import Link from "next/link";

import { TechnologyBadge } from "./technology-badge";


type ProjectCardProps = {

image:string;
title:string;
description:string;
link:string;

mission:string;
category:string;

impact: readonly string[];

technologies: readonly string[];
status:string;

};



export const ProjectCard = ({
image,
title,
description,
link,
mission,
category,
impact,
technologies,
status

}:ProjectCardProps)=>{


return (

<Link
href={link}
target="_blank"
rel="noreferrer noopener"

className="
group
relative
overflow-hidden
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur-md
hover:border-cyan-400
transition-all
"
>


{/* IMAGE */}

<div
className="
relative
overflow-hidden
"
>

<Image

src={image}

alt={title}

width={1000}

height={700}

className="
w-full
h-[280px]
object-cover
group-hover:scale-105
transition-transform
duration-500
"

/>

</div>




<div
className="
p-6
"
>


<div
className="
flex
justify-between
items-center
"
>


<span
className="
text-cyan-400
font-bold
tracking-widest
text-sm
"
>

{mission}

</span>



<span
className="
text-green-400
text-xs
"
>

● {status}

</span>


</div>



<h2
className="
text-3xl
font-bold
text-white
mt-4
"
>

{title}

</h2>



<p
className="
text-purple-400
mt-2
"
>

{category}

</p>



<p
className="
text-gray-300
mt-4
leading-7
"
>

{description}

</p>




<div
className="
mt-6
"
>


<h3
className="
text-white
font-semibold
mb-3
"
>

Mission Impact

</h3>



<ul
className="
text-gray-300
space-y-2
"
>

{
impact.map(item=>(
<li key={item}>
✓ {item}
</li>
))
}

</ul>


</div>





<div
className="
mt-6
flex
flex-wrap
gap-3
"
>

{
technologies.map(tech=>(
<TechnologyBadge
key={tech}
text={tech}
/>
))
}


</div>



</div>


</Link>

)

}