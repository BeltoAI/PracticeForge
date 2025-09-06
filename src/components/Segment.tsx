"use client";
type Opt = { label: string; value: string };
export default function Segment({
  options, value, onChange, className=""
}:{ options:Opt[]; value:string; onChange:(v:string)=>void; className?:string }){
  return (
    <div className={`segment ${className}`}>
      {options.map(o=>(
        <button key={o.value}
          className={value===o.value ? "active" : ""}
          onClick={()=>onChange(o.value)}
        >{o.label}</button>
      ))}
    </div>
  );
}
