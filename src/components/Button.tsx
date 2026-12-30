import { type JSX } from "@solidjs/web";

interface ButtonProps {
  children: JSX.Element;
  onClick?: () => void;
  class?: string;
  disabled?: boolean;
  variant?: "default" | "success";
  type?: "button" | "submit";
}

export default function Button(props: ButtonProps) {
  const baseClasses =
    "control control-shine inline-flex items-center justify-center text-center px-4 py-2 cursor-pointer font-medium leading-tight hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60";

  const defaultClasses =
    "bg-surface text-ink hover:bg-line hover:text-accent hover:border-accent hover:shadow-glow";

  const successClasses =
    "bg-accent text-white border-accent hover:bg-accent hover:border-accent hover:shadow-glow-strong";

  return (
    <button
      type={props.type || "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      class={[
        baseClasses,
        props.variant === "success" ? successClasses : defaultClasses,
        props.class,
      ]}
    >
      {props.children}
    </button>
  );
}
