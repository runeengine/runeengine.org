export default {
  title: 'Rune: a moddable engine for games and interactive apps',
  description:
    'Rune is a moddable engine for games and interactive apps, built on Bevy with WebAssembly mods.',
  nav: { label: 'Main', docs: 'Docs', other: '日本語' },
  hero: {
    heading: 'A moddable engine for games and interactive apps',
    lead: 'Rune is built on Bevy, and everything you make with it is a set of WebAssembly mods. Share them, version them and combine them without rebuilding the engine.',
  },
  install: {
    heading: 'Install the `rune` command',
    unix: 'Linux and macOS',
    windows: 'Windows',
    system: 'Operating system',
    copy: 'Copy',
    copied: 'Copied',
    platforms: 'Supported platforms and building from source',
  },
  early: 'Rune is at 0.0.x. Anything can change from one version to the next.',
  project: {
    heading: 'A project names its mods',
    body: 'A Rune project is a directory with a `rune.toml`. Mods are WebAssembly components, taken from a directory or from a registry.',
    run: 'Then `rune run` does the rest:',
    steps: [
      'Downloads the mods that are missing.',
      'Picks the newest installed runtime the project works with.',
      'Starts the project, in a window or headless.',
    ],
    link: 'Running a project',
  },
  status: {
    works: 'What works',
    worksItems: [
      'Projects with mods from a directory or a registry',
      'Several runtime versions side by side, picked for each project',
      '`scribe`, the package manager for mods',
      'A mod registry that you can host yourself',
    ],
    notYet: 'Not yet',
    notYetItems: [
      'Packaging a whole project as one file, an rpak',
      'The registry and the app that share and run rpaks',
    ],
  },
  footer: { license: 'Licensed under MIT or Apache 2.0, at your option.' },
};
