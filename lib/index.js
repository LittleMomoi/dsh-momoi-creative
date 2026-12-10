import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/** Cordis plugin identity. */
export const name = "momoi-creative";
/** Registry used by the bundled provider. */
export const inject = ["skills"];

/**
 * 本地 rank 300（custom 档）：同层压过其他同名技能注册（400），
 * 安装本插件后插件内的副本是唯一真源。
 */
const RANK = 300;
const PROVIDER = "momoi-creative";
const SKILL_NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function unquote(raw) {
	const text = raw.trim();
	if (text.startsWith('"') && text.endsWith('"') && text.length >= 2) {
		try {
			return JSON.parse(text);
		} catch {
			return text.slice(1, -1);
		}
	}
	if (text.startsWith("'") && text.endsWith("'") && text.length >= 2) return text.slice(1, -1);
	return text;
}

/** 只取 frontmatter 的 name 与 description（本包 SKILL.md 就这两个键）。 */
function parseSkill(raw) {
	const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw);
	if (!match || match[1] === undefined) throw new Error("no YAML frontmatter");
	let skillName;
	let description;
	for (const line of match[1].split(/\r?\n/u)) {
		const field = /^(name|description):\s*(.*)$/u.exec(line);
		if (field === null) continue;
		if (field[1] === "name") skillName = unquote(field[2] ?? "");
		else description = unquote(field[2] ?? "");
	}
	if (skillName === undefined || !SKILL_NAME_RE.test(skillName)) throw new Error("invalid or missing name");
	if (description === undefined || description.length === 0) throw new Error("missing description");
	return { skillName, description, content: raw.slice(match[0].length).trim() };
}

export function apply(ctx) {
	const assetRoot = fileURLToPath(new URL("../assets/", import.meta.url));
	const reported = new Map();

	function failed(key, error) {
		const message = String(error);
		if (reported.get(key) !== message) {
			reported.set(key, message);
			ctx.logger?.warn?.("momoi-creative: skill \"" + key + "\" is unavailable: " + message);
		}
	}

	async function readSkill(dirName, signal) {
		const directory = join(assetRoot, dirName);
		const file = join(directory, "SKILL.md");
		try {
			return { directory, ...parseSkill(await readFile(file, { encoding: "utf8", signal })) };
		} catch (error) {
			if (signal?.aborted === true) throw error;
			failed(dirName, error);
			return undefined;
		}
	}

	ctx.skills.registerProvider((control) => ({
		name: PROVIDER,
		async list(options) {
			let entries;
			try {
				entries = await readdir(assetRoot, { withFileTypes: true });
			} catch (error) {
				failed(assetRoot, error);
				return { candidates: [], complete: false };
			}
			const candidates = [];
			for (const entry of entries) {
				if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
				const read = await readSkill(entry.name, options.signal);
				if (read === undefined) continue;
				candidates.push({
					name: read.skillName,
					description: read.description,
					invocation: { modelInvocable: true, userInvocable: true },
					provider: PROVIDER,
					source: "bundled",
					rank: RANK,
					resourceBase: { kind: "directory", path: read.directory },
					locator: join(read.directory, "SKILL.md"),
				});
			}
			return { candidates, complete: true };
		},
		async get(candidate, options) {
			const { rank: _rank, locator: _locator, ...summary } = candidate;
			const read = await readSkill(candidate.name, options.signal);
			if (read === undefined) {
				control.invalidate();
				return undefined;
			}
			return { ...summary, content: read.content };
		},
	}));
}
