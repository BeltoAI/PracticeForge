"use client";
export default function Chip({label,onClick}:{label:string; onClick:()=>void}){
  return <button className="chip" onClick={onClick}>{label}</button>;
}
