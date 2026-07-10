"use client";
import { useRef, MouseEvent, ReactNode } from "react";
import gsap from "gsap";

interface CommonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

type ButtonProps = CommonProps & { as?: "button" };
type AnchorProps = CommonProps & {
  as: "a";
  href?: string;
  target?: string;
  rel?: string;
};

type Props = ButtonProps | AnchorProps;

export default function MagneticButton(props: Props) {
  const { children, className = "", onClick, as: Tag = "button" } = props;
  const ref = useRef<HTMLElement>(null);

  const onMouseMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * 0.35, y: y * 0.35, duration: 0.4, ease: "power2.out" });
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  };

  if (Tag === "a") {
    const { href, target, rel } = props as AnchorProps;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        className={className}
        onClick={onClick}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={className}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </button>
  );
}
