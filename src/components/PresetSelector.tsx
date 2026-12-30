import { For, createSignal, Show, createEffect } from "solid-js";
import { type ColorScheme } from "../types";
import presetsData from "../data/presets.json";
import Button from "./Button";
import ColorPalettePreview from "./ColorPalettePreview";

interface Preset {
  name: string;
  description: string;
  scheme: ColorScheme;
}

interface PresetSelectorProps {
  onSelect: (scheme: ColorScheme) => void;
}

export default function PresetSelector(props: PresetSelectorProps) {
  const [isOpen, setIsOpen] = createSignal(false);
  const presets = presetsData as Preset[];

  const handleSelect = (preset: Preset) => {
    props.onSelect(preset.scheme);
    setIsOpen(false);
  };

  createEffect(
    () => isOpen(),
    (open) => {
      if (!open) return;

      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
      };
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    },
  );

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Presets</Button>

      <Show when={isOpen()}>
        <div
          class="fixed inset-0 bg-black/70 flex items-center justify-center z-[1000] animate-fade-in"
          onClick={() => setIsOpen(false)}
        >
          <div
            class="bg-panel rounded-lg border border-line max-w-modal w-[90%] max-h-[90vh] flex flex-col shadow-popover animate-slide-up overflow-hidden max-sm:w-[95%]"
            onClick={(e) => e.stopPropagation()}
          >
            <div class="flex items-center justify-between gap-4 p-4 sm:p-6 border-b border-line">
              <h2 class="text-lg sm:text-xl font-semibold text-ink m-0 min-w-0">
                Color Scheme Presets
              </h2>
              <button
                class="icon-button p-0 flex-shrink-0"
                onClick={() => setIsOpen(false)}
                aria-label="Close presets"
              >
                ×
              </button>
            </div>
            <div class="p-4 sm:p-6 overflow-y-auto flex-1">
              <p class="text-muted text-sm mb-6 leading-relaxed">
                Select a popular color scheme to get started. You can customize it after applying.
              </p>
              <div class="preset-grid">
                <For each={presets}>
                  {(preset) => (
                    <div
                      class="bg-canvas border border-line rounded-md p-4 cursor-pointer transition-all duration-200 hover:border-accent hover:shadow-card-accent hover:-translate-y-0.5"
                      onClick={() => handleSelect(preset)}
                    >
                      <div class="mb-3">
                        <h3 class="text-base font-semibold text-ink m-0 mb-1">{preset.name}</h3>
                        <p class="text-xs text-muted m-0 leading-snug">{preset.description}</p>
                      </div>
                      <ColorPalettePreview scheme={preset.scheme} />
                    </div>
                  )}
                </For>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </>
  );
}
