import "./index.css";
import { createSignal, createEffect, onSettled } from "solid-js";
import {
  type ColorScheme,
  type ColorSchemeKey,
  defaultColorScheme,
  COLOR_SCHEME_KEYS,
} from "./types";
import ColorPicker from "./components/ColorPicker";
import Preview from "./components/Preview";
import ExportJSON from "./components/ExportJSON";
import ImportJSON from "./components/ImportJSON";
import PresetSelector from "./components/PresetSelector";
import Button from "./components/Button";
import { processImageFile } from "./utils/imageProcessor";

const STORAGE_KEY = "chromatic-colorscheme";

const getInitialScheme = (): ColorScheme => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const hasAllKeys = COLOR_SCHEME_KEYS.every((key) => key in parsed);
      if (hasAllKeys) {
        return parsed as ColorScheme;
      }
    }
  } catch (e) {
    console.error("Failed to load colorscheme from localStorage:", e);
  }
  return defaultColorScheme;
};

export default function App() {
  const [scheme, setScheme] = createSignal<ColorScheme>(getInitialScheme());
  const [imageExtracting, setImageExtracting] = createSignal(false);
  const [error, setError] = createSignal<string | null>(null);
  let imageInputRef: HTMLInputElement | undefined;

  createEffect(
    () => scheme(),
    (currentScheme) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentScheme));
      } catch (e) {
        console.error("Failed to save colorscheme to localStorage:", e);
      }
    },
  );

  const [activeTab, setActiveTab] = createSignal<"preview" | "export">("preview");
  let tabGroupRef: HTMLDivElement | undefined;
  let previewTabRef: HTMLButtonElement | undefined;
  let exportTabRef: HTMLButtonElement | undefined;

  const updateTabIndicator = () => {
    if (!tabGroupRef || !previewTabRef || !exportTabRef) return;

    const activeButton = activeTab() === "preview" ? previewTabRef : exportTabRef;
    const buttonRect = activeButton.getBoundingClientRect();
    const groupRect = tabGroupRef.getBoundingClientRect();

    const left = buttonRect.left - groupRect.left;
    const width = buttonRect.width;
    const padding = 4;

    tabGroupRef.style.setProperty("--indicator-width", `${width}px`);
    tabGroupRef.style.setProperty("--indicator-left", `${Math.max(padding, left)}px`);
  };

  createEffect(
    () => activeTab(),
    () => {
      requestAnimationFrame(updateTabIndicator);
    },
  );

  onSettled(() => {
    updateTabIndicator();
    window.addEventListener("resize", updateTabIndicator);
    return () => window.removeEventListener("resize", updateTabIndicator);
  });

  const handleTabChange = (tab: "preview" | "export") => {
    setActiveTab(tab);
  };

  const handleColorChange = (key: ColorSchemeKey, value: string) => {
    setScheme((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetClick = () => {
    setScheme(defaultColorScheme);
  };

  const handleImport = (importedScheme: ColorScheme) => {
    setScheme(importedScheme);
    handleTabChange("preview");
  };

  const handleImageExtractClick = () => {
    imageInputRef?.click();
  };

  const handleImageFileSelected = async (event: Event) => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;

    setImageExtracting(true);
    try {
      const colorScheme = await processImageFile(file);
      setScheme(colorScheme);
      handleTabChange("preview");
    } catch (err) {
      console.error("Failed to extract colors from image:", err);
      setError(err instanceof Error ? err.message : "Failed to extract colors from image.");
      setTimeout(() => setError(null), 5000);
    } finally {
      setImageExtracting(false);
      target.value = "";
    }
  };

  return (
    <div class="font-mono bg-canvas text-ink min-h-screen leading-relaxed flex flex-col">
      <header class="bg-panel py-4 border-b border-line">
        <div class="max-w-page mx-auto px-8 flex items-center justify-between gap-8 relative flex-wrap max-lg:px-6 max-lg:gap-4 max-md:px-4 max-md:gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-4">
          <div class="flex items-center gap-3 max-sm:justify-center">
            <img
              src={`${import.meta.env["BASE_URL"]}favicon.svg`}
              alt="Chromatic"
              class="w-8 h-8"
            />
            <h1 class="text-xl font-semibold bg-gradient-to-r from-accent via-violet via-danger via-success to-accent bg-[length:200%_100%] bg-clip-text text-transparent animate-chromatic-shift tracking-wide">
              Chromatic
            </h1>
          </div>
          <div
            class="inline-flex absolute left-1/2 -translate-x-1/2 bg-canvas border border-line rounded-md p-1 gap-0 flex-wrap justify-center overflow-hidden shadow-tab max-lg:order-3 max-lg:w-auto max-lg:max-w-full max-lg:relative max-lg:left-auto max-lg:translate-x-0 max-lg:mt-2 max-lg:mx-auto max-sm:order-2 max-sm:w-auto max-sm:max-w-full max-sm:relative max-sm:left-auto max-sm:translate-x-0 max-sm:mx-auto"
            data-active={activeTab()}
            ref={tabGroupRef}
            style={{
              "--indicator-left": "0.25rem",
              "--indicator-width": "100px",
            }}
          >
            <div
              class="tab-indicator"
              style={{
                left: "var(--indicator-left, 0.25rem)",
                width: "var(--indicator-width, 100px)",
              }}
            />
            <button
              ref={previewTabRef}
              class={[
                "tab-button",
                {
                  "text-accent text-shadow-glow": activeTab() === "preview",
                  "text-muted hover:text-ink": activeTab() !== "preview",
                },
              ]}
              onClick={() => handleTabChange("preview")}
            >
              Color Palette
            </button>
            <button
              ref={exportTabRef}
              class={[
                "tab-button",
                {
                  "text-accent text-shadow-glow": activeTab() === "export",
                  "text-muted hover:text-ink": activeTab() !== "export",
                },
              ]}
              onClick={() => handleTabChange("export")}
            >
              Export
            </button>
          </div>
          <div class="flex gap-4 items-center max-sm:order-3 max-sm:w-full max-sm:justify-center">
            <PresetSelector onSelect={setScheme} />
            <Button onClick={handleImageExtractClick} disabled={imageExtracting()}>
              {imageExtracting() ? "Extracting..." : "Extract from Image"}
            </Button>
            <input
              ref={imageInputRef}
              id="image-extract-input"
              type="file"
              accept="image/*"
              onChange={handleImageFileSelected}
              disabled={imageExtracting()}
              class="hidden"
            />
            <Button onClick={handleResetClick}>Reset to Default</Button>
          </div>
        </div>
      </header>
      <main class="grid grid-cols-2 items-stretch gap-8 p-8 max-w-page mx-auto w-full box-border max-wide:p-6 max-wide:gap-6 max-compact:p-5 max-compact:gap-5 max-lg:grid-cols-1 max-lg:p-6 max-lg:gap-6 max-md:p-4 max-md:gap-4 max-sm:p-3 max-sm:gap-3">
        <div class="min-h-0">
          <div class="app-panel h-full flex flex-col overflow-y-auto relative">
            {activeTab() === "preview" ? (
              <ColorPicker scheme={scheme()} onColorChange={handleColorChange} />
            ) : (
              <div class="flex flex-col gap-0">
                <ImportJSON onImport={handleImport} />
                <ExportJSON scheme={scheme()} />
              </div>
            )}
          </div>
        </div>
        <div class="min-h-0">
          <Preview scheme={scheme()} />
        </div>
      </main>
      {error() && (
        <div class="fixed top-24 right-4 z-[2000] max-w-xs animate-slide-up">
          <div class="bg-surface border border-danger rounded-lg px-4 py-3 text-danger text-sm shadow-danger">
            {error()!}
          </div>
        </div>
      )}
    </div>
  );
}
