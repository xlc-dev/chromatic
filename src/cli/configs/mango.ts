import { dirname, join } from "path";
import { homedir } from "os";
import type { ColorScheme, ColorSchemeKey } from "../../types";
import { updateConfigFile, hexToRiverFormat, type ConfigUpdate } from "../utils";

export function configureMango(scheme: ColorScheme, configPath?: string): void {
  const colorMap: Record<string, ColorSchemeKey> = {
    root_color: "background",
    border_color: "inactiveBorder",
    focus_color: "activeBorder",
    maximized_screen_color: "yellow",
    urgent_color: "urgentBorder",
    scratchpad_color: "magenta",
    global_color: "green",
    overlay_color: "blue",
  };

  const updates: ConfigUpdate[] = Object.entries(colorMap).map(([name, key]) => ({
    pattern: new RegExp(`^\\s*${name}\\s*=\\s*[^\\n]+`, "m"),
    line: `${name}=${hexToRiverFormat(scheme[key])}`,
  }));

  const resolvedConfigPath = configPath ?? join(homedir(), ".config", "mango", "config.conf");
  updateConfigFile(resolvedConfigPath, dirname(resolvedConfigPath), updates);
}
