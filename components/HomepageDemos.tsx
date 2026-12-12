"use client";
import { useState } from "react";
import Image from "next/image";
import chair from "../public/images/lounge-chair.jpg";
import table from "../public/images/desk.jpg";

const pieces = [
  { name: "Upholstered chair", price: "₹12,800", photo: chair },
  { name: "Round side table", price: "₹4,600", photo: table },
];

export function CatalogueFlow() {
  const [index, select] = useState(0);
  const [enquiring, enquire] = useState(false);
  const item = pieces[index];
  return <div className="catalogue-flow"><div className="software-toolbar"><b>Oak &amp; Form</b><small>Collection / Living</small></div>
    <div className="piece-view"><Image src={item.photo} alt={item.name} sizes="(max-width:720px) 45vw, 26vw"/>
      <div><label>Browse collection<select value={index} onChange={e=>{select(Number(e.target.value));enquire(false);}}>{pieces.map((p,i)=><option value={i} key={p.name}>{p.name}</option>)}</select></label>
        <strong>{item.price}</strong><button type="button" aria-expanded={enquiring} onClick={()=>enquire(!enquiring)}>{enquiring ? "Close enquiry" : "Preview enquiry"}</button>
        {enquiring && <p role="status">Is the {item.name.toLowerCase()} available to view in the showroom?</p>}</div>
    </div></div>;
}

const stages = [
  ["Enquiry received","“My kitchen tap leaks. Can someone come on Friday?”","The original message stays attached to the request."],
  ["AI draft prepared","“Could you share your ZIP code and a photo of the tap?”","Summary: leaking kitchen tap, Friday preferred. Location and availability still need checking."],
  ["Human review","Check the service area and appointment book before replying.","A team member edits the draft and decides whether to send it."],
];
export function WorkflowDemo() {
  const [step, choose] = useState(0);
  return <aside className="demo-flow" id="workflow" tabIndex={-1}><p className="credit">Illustrative AI workflow · Sample enquiry</p><h3>From a message to a reviewed reply</h3>
    <div className="demo-steps" role="group" aria-label="Explore the example workflow">{stages.map(([title],i)=><button type="button" aria-pressed={step===i} key={title} onClick={()=>choose(i)}>{title}</button>)}</div>
    <div className="demo-answer" key={step} aria-live="polite"><strong>{stages[step][1]}</strong><p>{stages[step][2]}</p></div></aside>;
}
