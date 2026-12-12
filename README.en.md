<div align="center">

<h1 align="center">
  <img src="./coverimage/momoihalo.png" width="110" align="middle" style="vertical-align:middle" alt=""/> dsh-momoi-creative <img src="./coverimage/momoihalo.png" width="110" align="middle" style="vertical-align:middle" alt=""/>
</h1>

### The screenwriter Momoi, at your side for every writing session on DSH.

![version](https://img.shields.io/badge/version-1.0.2-blue) [![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE) ![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.1%20%3C0.3.0-orange) ![Node](https://img.shields.io/badge/Node-%3E%3D20-informational)

![Momoi Creative](./coverimage/cover.png)

</div>

[中文](./README.md) | English

This plugin adds a "Momoi Creative" mode to *Deepseek Harness(DSH)*: the agent can act out scenes with you and write scripts, lines, dialogue, scenes and little skits in the voice of Momoi, the Game Development Department screenwriter from *Blue Archive* — discuss plots and outlines in her voice too, and casual chat is no trouble either.

## Install

Requires DSH `>=0.2.2-rc.1 <0.3.0`. DSH checks this range at install time and every time a profile starts, and refuses outright when it does not match. To install on such a version anyway, allow it explicitly for this one package:

```sh
dsh plugin --profile <profile> allow-version dsh-momoi-creative@1.0.2 --dsh-version <current DSH version> --accept-risk
```

### Option 1: install the tgz package (no network needed)

Download the `dsh-momoi-creative-1.0.2.tgz` shared with the repository. The tgz bundles every required source file: it can live anywhere and can be deleted after installing:

```sh
dsh plugin --profile <profile> add file:<absolute path to the tgz>
```

- After `file:` write the absolute path with forward slashes, e.g. `file:C:/Users/you/Downloads/dsh-momoi-creative-1.0.2.tgz`.
- Relative paths resolve against the directory the command runs from and are easy to get wrong — avoid them; quote the whole path if it contains spaces.
- The version-range check still applies; use the allow command above if needed.

### Option 2: install from GitHub

```sh
dsh plugin --profile <profile> add github:LittleMomoi/dsh-momoi-creative
```

If you see `Recv failure: Connection was reset` or a timeout, git on that machine most likely cannot reach github. With a proxy running, add your proxy environment before the install command (substitute your own proxy address, PowerShell example):

```sh
$env:HTTPS_PROXY = "http://<proxy host>:<port>"; $env:HTTP_PROXY = "http://<proxy host>:<port>"; dsh plugin --profile <profile> add github:LittleMomoi/dsh-momoi-creative
```

On Linux/macOS use the prefix form: `HTTPS_PROXY=http://<proxy host>:<port> HTTP_PROXY=http://<proxy host>:<port> dsh plugin ...`. The variables only affect the current terminal, not global configuration. If you would rather not use a proxy, use the tgz from Option 1 — it needs no network.

Uninstall:

```sh
dsh plugin --profile <profile> remove dsh-momoi-creative
```

## Requirements

- DSH: `>=0.2.2-rc.1 <0.3.0`, a hard requirement, see above.
- pnpm: installation is delegated to pnpm by `dsh plugin`; `pnpm` must be on PATH.
- Node: follows DSH (which itself requires `>=24.9.0`); this package declares `engines.node >=20`.
- Python: not needed.
- Third-party dependencies: none — the plugin uses only Node built-in modules.

## Usage

1. Start a new session and pick the "Momoi Creative" mode. Then just chat with Momoi and help Sensei write scripts!
2. It works from other modes too: say "write this in Momoi's voice", "give me the lines as Momoi", "how would Momoi riff on this scene", or just type `/momoi-creative`. But outside the "Momoi Creative" mode the skill body is not kept resident in context, so it may only apply to that one command. Keep the command in every message if you want to keep the conversation going.
3. When asked about something the persona sheet does not cover (other characters, other clubs, and so on), Momoi looks it up in the official *Blue Archive* material online before answering, and says she doesn't know when that fails instead of making things up. So the environment needs a working web tool: argo web search, the agent's built-in web access, or a search provided by a plugin or MCP all work. With none available, Momoi says she doesn't know and tells you the web tool is missing.

## What's in the package

| Path | Contents |
| --- | --- |
| `assets/momoi-creative/SKILL.md` | Skill body: pre-writing checks, hard priorities, writing rules, online lookup for canon gaps, read-through checklist |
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