import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import { calendar, pieces } from "./data.json";
import { memes, slides } from "./visuals.json";
import { posts, replies, playbook } from "../creative/desk.json";
function el(id: string) {
	const e = document.getElementById(id);
	if (!e) throw Error(id);
	return e;
}
const menu = el("menu");
function toggle(open: boolean) {
	menu.setAttribute("aria-expanded", String(open));
	el("nav").classList.toggle("open", open);
}
menu.onclick = () => toggle(!el("nav").classList.contains("open"));
el("nav").onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") toggle(false);
});
function picker(id: string, labels: string[], show: (i: number) => void) {
	const root = el(id);
	const buttons = labels.map((s, i) => {
		const b = document.createElement("button");
		b.textContent = s;
		b.onclick = () => choose(i);
		return b;
	});
	function choose(i: number) {
		buttons.forEach((b, j) => {
			b.setAttribute("aria-pressed", String(i === j));
		});
		show(i);
	}
	root.replaceChildren(...buttons);
	choose(0);
}
const quizzes = [
	[
		"Unlimited coins worth 1, 3 and 4. Always take the largest that fits. What’s the smallest positive amount where that wastes a coin?",
		6,
		"4 + 1 + 1 loses to 3 + 3. For amounts 1–5 the optimal counts are 1, 2, 1, 1, 2. Greedy matches them all.",
		"Check the remainder after picking 4.",
	],
	[
		"New drawer. Unlimited 1, 4 and 5 coins. Find the smallest positive amount where taking the biggest coin wastes a coin.",
		8,
		"5 + 1 + 1 + 1 loses to 4 + 4. For amounts 1–7 both counts are 1, 2, 3, 1, 1, 2, 3.",
		"Which two equal coins can beat starting with 5?",
	],
	[
		"Eat fruit worth 2, 3, 6 and 8 points or swap any pair for 10 points. Use each fruit once. What’s your maximum score?",
		24,
		"Trade 2 and 3. Keep 6 and 8. Fresh earns 19, one glass 24 and two glasses 20. For one glass the cheapest pair sacrifices the fewest points.",
		"Compare zero, one and two glasses.",
	],
] as const;
picker("quizNav", ["Coins", "48h remix", "Fruit"], (i) => {
	const [question, key, answer, hint] = quizzes[i];
	el("quiz").innerHTML =
		`<p>${question}</p><form id="attempt"><input aria-label="Your whole number answer" inputmode="numeric" placeholder="Your answer" maxlength="8"><button class="hot">Check ↵</button></form><div role="status" id="status"></div><button id="explain" class="line">Show solution</button>`;
	const reveal = (prefix: string) => {
		el("status").textContent = `${prefix + key}. ${answer}`;
	};
	el("attempt").onsubmit = (e) => {
		e.preventDefault();
		const value = el("attempt").querySelector("input")?.value.trim() || "";
		if (!/^\d+$/.test(value) || Number(value) < 1)
			el("status").textContent = "Enter a positive whole number.";
		else if (Number(value) === key) reveal("Accepted // ");
		else el("status").textContent = `Try again. ${hint}`;
	};
	el("explain").onclick = () => reveal("Answer // ");
});
picker(
	"mediaNav",
	["Memes", "X posts", "Replies", "Carousel", "Teaser"],
	(kind) => {
		const collection = [memes, posts, replies, slides, ["18 seconds"]][kind];
		const root = el("media");
		root.innerHTML =
			'<div id="stage"></div><div class="caption"><div id="count" class="label"></div><h3 id="title"></h3><p id="note"></p><div class="actions" id="controls"></div><a class="line" download id="save"></a></div>';
		let index = 0;
		const step = (d: number) => {
			index = (index + d + collection.length) % collection.length;
			render();
		};
		if (kind !== 4)
			for (const [label, d] of [
				["← Prev", -1],
				["Next →", 1],
			] as const) {
				const button = document.createElement("button");
				button.textContent = label;
				button.onclick = () => step(d);
				el("controls").append(button);
			}
		function render() {
			const n = index + 1,
				stage = el("stage"),
				save = el("save") as HTMLAnchorElement;
			el("count").setAttribute("aria-live", "polite");
			el("count").textContent = `Sample 0${n} / 0${collection.length}`;
			const [title, note] = [
				[
					[
						"The missing equals sign",
						"Five-year plan",
						"Debugging in production",
						"Just a hint",
						"Stack rent",
					][index],
					"A post-contest group chat joke. Follow up with a question about the bug that cost the most time.",
				],
				[
					posts[index]?.[0],
					"A proposed post in Red Bit’s voice. Schedule live notes only when the round is running.",
				],
				["In the replies", "Illustrative exchange. No real learner is quoted."],
				[
					"Break My Greedy",
					"Swipe concept for Instagram. Reveal the counterexample, explain the cost, then ask for the first failure with new coins.",
				],
				[
					"The 48-hour challenge",
					"Silent vertical teaser for X, Shorts and Reels. First pay six. Then change the coins and see who comes back.",
				],
			][kind];
			el("title").textContent = title;
			el("note").textContent = note;
			save.hidden = kind === 1 || kind === 2;
			if (kind === 1 || kind === 2) {
				stage.className = "paper";
				stage.textContent =
					kind === 1 ? posts[index][1] : replies[index].join("\n\n↳ ");
				if (kind === 1 && index >= 3) {
					const a = document.createElement("a");
					a.href =
						index === 3
							? "https://www.tle-eliminators.com/cp-sheet"
							: "https://www.tle-eliminators.com/cp-digest/graph-roadmap-series/depth-first-search-part-2";
					a.textContent = index === 3 ? "Open CP-31 ↗" : "Read CP Digest ↗";
					stage.append(document.createElement("br"), a);
				}
			} else {
				const url =
					kind === 4
						? "/teaser.mp4"
						: `/${kind === 0 ? "meme" : "slide"}${n}.png`;
				save.href = url;
				save.textContent = kind === 4 ? "Download MP4 ↓" : "Download PNG ↓";
				if (kind === 4)
					stage.innerHTML =
						'<video aria-label="Silent coin challenge teaser" controls playsinline preload="metadata" src="/teaser.mp4"></video><details><summary>Read transcript</summary>Pay 6 with unlimited 1, 3 and 4 coins. Greedy uses 4 + 1 + 1. Two threes win. After 48 hours try 1, 4 and 5. Where does greedy fail? Track who returns to explain.</details>';
				else {
					const img = new Image();
					img.src = url;
					img.alt = (kind === 0 ? memes : slides)[index];
					stage.replaceChildren(img);
				}
			}
		}
		render();
	},
);
picker(
	"pieceNav",
	[
		"01   X / The challenge",
		"02   X / The reveal",
		"03   Instagram / Story poll",
		"04   YouTube / Short",
		"05   Discord / Remix",
		"06   LinkedIn / Proof",
		"07   YouTube / Replay comment",
	],
	(i) => {
		el("piece").textContent = pieces[i].replace(/\n{3,}/g, "\n\n");
	},
);
picker(
	"filter",
	["All", "X", "Instagram", "YouTube", "Discord", "LinkedIn"],
	(i) => {
		const channel = ["", "X", "Instagram", "YouTube", "Discord", "LinkedIn"][i];
		const rows = calendar.filter((r) => r.channel.includes(channel));
		picker(
			"days",
			rows.map((r) => r.day.padStart(2, "0")),
			(j) => {
				const r = rows[j];
				el("day").innerHTML =
					`<div class="label">Day ${r.day} / ${r.time_IST} IST · ${r.channel}</div><h3>${r.asset.split(" (")[0]}</h3><p>${r.host_action}</p><small>Track · ${r.watch}${r.reveal_IST ? ` / Reveal ${r.reveal_IST}` : ""}</small>`;
			},
		);
	},
);
for (const [name, metric, body] of [
	[
		"Break My Greedy",
		"Attempts / 1K views",
		"Count distinct reasoned attempts at 24h. Try four matched pairs. Continue if the challenge wins three with at least ten attempts overall.",
	],
	[
		"One Line Before AC",
		"Useful fixes",
		"Invite a line of code and a failing test. Count distinct people explaining a fix within 24h. Review recurring errors every Friday.",
	],
	[
		"Run It Back, 48h",
		"Return rate",
		"Divide returning explainers by original participants. Test a 10 percentage point lift with at least 20 eligible participants per arm.",
	],
]) {
	const d = document.createElement("div");
	d.innerHTML = `<small>${name}</small><h3>${metric}</h3><p>${body}</p>`;
	el("tests").append(d);
}
for (const [name, body] of playbook) {
	const d = document.createElement("details");
	d.innerHTML = `<summary>${name}</summary><p>${body}</p>`;
	el("ops").append(d);
}
