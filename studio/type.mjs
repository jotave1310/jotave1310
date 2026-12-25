import { fileURLToPath } from "node:url";
import { openSync } from "fontkit";
const archivo = openSync(
	fileURLToPath(new URL("./archivo.woff2", import.meta.url)),
);
const fonts = new Map();
export const n = (x) => Math.round(100 * x) / 100;
// Capitals in a 100-unit cap height. The diagonal terminals follow the cut of the J.
const shapes = {
	A: [82, "M0 100 25 0H57L82 100H56L52 80H29L25 100ZM33 60H48L41 22Z"],
	B: [
		73,
		"M0 0H40Q70 0 70 26Q70 42 55 48Q73 51 73 72Q73 100 40 100H0ZM25 20V39H35Q45 39 45 29T35 20ZM25 58V80H36Q47 80 47 69T36 58Z",
	],
	C: [
		77,
		"M77 43H51V36Q51 20 39 20Q26 20 26 36V64Q26 80 39 80Q51 80 51 64V58H77V64Q77 102 39 102Q0 102 0 61V39Q0 -2 39 -2Q77 -2 77 36Z",
	],
	D: [
		77,
		"M0 0H37Q77 0 77 41V59Q77 100 37 100H0ZM26 22V78H35Q51 78 51 59V41Q51 22 35 22Z",
	],
	E: [65, "M0 0H65L59 22H26V39H58V60H26V78H65L59 100H0Z"],
	F: [64, "M0 0H64L58 22H26V42H55V64H26V100H0Z"],
	G: [
		78,
		"M76 35H50Q49 20 39 20Q26 20 26 37V64Q26 81 39 81Q53 81 53 64H36L42 45H77V100H60L57 90Q50 102 33 102Q0 102 0 61V39Q0 -2 39 -2Q76 -2 76 35Z",
	],
	H: [77, "M0 0H26V38H51V0H77V100H51V61H26V100H0Z"],
	I: [26, "M0 0H26V100H0Z"],
	J: [68, "M42 0H68V65Q68 102 33 102Q0 102 0 68V59H24V68Q24 80 33 80T42 68Z"],
	L: [62, "M0 0H26V77H62L55 100H0Z"],
	M: [96, "M0 0H35L48 59L61 0H96V100H72V40L59 100H37L24 40V100H0Z"],
	N: [77, "M0 0H26L53 54V0H77V100H52L24 45V100H0Z"],
	O: [
		79,
		"M0 39Q0 -2 39.5 -2T79 39V61Q79 102 39.5 102T0 61ZM26 36V64Q26 80 39.5 80T53 64V36Q53 20 39.5 20T26 36Z",
	],
	P: [72, "M0 0H38Q72 0 72 34T38 68H26V100H0ZM26 21V47H35Q46 47 46 34T35 21Z"],
	R: [
		76,
		"M0 0H38Q73 0 73 33Q73 53 56 61L76 100H47L31 66H26V100H0ZM26 21V46H35Q47 46 47 33T35 21Z",
	],
	S: [
		73,
		"M0 68H25Q26 82 38 82Q48 82 48 74C48 59 1 62 1 28Q1 -2 36 -2Q70 -2 71 31H46Q45 18 35 18Q26 18 26 26C26 40 73 38 73 71Q73 102 37 102Q0 102 0 68Z",
	],
	T: [74, "M0 0H74L68 23H50V100H24V23H0Z"],
	U: [77, "M0 0H26V66Q26 80 38.5 80T51 66V0H77V64Q77 102 38.5 102T0 64Z"],
	V: [81, "M0 0H27L41 72L55 0H81L57 100H24Z"],
	X: [79, "M0 0H29L40 29L52 0H79L56 49L79 100H51L39 69L27 100H0L23 49Z"],
	"?": [
		65,
		"M0 32Q0 -2 33 -2Q65 -2 65 26C65 51 43 50 43 69H20C20 45 41 42 41 28Q41 18 32 18Q23 18 23 32ZM20 77H44V100H20Z",
	],
	" ": [22, ""],
};
shapes["Ã"] = [
	82,
	shapes.A[1] +
		" M13 -7Q16 -30 37 -23L48 -19Q54 -17 56 -24H70Q67 -2 47 -8L35 -12Q29 -14 27 -7Z",
];
shapes["É"] = [65, shapes.E[1] + " M18 -7L29 -25H55L36 -7Z"];
const pairs = {
	AV: -10,
	VA: -10,
	LV: -8,
	TA: -8,
	AT: -9,
	RA: -1,
	ÃO: 1,
	OÃ: 1,
	AO: 1,
	VO: -1,
	TO: 1,
	JA: 1,
	AL: 3,
	VI: 3,
	ES: 3,
	TE: 2,
	RO: 2,
	TI: 1,
	LA: 1,
};
export function display(str, x, y, w, h, c, delay = 0) {
	let u = 0,
		paths = "";
	for (const [i, ch] of [...str].entries()) {
		const [width, d] = shapes[ch];
		if (i) u += pairs[str[i - 1] + ch] ?? 5;
		if (d)
			paths +=
				'<g transform="translate(' +
				u +
				' 0)"><path class="glyph" style="animation-delay:' +
				(delay + i * 43) +
				'ms" d="' +
				d +
				'"/></g>';
		u += width;
	}
	return (
		'<g transform="translate(' +
		x +
		" " +
		y +
		") scale(" +
		w / u +
		" " +
		h / 100 +
		')" fill="' +
		c +
		'" fill-rule="evenodd">' +
		paths +
		"</g>"
	);
}
// Archivo outlines. Separate advances retain kerning and ligatures without a webfont request.
export function line(
	s,
	x,
	y,
	size,
	c,
	weight = 520,
	tracking = -0.028,
	max = 1600,
	align = 0,
) {
	if (!fonts.has(weight))
		fonts.set(weight, archivo.getVariation({ wght: weight }));
	const { glyphs, positions } = fonts.get(weight).layout(s);
	let pen = 0;
	const paths = glyphs
		.map((g, i) => {
			const p = positions[i],
				d = g.path.toSVG();
			const b = d
				? '<path transform="translate(' +
					n(pen + p.xOffset) +
					" " +
					p.yOffset +
					')" d="' +
					d +
					'"/>'
				: "";
			pen += p.xAdvance + tracking * 1000;
			return b;
		})
		.join("");
	const w = pen - tracking * 1000,
		k = Math.min(size / 1000, max / w);
	return (
		'<g fill="' +
		c +
		'" transform="translate(' +
		n(x - k * w * align) +
		" " +
		y +
		") scale(" +
		k +
		" " +
		-size / 1000 +
		')">' +
		paths +
		"</g>"
	);
}
