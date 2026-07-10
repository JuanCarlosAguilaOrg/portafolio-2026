import { TechnologyStatus } from "./technology-status";


interface Props{

category:string;
status:string;
technologies:string[];

}


export const SystemPanel = ({
category,
status,
technologies

}:Props)=>{


return (

<div
className="
rounded-2xl
border
border-white/10
bg-white/5
backdrop-blur-md
p-6
hover:border-purple-500
transition-all
"
>


<div
className="
flex
justify-between
mb-5
"
>


<h3
className="
text-white
font-bold
"
>
{category}
</h3>


<span
className="
text-green-400
text-sm
"
>
● {status}
</span>


</div>



<div
className="
flex
flex-wrap
gap-3
"
>

{
technologies.map((tech)=>(
<TechnologyStatus
key={tech}
name={tech}
/>
))
}


</div>


</div>


)


}