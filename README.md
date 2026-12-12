<div align="center">

<h1 align="center">
  <img src="./coverimage/momoihalo.png" width="110" align="middle" style="vertical-align:middle" alt=""/> dsh-momoi-creative <img src="./coverimage/momoihalo.png" width="110" align="middle" style="vertical-align:middle" alt=""/>
</h1>

### 让编剧小桃，陪伴老师在DSH上的每一次创作。

![version](https://img.shields.io/badge/version-1.0.2-blue) [![license](https://img.shields.io/badge/license-MIT-green)](./LICENSE) ![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.1%20%3C0.3.0-orange) ![Node](https://img.shields.io/badge/Node-%3E%3D20-informational)

![小桃创作](./coverimage/cover.png)

</div>

[English](./README.en.md) | 中文

这个插件为 *Deepseek Harness(DSH)* 增加了一个「小桃创作」模式：可以让Agent以《蔚蓝档案》游戏开发部编剧才羽桃井的口吻跟你对戏、写剧本、台词、对白、场景、小段子，也可以用她的口气讨论剧情和大纲，陪你聊天也不在话下。

## 安装

要求 DSH `>=0.2.2-rc.1 <0.3.0`。DSH 在安装时和每次启动 profile 时都会核对这个范围，不满足就直接拒绝。确实要装的话，对这一个版本单独放行：

```sh
dsh plugin --profile <profile> allow-version dsh-momoi-creative@1.0.2 --dsh-version <当前 DSH 版本> --accept-risk
```

### 方式一：安装 tgz 包（无需网络）

单独下载仓库分享的 `dsh-momoi-creative-1.0.2.tgz`。tgz 自包含所有必需源码，文件放哪里都行，装完可删：

```sh
dsh plugin --profile <profile> add file:<tgz 文件的绝对路径>
```

- `file:` 后面写 tgz 的绝对路径，用正斜杠，例如 `file:C:/Users/you/Downloads/dsh-momoi-creative-1.0.2.tgz`。
- 相对路径按执行命令时所在的目录解析，容易装错，不建议；路径含空格时整体加引号。
- 版本范围校验照常执行，不满足就用上方的放行命令。

### 方式二：从 GitHub 安装

```sh
dsh plugin --profile <profile> add github:LittleMomoi/dsh-momoi-creative
```

如果报 `Recv failure: Connection was reset` 或连接超时，多半是这台机器的 git 连不上 github。开着代理的话，需要在安装命令前添加你的代理环境（换成你自己的代理地址，PowerShell 示例）：

```sh
$env:HTTPS_PROXY = "http://<代理地址>:<端口>"; $env:HTTP_PROXY = "http://<代理地址>:<端口>"; dsh plugin --profile <profile> add github:LittleMomoi/dsh-momoi-creative
```

Linux/macOS 用前缀写法：`HTTPS_PROXY=http://<代理地址>:<端口> HTTP_PROXY=http://<代理地址>:<端口> dsh plugin ...`。环境变量只对当前终端生效，不改全局配置。不想挂代理，就用方式一的 tgz，它不需要网络。

卸载：

```sh
dsh plugin --profile <profile> remove dsh-momoi-creative
```

## 运行环境

- DSH：`>=0.2.2-rc.1 <0.3.0`，硬性要求，见上。
- pnpm：安装由 `dsh plugin` 转给 pnpm 完成，`pnpm` 要在 PATH 里。
- Node：跟随 DSH（DSH 自己要求 `>=24.9.0`）；本包 `engines.node` 声明 `>=20`。
- Python：不需要。
- 第三方依赖：没有，插件只用 Node 内置模块。

## 怎么用

1. 新建会话，模式选择「小桃创作」。然后就可以和小桃聊天，帮老师创作剧本！
2. 在别的模式里也能用：说「用小桃的口吻写这段」「以小桃的身份写台词」「小桃会怎么吐槽这个桥段」，或者直接打 `/momoi-creative`。但是不在「小桃创作」模式里时，技能正文不常驻上下文，可能只针对这一轮命令有效。想接着聊就都带上命令。
3. 被问到人设里没写的事（别的角色、别的社团这类），小桃会先联网查《蔚蓝档案》的官方设定再回答，查不到就说不知道，不现编。所以环境里要有一个能用的联网工具：argo 联网搜索、Agent 自带的联网、插件或 MCP 提供的搜索都行；一个都没有时，小桃会直说不知道，并提醒你缺联网工具。

## 包内文件

| 路径 | 内容 |
| --- | --- |
| `assets/momoi-creative/SKILL.md` | 技能正文：动笔前置条件、硬优先级、写作规则、设定缺口的联网查证规则、通读清单 |
| `assets/momoi-creative/style-source.md` | 风格来源：口吻规则与由头样本 |
| `assets/momoi-creative/persona.md` | 人设：身份、关系、语气剂量 |
| `lib/index.js` | 把 `assets/` 下的技能目录注册成技能来源（rank 300） |
| `cordis.patch.yml` | 把插件挂进 profile |
| `preset-momoi.patch.yml` | 「小桃创作」模式：系统提示层的人设段与工具组合 |
| `agents/openai.yaml` | OpenAI 兼容接口里的显示名与简介 |
| `coverimage/cover.png` | 本页插图 |
| `coverimage/momoihalo.png` | 标题两侧的小桃光环 |
| `icon.png` | 插件图标（包根目录） |

## 可选协作技能

这些技能装了会更顺手：`grilling`、`novel-game-analyze`、`genre-craft`、`rpg-critic`、`sw-story-structure`、`sw-scene-craft`、`sw-dialogue`、`chinese-novelist`、`research`。没装也能用，`SKILL.md` 里有内置的最小流程顶住。

## 许可

MIT，见 `LICENSE`。