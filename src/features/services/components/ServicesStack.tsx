"use client";

import { useRef, type RefObject } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ServiceItem } from "@/types/services";

import ServiceStackItem from "./ServiceStackItem";
import styles from "./services-stack.module.css";

interface ServicesStackProps {
  services: ServiceItem[];
  activeIndex: number;
  onSelect: (index:number) => void;
  stackRef: RefObject<HTMLDivElement | null>;
  registerItem: (
    index: number,
    element: HTMLDivElement | null
  ) => void;
}

export default function ServicesStack({
  services,
  activeIndex,
  stackRef,
  registerItem,
  onSelect,
}: ServicesStackProps) {
  const touch = useRef<{x:number;y:number}|null>(null);
  const step = (delta:number) => onSelect((activeIndex+delta+services.length)%services.length);
  return (
    <>
    <div
      ref={stackRef}
      className={styles.stack}
      data-services-stack
      aria-label="Service details"
      onTouchStart={(e) => { const t=e.touches[0]; touch.current={x:t.clientX,y:t.clientY}; }}
      onTouchCancel={() => { touch.current=null; }}
      onTouchEnd={(e) => { const p=touch.current; touch.current=null; const t=e.changedTouches[0]; if(p && t && window.matchMedia("(max-width:767px)").matches && Math.abs(t.clientX-p.x)>45 && Math.abs(t.clientX-p.x)>Math.abs(t.clientY-p.y)*1.4) step(t.clientX<p.x?1:-1); }}
    >
      {services.map((service, index) => (
        <ServiceStackItem
          key={service.id}
          service={service}
          index={index}
          total={services.length}
          activeIndex={activeIndex}
          registerItem={registerItem}
        />
      ))}
    </div>
    <div className={styles.mobileControls} aria-label="Service navigation">
      <button type="button" aria-label="Previous service" onClick={()=>step(-1)}><ChevronLeft size={18}/></button>
      <div className={styles.mobileDots}>{services.map((service,index)=><button type="button" key={service.id} aria-label={`Show ${service.title}`} aria-current={index===activeIndex?"true":undefined} onClick={()=>onSelect(index)}><span/></button>)}</div>
      <button type="button" aria-label="Next service" onClick={()=>step(1)}><ChevronRight size={18}/></button>
      <span className={styles.mobileStatus} aria-live="polite">{activeIndex+1} / {services.length}</span>
    </div>
    </>
  );
}
