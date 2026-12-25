import { n } from "./type.mjs";
export const paper = "#f4f1ea",
	ink = "#20181d",
	wine = "#81112c",
	pink = "#e7b8ad",
	red = "#c13248";
export const ja =
	"M91 0H142L111 94C98 133 78 150 42 150H0L14 108H37Q56 108 62 90ZM151 0H208L241 150H190L173 50L140 150H89Q110 135 120 94Z";
export const rep = (count, fn) =>
	Array.from({ length: count }, (_, i) => fn(i)).join("");
export const g = (t, content, params = "") =>
	'<g transform="' + t + '" ' + params + ">" + content + "</g>";
export const at = (x, y, k, b) =>
	g("translate(" + x + " " + y + ") scale(" + k + ")", b);
export const path = (d, f = "none", s = "none", w = 1, p = "") =>
	'<path d="' +
	d +
	'" fill="' +
	f +
	'" stroke="' +
	s +
	'" stroke-width="' +
	w +
	'" ' +
	p +
	"/>";
export const circle = (x, y, r, f, s = "none", w = 1, p = "") =>
	'<circle cx="' +
	x +
	'" cy="' +
	y +
	'" r="' +
	r +
	'" fill="' +
	f +
	'" stroke="' +
	s +
	'" stroke-width="' +
	w +
	'" ' +
	p +
	"/>";
export const rect = (x, y, w, h, c) =>
	'<rect x="' +
	x +
	'" y="' +
	y +
	'" width="' +
	w +
	'" height="' +
	h +
	'" fill="' +
	c +
	'"/>';
export const grad = (id, cs, pos = 'x1="0" y1="0" x2="0" y2="1"') =>
	'<linearGradient id="' +
	id +
	'" ' +
	pos +
	">" +
	cs
		.map(
			(c, i) =>
				'<stop offset="' +
				n(i / (cs.length - 1)) +
				'" stop-color="' +
				c +
				'"/>',
		)
		.join("") +
	"</linearGradient>";
export const link = (x, y, k, c) =>
	at(x, y, k / 40, path("M1 39L38 2M3 2H38V37", "none", c, 4.5));
export const star = (x, y, k, c) =>
	at(
		x,
		y,
		k / 100,
		path("M0 -50Q3 -3 50 0Q3 3 0 50Q-3 3 -50 0Q-3 -3 0 -50", c),
	);
export const flow = (b) => '<g class="motion">' + b + "</g>";
export const sheet = (w, h, s, title, style, move) =>
	'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
	w +
	'" height="' +
	h +
	'" viewBox="0 0 ' +
	w +
	" " +
	h +
	'" role="img"><title>' +
	title +
	"</title>" +
	(move
		? "<style>@media(prefers-reduced-motion:no-preference){.glyph{animation:set .75s cubic-bezier(.18,.82,.21,1) backwards;transform-origin:0 100px}.motion{animation:place .85s .28s backwards}" +
			style +
			"}@keyframes set{0%{transform:translateY(12px) scaleY(.12);opacity:.22}100%{transform:none}}@keyframes place{from{opacity:.35;transform:translateY(9px)}}@keyframes turn{to{transform:rotate(360deg)}}@keyframes flash{0%,65%,100%{transform:scale(.74)}78%{transform:scale(1.22)}}@keyframes sweep{0%,15%{transform:translateX(-800px)}62%,100%{transform:translateX(800px)}}</style>"
		: "") +
	s +
	"</svg>";
