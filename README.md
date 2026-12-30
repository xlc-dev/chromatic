<p align="center">
  <a href="https://xlc-dev.github.io/chromatic/">
    <img src="public/favicon.svg" alt="Chromatic logo" width="96">
  </a>
</p>

<h1 align="center">Chromatic</h1>

<p align="center">
  <a href="https://xlc-dev.github.io/chromatic/">Website</a> ·
  <a href="https://github.com/xlc-dev/chromatic/releases">Releases</a> ·
  <a href="#features">Features</a> ·
  <a href="#development">Development</a>
</p>

<p align="center">
  <a href="https://xlc-dev.github.io/chromatic/">
    <img src="public/og.png" alt="Chromatic: colorscheme generator" width="720">
  </a>
</p>

Chromatic is a web-based colorscheme generator for your terminal, editor, window manager, and desktop. Pick colors by hand or extract them from an image, preview the result live in a simulated terminal and editor, and export a scheme that the Chromatic CLI can apply to your applications.

## Features

- **Visual color picker**: spectrum, hue, and brightness controls for precise color selection.
- **Image color extraction**: upload a wallpaper or screenshot and build a colorscheme with k-means clustering.
- **Live preview**: see your colors in a simulated terminal and syntax-highlighted code.
- **Presets**: start from a curated collection of popular colorschemes.
- **Import and export**: load an existing scheme from a JSON file or pasted JSON, then export it again.
- **CLI**: generate schemes on the web and apply them to your configuration from the command line.

## CLI

The CLI is built from the same repository and reads a colorscheme JSON exported from the website:

```sh
./dist/chromatic.mjs colorscheme.json --all
```

Run it with `--help` to list the supported applications and their flags.

## Development

Requires Node.js 22 or newer and pnpm.

```sh
pnpm install
pnpm dev
```

Useful scripts:

- `pnpm build` builds the website to `dist/client`.
- `pnpm build:cli` builds the CLI to `dist/chromatic.mjs`.
- `pnpm check` runs linting, formatting checks, and the type checker.

## Contributing

Contributions are welcome. Bug reports, feature requests, documentation improvements, and code contributions are all appreciated, so feel free to open an issue or submit a pull request.

## License

This project is licensed under the GPLv3 License. See the [LICENSE](./LICENSE) file for details.
