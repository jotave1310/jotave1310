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
} from "./print.mjs";
const black = "#1d141d",
	ruby = "#bf163e",
	blush = "#ff9c93",
	pearl = "#ffe6d7";
function lens() {
	const eye = "M-410 0Q0 -384 410 0Q0 384 -410 0Z";
	const defs =
		"<defs>" +
		grad(
			"iris",
			["#f6937c", "#a51b3e", "#560e2c", "#cb2c47", "#ff8b7e"],
			'x1="0" y1="0" x2="1" y2=".25"',
		) +
		grad(
			"blade",
			[pearl, "#e8ab9d", "#773045", "#411a2a"],
			'x1="0" y1="0" x2=".1" y2="1"',
		) +
		'<clipPath id="eye">' +
		path(eye, "white") +
		"</clipPath></defs>";
	const ring = (r, c, w, d = "") => circle(0, 0, r, "none", c, w, d);
	const aperture = rep(9, (i) =>
		g(
			"rotate(" + i * 40 + ")",
			path(
				"M-52 -43L108 -133A172 172 0 0 0 -10 -172Z",
				"url(#blade)",
				black,
				2,
			) + path("M-47 -50L-9 -168", "none", blush, 1.6),
		),
	);
	const iris =
		circle(0, 0, 190, black) +
		ring(189, blush, 2) +
		ring(181, paper, 3, 'stroke-dasharray="1 5"') +
		circle(0, 0, 172, "url(#iris)") +
		'<g class="iris">' +
		aperture +
		"</g>" +
		ring(119, black, 27, 'stroke-dasharray="1 4"') +
		ring(96, paper, 1.5) +
		'<g class="focus">' +
		circle(0, 0, 91, black) +
		circle(0, 0, 84, "url(#iris)") +
		ring(74, black, 14, 'stroke-dasharray="1 3"') +
		circle(0, 0, 60, black, pink, 1.5) +
		circle(-24, -29, 14, paper) +
		circle(23, 27, 7, blush) +
		star(46, -49, 63, pearl) +
		"</g>";
	const borders = rep(7, (i) =>
		path(
			"M-410 0Q0 " +
				(-416 - 26 * i) +
				" 410 0M-410 0Q0 " +
				(416 + 26 * i) +
				" 410 0",
			"none",
			i < 3 ? blush : ruby,
			3.2 - i * 0.26,
		),
	);
	return (
		defs +
		borders +
		path(eye, pearl, pearl, 3) +
		'<g clip-path="url(#eye)">' +
		rep(50, (i) => path("M-430 " + (-95 + i * 4) + "H430", "none", ruby, 1.4)) +
		'<g class="look">' +
		iris +
		"</g></g>" +
		rep(4, (i) =>
			g(
				"scale(" + (i % 2 ? -1 : 1) + " " + (i > 1 ? -1 : 1) + ")",
				path("M-410 -125V-226H-308", "none", paper, 5) +
					path("M-376 -192H-332M-354 -214V-170", "none", blush, 2),
			),
		) +
		'<g class="scan">' +
		path("M-230 -216V216", "none", blush, 1.8) +
		circle(-230, -216, 5, blush) +
		circle(-230, 216, 5, blush) +
		"</g>"
	);
}
export function expotin(m) {
	const w = m ? 800 : 1200,
		h = m ? 996 : 750,
		p = m ? 42 : 54,
		r = w - p;
	const body =
		rect(0, 0, w, h, black) +
		line("03    /    Visão computacional", p, 75, m ? 36 : 29, pearl, 580) +
		link(r - 41, 35, 41, pearl) +
		at(m ? 400 : 364, m ? 509 : 377, m ? 0.836 : 0.78, lens()) +
		(m
			? display("EXPOTIN VISION", p, 121, 716, 107, paper)
			: display("EXPOTIN", 710, 174, 436, 111, paper) +
				display("VISION", 710, 305, 436, 111, blush, 160)) +
		flow(
			m
				? line(
						"No painel do Expotin Vision, reuni",
						p,
						816,
						42,
						paper,
						520,
						-0.028,
						716,
					) +
						line(
							"câmeras e dados de vários ambientes",
							p,
							872,
							42,
							paper,
							520,
							-0.028,
							716,
						) +
						line(
							"para acompanhar tudo de uma vez.",
							p,
							928,
							42,
							paper,
							520,
							-0.028,
							716,
						)
				: line(
						"No painel do Expotin Vision,",
						710,
						489,
						34,
						paper,
						520,
						-0.028,
						436,
					) +
						line(
							"reuni câmeras e dados de",
							710,
							531,
							34,
							paper,
							520,
							-0.028,
							436,
						) +
						line("vários ambientes para", 710, 573, 34, paper) +
						line(
							"acompanhar tudo de uma vez.",
							710,
							615,
							34,
							paper,
							520,
							-0.028,
							436,
						),
		);
	return {
		w,
		h,
		body,
		style:
			".look{animation:look 8s ease-in-out infinite}.focus{animation:focus 8s infinite}.iris{animation:turn 56s linear infinite}.scan{animation:scan 8s infinite}@keyframes focus{24%,71%{transform:scale(.76)}30%,80%{transform:scale(1.09)}}@keyframes look{0%,20%,83%,100%{transform:none}27%,47%{transform:translateX(-80px)}53%,74%{transform:translateX(76px)}}@keyframes scan{45%,55%{transform:translateX(460px)}}",
	};
}
