import { TechnologyBadge } from "./technology-badge";


interface Props {

 mission:string;
company: string;

 title:string;
 period:string;
 project:string;
 description:string;
 technologies:string[];
 impact:string[];

}


export const MissionCard = ({
 mission,
 company,
 title,
 period,
 project,
 description,
 technologies,
 impact

}:Props)=>{


return (

<div
className="
relative
border
border-white/10
bg-white/5
backdrop-blur-md
rounded-2xl
p-8
hover:border-cyan-400
transition-all
"
>


<div
className="
flex
justify-between
items-center
mb-5
"
>

<span
className="
text-cyan-400
font-bold
tracking-widest
"
>
{mission}
</span>


<span
className="
text-gray-400
"
>
{period}
</span>


</div>

<p
  className="
  mt-6
  text-sm
  uppercase
  tracking-[0.35em]
  text-cyan-400
  font-semibold
  "
>
  {company}
</p>

<h3
className="
text-2xl
font-bold
text-white
"
>
{title}
</h3>


<p
className="
text-purple-400
mt-2
"
>
{project}
</p>



<p
className="
text-gray-300
leading-7
mt-5
"
>
{description}
</p>



<div className="mt-6">

<h4 className="text-white mb-3">
Technology Stack
</h4>


<div className="flex flex-wrap gap-3">

{
technologies.map((tech)=>(
<TechnologyBadge
key={tech}
text={tech}
/>
))
}


</div>

</div>



<div className="mt-6">


<h4 className="text-white mb-3">
Mission Impact
</h4>


<ul
className="
space-y-2
text-gray-300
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


</div>


)

}