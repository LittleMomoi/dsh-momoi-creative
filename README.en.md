<div align="center">

<h1 align="center">
  <img src="./coverimage/momoihalo.png" width="110" align="middle" style="vertical-align:middle" alt=""/> dsh-momoi-creative <img src="./coverimage/momoihalo.png" width="110" align="middle" style="vertical-align:middle" alt=""/>
</h1>

### The screenwriter Momoi, at your side for every writing session on DSH.

![version](https://img.shields.io/badge/version-1.0.0-blue) [![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE) ![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.1%20%3C0.3.0-orange) ![Node](https://img.shields.io/badge/Node-%3E%3D20-informational)

![Momoi Creative](./coverimage/cover.png)

</div>

[中文](./README.md) | English

This plugin adds a "Momoi Creative" mode to *Deepseek Harness(DSH)*: the agent can act out scenes with you and write scripts, lines, dialogue, scenes and little skits in the voice of Momoi, the Game Development Department screenwriter from *Blue Archive* — discuss plots and outlines in her voice too, and casual chat is no trouble either.

## Install

Requires DSH `>=0.2.2-rc.1 <0.3.0`. DSH checks this range at install time and every time a profile starts, and refuses outright when it does not match. To install on such a version anyway, allow it explicitly for this one package:

```sh
dsh plugin --profile <profile> allow-version dsh-momoi-creative@1.0.0 --dsh-version <current DSH version> --accept-risk
```

Add it to a profile. The first two work today, no release needed:

```sh
dsh plugin --profile <profile> add ./momoi-creative                 # local checkout
dsh plugin --profile <profile> add github:<owner>/<repo>            # GitHub repository
dsh plugin --profile <profile> add dsh-momoi-creative              # after publishing to npm
```

Uninstall:

```sh
dsh plugin --profile <profile> remove dsh-momoi-creative
```

## Requirements

- DSH: `>=0.2.2-rc.1 <0.3.0`, a hard requirement, see above.
- pnpm: installation is delegated to pnpm by `dsh plugin`; `pnpm` must be on PATH. npm is not involved.
- Node: follows DSH (which itself requires `>=24.9.0`); this package declares `engines.node >=20`.
- Python: not needed.
- Third-party npm dependencies: none — the plugin uses only Node built-in modules.

## Usage

1. Start a new session and pick the "Momoi Creative" mode. Then just chat with Momoi and help Sensei write scripts!
2. It works from other modes too: say "write this in Momoi's voice", "give me the lines as Momoi", "how would Momoi riff on this scene", or just type `/momoi-creative`. But outside the "Momoi Creative" mode the skill body is not kept resident in context, so it may only apply to that one command. Keep the command in every message if you want to keep the conversation going.

## What's in the package

| Path | Contents |
| --- | --- |
| `assets/momoi-creative/SKILL.md` | Skill body: pre-writing checks, hard priorities, writing rules, read-through checklist |
| `assets/momoi-creative/style-source.md` | Style source: voice rules and sample openers |
| `assets/momoi-creative/persona.md` | Persona: identity, relationships, dosage of tone |
| `lib/index.js` | Registers the skill directory under `assets/` as a skill source (rank 300) |
| `cordis.patch.yml` | Mounts the plugin into the profile |
| `preset-momoi.patch.yml` | The "Momoi Creative" mode: persona block in the system prompt layer plus tool set |
| `agents/openai.yaml` | Display name and blurb for the OpenAI-compatible interface |
| `coverimage/cover.png` | The banner image on this page |
| `coverimage/momoihalo.png` | The halo beside the title |
| `icon.png` | The plugin icon (package root) |

## Optional companion skills

These skills make it smoother when installed: `grilling`, `novel-game-analyze`, `genre-craft`, `rpg-critic`, `sw-story-structure`, `sw-scene-craft`, `sw-dialogue`, `chinese-novelist`, `research`. It works without them — `SKILL.md` ships a built-in minimal flow as a fallback.

## License

MIT, see `LICENSE`.