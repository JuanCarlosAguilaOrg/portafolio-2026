interface Props {
  text:string;
}

export const TechnologyBadge = ({text}:Props)=>{
  return (
    <span
      className="
      px-4 py-2
      rounded-full
      bg-white/5
      border
      border-white/10
      text-gray-300
      text-sm
      hover:border-cyan-400
      transition-all
      "
    >
      {text}
    </span>
  )
}