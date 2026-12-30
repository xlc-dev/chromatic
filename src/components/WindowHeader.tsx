import type { ColorScheme } from "../types";

interface WindowHeaderProps {
  scheme: ColorScheme;
  title: string;
}

export default function WindowHeader(props: WindowHeaderProps) {
  return (
    <div
      class="px-3 py-2 flex items-center gap-2 border-b select-none"
      style={{
        background: props.scheme.brightBlack,
        "border-bottom-color": props.scheme.black,
      }}
    >
      <div class="flex gap-1.5 items-center">
        <span
          class="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: props.scheme.red }}
        ></span>
        <span
          class="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: props.scheme.yellow }}
        ></span>
        <span
          class="w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ background: props.scheme.green }}
        ></span>
      </div>
      <div
        class="text-xs text-ink font-medium flex-1 min-w-0 text-center font-mono truncate"
        title={props.title}
        style={{ color: props.scheme.foreground }}
      >
        {props.title}
      </div>
      <div class="window-header-spacer"></div>
    </div>
  );
}
