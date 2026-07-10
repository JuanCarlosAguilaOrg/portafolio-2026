interface Props {
  name:string;
}


export const TechnologyStatus = ({
 name
}:Props)=>{


return (

<div
className="
flex
items-center
gap-2
px-4
py-2
rounded-lg
bg-white/5
border
border-white/10
hover:border-cyan-400
transition-all
"
>


<span
className="
w-2
h-2
rounded-full
bg-green-400
"
/>


<span
className="
text-gray-300
text-sm
"
>

{name}

</span>


</div>

)

}