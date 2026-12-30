import { createSignal } from "solid-js";
import { type ColorScheme, COLOR_SCHEME_KEYS } from "../types";
import Button from "./Button";

interface ImportJSONProps {
  onImport: (scheme: ColorScheme) => void;
}

const validateColorScheme = (data: unknown): data is ColorScheme => {
  if (typeof data !== "object" || data === null) {
    return false;
  }
  return COLOR_SCHEME_KEYS.every(
    (key) => key in data && typeof (data as Record<string, unknown>)[key] === "string",
  );
};

export default function ImportJSON(props: ImportJSONProps) {
  const [error, setError] = createSignal<string | null>(null);
  const [success, setSuccess] = createSignal(false);
  const [jsonText, setJsonText] = createSignal("");

  const processJson = (text: string): boolean => {
    setError(null);
    setSuccess(false);

    try {
      const parsed = JSON.parse(text);

      if (validateColorScheme(parsed)) {
        props.onImport(parsed);
        setSuccess(true);
        setJsonText("");
        setTimeout(() => setSuccess(false), 2000);
        return true;
      } else {
        setError("Invalid colorscheme format. Missing required color fields.");
        return false;
      }
    } catch {
      setError("Failed to parse JSON. Please ensure it's valid JSON.");
      return false;
    }
  };

  const handleFileUpload = async (event: Event) => {
    const target = event.target as HTMLInputElement;
    const file = target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      processJson(text);
    } finally {
      target.value = "";
    }
  };

  const handlePaste = () => {
    const text = jsonText().trim();
    if (!text) {
      setError("Please paste JSON content first.");
      return;
    }
    processJson(text);
  };

  const handleTextChange = (value: string) => {
    setJsonText(value);
    setError(null);
    setSuccess(false);
  };

  return (
    <div class="p-6 relative border-b border-line max-md:p-5 max-sm:p-4">
      <h2 class="section-heading mb-3">Import Colorscheme</h2>
      <p class="panel-copy mb-6">
        Import a colorscheme from a JSON file or paste JSON content to load it into the editor.
      </p>

      <div class="flex gap-4 mb-6">
        <label
          for="file-upload"
          class="control control-shine flex flex-1 items-center justify-center bg-surface px-4 py-2 text-ink cursor-pointer font-medium leading-tight text-center m-0"
        >
          Upload JSON File
          <input
            id="file-upload"
            type="file"
            accept=".json,application/json"
            onChange={handleFileUpload}
            class="hidden"
          />
        </label>
      </div>

      <div class="flex items-center text-center my-6 text-muted text-xs before:content-[''] before:flex-1 before:border-b before:border-line after:content-[''] after:flex-1 after:border-b after:border-line">
        <span class="px-4">or</span>
      </div>

      <div class="flex flex-col gap-4">
        <label for="json-paste" class="text-ink text-xs font-medium uppercase tracking-wide">
          Paste JSON:
        </label>
        <textarea
          id="json-paste"
          class="w-full box-border bg-canvas border border-line rounded px-3 py-3 text-ink font-mono text-sm resize-y min-h-30 transition-[border-color] duration-200 focus:outline-none focus:border-accent placeholder:text-line-strong"
          placeholder='{"black": "#000000", "red": "#cd3131", ...}'
          value={jsonText()}
          onInput={(e) => handleTextChange(e.currentTarget.value)}
        />
        <Button onClick={handlePaste} variant={success() ? "success" : "default"} class="w-full">
          {success() ? "Imported!" : "Import from Text"}
        </Button>
      </div>

      {error() && (
        <div class="bg-surface border border-danger rounded px-4 py-3 text-danger text-xs mt-4">
          {error()}
        </div>
      )}
    </div>
  );
}
