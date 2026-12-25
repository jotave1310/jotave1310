import { line, display, n } from "./type.mjs";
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
	pink,
	wine,
	ink,
	ja,
} from "./print.mjs";
const pearl = [
	"#fff9ee",
	"#fae5d6",
	"#f6eee4",
	"#cb948a",
	"#f7d9c3",
	"#fffdf5",
];
const shade = [
	"#f4b5a4",
	"#ffefdd",
	"#b86564",
	"#7a142b",
	"#330417",
	"#df8375",
	"#ffdcc5",
	"#8a293b",
];
const edges = ["#fff6e7", "#ffc6a8", "#8c3041", "#f09f92", "#f5cbc3"];
const defs =
	'<defs><path id="mark" d="' +
	ja +
	'"/>' +
	grad("pearl", pearl, 'x1=".05" y1="0" x2=".8" y2=".93"') +
	grad("layer", shade, 'x1=".56" y1="0" x2=".35" y2="1"') +
	grad("edge", edges) +
	grad("ground", ["#540520", "#87102d", "#740922", "#5b061c"]) +
	'<clipPath id="face"><path d="' +
	ja +
	'"/></clipPath></defs>';
function monogram() {
	const slices = rep(40, (i) => {
		const t = i / 39,
			theta = -0.9 + 1.18 * t,
			cos = Math.cos,
			sin = Math.sin;
		const x = -198 + 390 * t,
			y = 15 - 48 * Math.sin(t * Math.PI),
			a = theta - 0.35;
		const transform =
			"translate(" +
			n(x) +
			" " +
			n(y) +
			") matrix(" +
			[
				1.65 * cos(a),
				-0.55 + 0.485 * sin(theta),
				0.33 + sin(theta) * 0.67,
				1.67 * cos(theta * 0.4),
				0,
				0,
			]
				.map(n)
				.join(" ") +
			") translate(-120 -75)";
		return (
			'<g class="leaf" style="animation-delay:' +
			n(i * 0.016) +
			's">' +
			g(
				transform,
				'<use xlink:href="#mark" fill="#330418" stroke="#44091d" stroke-width="3" transform="translate(-3 2)"/><use xlink:href="#mark" stroke="url(#edge)" stroke-width="1.4" fill="url(#' +
					(i == 39 ? "pearl" : "layer") +
					')"/>' +
					(i === 39
						? '<g clip-path="url(#face)"><g class="glow">' +
							path(
								"M-15 -40H30L-65 210H-110Z",
								"#fffefd",
								"none",
								0,
								'opacity=".48"',
							) +
							"</g></g>"
						: '<use xlink:href="#mark" fill="#350415" opacity="' +
							n(0.54 - 0.49 * t) +
							'"/>'),
			) +
			"</g>"
		);
	});
	const orbit =
		'<ellipse rx="527" ry="140" fill="none" stroke="#fcc8b8" stroke-width="1.15" opacity=".66"/>';
	return (
		g(
			"rotate(-12)",
			orbit +
				g(
					"translate(-463 67)",
					'<g class="flare">' + star(0, 0, 63, paper) + "</g>",
				) +
				circle(493, -49, 5, paper),
		) +
		g(
			"rotate(11)",
			'<ellipse rx="486" ry="153" fill="none" stroke="#fbb6a5" stroke-width="1" opacity=".51"/>' +
				circle(-405, -85, 5, paper) +
				star(464, 45, 30, pink),
		) +
		'<g class="float">' +
		slices +
		"</g>"
	);
}
export function cover(m) {
	const w = m ? 800 : 1200,
		p = m ? 42 : 54,
		r = w - p,
		base = m ? 672 : 835,
		h = base + (m ? 379 : 236);
	const style =
		".leaf{animation:fan .98s cubic-bezier(.19,.75,.19,1) backwards}.float{animation:breathe 8s 1.5s ease-in-out infinite}.glow{animation:sweep 7s infinite}.flare{animation:flash 6s infinite}@keyframes fan{from{opacity:0;transform:translate(-87px,28px) rotate(12deg)}60%{opacity:1}}@keyframes breathe{50%{transform:translateY(-11px) rotate(-1.6deg)}}";
	const body =
		defs +
		rect(0, 0, w, base, "url(#ground)") +
		at(p, 40, 0.29, path(ja, paper)) +
		line(
			"Creative Developer",
			r,
			m ? 79 : 75,
			m ? 37 : 32,
			paper,
			540,
			-0.035,
			600,
			1,
		) +
		at(w / 2 - (m ? 23 : 35), m ? 256 : 293, m ? 0.615 : 0.88, monogram()) +
		display(
			"JOÃO ALVES",
			p,
			m ? 471 : 581,
			w - p * 2,
			m ? 155 : 200,
			paper,
			430,
		) +
		rect(0, base, w, h - base, paper) +
		(m
			? line("Sou desenvolvedor web em", p, base + 81, 51, ink, 550) +
				line(
					"Cruzeiro, SP. Crio sites e sistemas",
					p,
					base + 142,
					51,
					ink,
					550,
					-0.036,
					w - 2 * p,
				) +
				line(
					"para empresas de todo o Brasil.",
					p,
					base + 203,
					51,
					ink,
					550,
					-0.036,
					w - 2 * p,
				)
			: line(
					"Sou desenvolvedor web em Cruzeiro, SP. Crio sites",
					p,
					base + 72,
					43,
					ink,
					540,
					-0.034,
					w - 2 * p,
				) +
				line(
					"e sistemas para empresas de todo o Brasil.",
					p,
					base + 123,
					43,
					ink,
					540,
					-0.034,
					w - 2 * p,
				)) +
		flow(
			line(
				"Visitar meu portfólio",
				p,
				h - (m ? 53 : 42),
				m ? 40 : 29,
				wine,
				690,
			) + link(r - (m ? 34 : 25), h - (m ? 86 : 66), m ? 34 : 25, wine),
		) +
		path("M" + p + " " + (h - (m ? 35 : 29)) + "H" + r, "none", wine, 2);
	return { w, h, body, style };
}
