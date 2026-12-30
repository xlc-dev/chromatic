interface ColorSwatchProps {
  color: string;
  label: string;
  colorNumber?: number;
  onClick: (e: MouseEvent) => void;
  aspectRatio?: "square" | "wide";
}

export default function ColorSwatch(props: ColorSwatchProps) {
  return (
    <div
      class={[
        props.aspectRatio === "wide" ? "aspect-[2/1]" : "aspect-square",
        "rounded cursor-pointer relative overflow-hidden transition-all duration-150 border-2 border-white/8 flex flex-col justify-end hover:scale-105 hover:shadow-lg hover:border-white/25 hover:z-10 active:translate-y-0",
      ]}
      style={{ "background-color": props.color }}
      onClick={props.onClick}
    >
      <div class="bg-gradient-to-t from-black/90 to-transparent p-1 text-white flex flex-col gap-0.5 w-full min-w-0">
        <div class="flex items-center gap-1 min-w-0">
          {props.colorNumber !== undefined && (
            <span class="text-3xs font-bold bg-white/25 px-1 py-0.5 rounded font-mono leading-tight flex-shrink-0">
              {props.colorNumber}
            </span>
          )}
          <span class="text-2xs font-semibold uppercase tracking-wide text-shadow-label leading-tight break-words">
            {props.label}
          </span>
        </div>
        <span class="text-2xs font-mono opacity-95 text-shadow-label leading-tight">
          {props.color}
        </span>
      </div>
    </div>
  );
}
