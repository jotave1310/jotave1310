import { n, display, line } from "./type.mjs";
import {
	g,
	at,
	rep,
	flow,
	grad,
	path,
	rect,
	star,
	link,
	circle,
	paper,
	ink,
	wine,
	pink,
	ja,
} from "./print.mjs";
function plan() {
	const grid =
		rep(17, (i) =>
			path("M" + (i * 20 - 40) + " -45V195", "none", "#c8bbae", 0.56),
		) +
		rep(12, (i) =>
			path("M-44 " + (i * 20 - 35) + "H288", "none", "#c8bbae", 0.56),
		);
	const dots = [
		[91, 0],
		[0, 150],
		[241, 150],
		[208, 0],
		[173, 50],
		[111, 94],
		[190, 150],
	];
	return (
		grid +
		path(
			"M-30 0H276M-30 150H276M80 -24L6 196M162 -33L87 184M201 -33L249 183",
			"none",
			ink,
			0.8,
			'stroke-dasharray="3 3"',
		) +
		circle(41, 80, 70, "none", wine, 0.9) +
		path(ja, wine, wine, 1, 'fill-opacity=".1"') +
		path(
			ja,
			"none",
			wine,
			2.2,
			'class="trace" pathLength="400" stroke-dasharray="400 400"',
		) +
		dots.map(([x, y]) => circle(x, y, 3.5, paper, wine, 1.8)).join("") +
		path("M208 0H247M241 150L273 102", "none", wine, 1.25) +
		rect(244, -3, 6, 6, wine) +
		rect(270, 99, 6, 6, wine)
	);
}
export function bench(m) {
	const w = m ? 800 : 1200,
		h = m ? 804 : 510,
		p = m ? 42 : 54,
		r = w - p;
	const labels = ["Interfaces", "Servidores e dados", "Ambiente"];
	const sets = [
		"HTML, CSS, JavaScript, TypeScript e React",
		"PHP, Python e MySQL",
		"Git, GitHub e Linux",
	];
	const rows = rep(3, (i) => {
		const y = (m ? 464 : 186) + (m ? 120 : 111) * i,
			x = m ? p : 54;
		return (
			line(labels[i], x, y, m ? 32 : 26, wine, 650) +
			line(
				sets[i],
				x,
				y + (m ? 54 : 44),
				m ? 42 : 32,
				ink,
				520,
				-0.027,
				m ? 716 : 603,
			)
		);
	});
	const body =
		rect(0, 0, w, h, paper) +
		display("FERRAMENTAS", p, m ? 57 : 54, m ? 600 : 481, m ? 69 : 57, wine) +
		link(r - 39, m ? 68 : 57, 39, wine) +
		at(m ? 266 : 731, m ? 199 : 180, m ? 1.1 : 1.45, plan()) +
		flow(rows);
	return {
		w,
		h,
		body,
		style:
			".trace{animation:stroke 7s ease-in-out infinite}@keyframes stroke{0%,100%{stroke-dashoffset:400}33%,72%{stroke-dashoffset:0}}",
	};
}
function plane() {
	return (
		path(
			"M-299 85C-261 137 -129 141 -160 63C-194 -21 -327 92 -200 99C-108 104 -112 72 -49 38",
			"none",
			pink,
			3,
			'stroke-dasharray="8 9" class="trail"',
		) +
		'<g class="plane">' +
		path("M-136 -16L170 -122L-40 26Z", paper) +
		path("M-40 26L170 -122L-11 39L-51 107Z", "#d9827c") +
		path("M-51 107L-11 39L29 60Z", "#471325") +
		path("M-11 39L170 -122L80 132Z", "#ffddc8") +
		path("M-7 38L158 -112L2 45Z", paper) +
		"</g>"
	);
}
export function contact(m) {
	const w = m ? 800 : 1200,
		h = m ? 572 : 524,
		p = m ? 42 : 54,
		r = w - p;
	const body =
		rect(0, 0, w, h, wine) +
		display("VAMOS", p, m ? 79 : 65, m ? 397 : 524, m ? 121 : 141, paper) +
		display(
			"CONVERSAR?",
			p,
			m ? 235 : 237,
			w - p * 2,
			m ? 147 : 147,
			paper,
			145,
		) +
		at(m ? 638 : 960, m ? 127 : 118, m ? 0.61 : 0.74, plane()) +
		path("M" + p + " " + (h - 106) + "H" + r, "none", pink, 1.6) +
		flow(
			line("Falar pelo WhatsApp", p, h - 43, m ? 42 : 33, paper, 570) +
				link(r - 36, h - 74, 36, paper),
		);
	return {
		w,
		h,
		body,
		style:
			".plane{animation:send 5s ease-in-out infinite}.trail{animation:dash 5s linear infinite}@keyframes send{40%,50%{transform:translate(16px,-10px) rotate(3deg)}}@keyframes dash{to{stroke-dashoffset:-102}}",
	};
}
export const social = (label) => (m) => {
	const w = m ? 400 : 600,
		h = m ? 119 : 105,
		p = m ? 42 : 54;
	return {
		w,
		h,
		body:
			rect(0, 0, w, h, paper) +
			line(label, p, m ? 74 : 65, m ? 43 : 36, ink, 620) +
			flow(link(w - p - 30, m ? 45 : 38, 30, wine)),
		style: "",
	};
};
