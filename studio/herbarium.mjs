import { n, line, display } from "./type.mjs";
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
const red = "#a71734",
	deep = "#520e26",
	black = "#22121b";
function branch() {
	const shape = "M0 0C-202 -221 25 -296 54 -410C47 -324 205 -103 0 0Z";
	const spine = (t) => [
		n(43 * Math.sin(t * 5) - 0.68 * t + 54 * t * t + 42 * t),
		n(-410 * t),
	];
	const ribs = (side) =>
		rep(28, (i) => {
			const t = i / 30.3,
				[x, y] = spine(t),
				s = Math.sin(Math.PI * t),
				off = side * (100 + 30 * s);
			return path(
				"M" +
					x +
					" " +
					y +
					"Q" +
					n(x + off * 0.63) +
					" " +
					(y - 39) +
					" " +
					n(x + off) +
					" " +
					n(y - 123 + 18 * s),
				"none",
				side === 1 ? "#ffd9be" : paper,
				side === 1 ? 2 : 3.65,
			);
		});
	const main = rep(46, (i) => {
		let [x, y] = spine(i / 45);
		return (i ? "L" : "M") + x + " " + y;
	});
	const leaf =
		'<g id="l">' +
		path(shape, "url(#petal)", paper, 3) +
		'<g clip-path="url(#boundary)">' +
		path(main + "H-190V20Z", deep) +
		ribs(-1) +
		ribs(1) +
		path(main, "none", paper, 4) +
		"</g></g>";
	const defs =
		"<defs>" +
		grad("petal", [red, "#d2474b", wine, deep]) +
		'<clipPath id="boundary">' +
		path(shape, black) +
		"</clipPath>" +
		leaf +
		"</defs>";
	const sprig = (x, y, a, k, f = 1) =>
		g(
			"translate(" +
				x +
				" " +
				y +
				") rotate(" +
				a +
				") scale(" +
				k * f +
				" " +
				k +
				")",
			'<use xlink:href="#l"/>',
		);
	const limb =
		"M-110 246C-62 133 53 84 38 -69Q42 -138 88 -190M23 77Q-14 20 -102 -11M37 17Q102 -65 144 -48M-53 164Q-92 102 -181 103M-31 143Q46 142 87 179";
	const bug =
		rep(3, (i) =>
			g(
				"rotate(" + (i * 41 - 48) + ")",
				path("M-40 15Q-75 3 -74 -17M40 15Q75 3 74 -17", "none", black, 6),
			),
		) +
		path("M-15 -60L-29 -87M15 -60L29 -87", "none", black, 4) +
		circle(0, -47, 30, black) +
		circle(0, -43, 22, paper) +
		'<ellipse rx="56" ry="63" fill="' +
		black +
		'"/>' +
		'<ellipse rx="50" ry="57" fill="#e72938"/>' +
		path("M0 -57V57", "none", black, 4) +
		rep(2, (i) =>
			g(
				"scale(" + (i ? -1 : 1) + " 1)",
				circle(23, -26, 10, black) +
					circle(32, 1, 8, black) +
					circle(17, 27, 12, black),
			),
		) +
		path("M-42 -8Q-37 -36 -18 -40", "none", paper, 5);
	return (
		defs +
		circle(0, -33, 281, "none", "#b28b7e", 1.25) +
		circle(0, -33, 244, "none", "#ad8b7e", 1.5, 'stroke-dasharray="3 8"') +
		'<g class="plant">' +
		path(limb, "none", deep, 7) +
		sprig(41, -50, 13, 0.76) +
		sprig(17, 69, -55, 0.86, -1) +
		sprig(47, 12, 62, 0.83) +
		sprig(-57, 165, -92, 0.62) +
		sprig(-29, 141, 100, 0.76, -1) +
		path("M-110 246C-62 133 53 84 38 -69", "none", deep, 6) +
		g(
			"translate(-115 -49) rotate(-34) scale(.73)",
			'<g class="beetle">' + bug + "</g>",
		) +
		"</g>" +
		g(
			"translate(-119 -59)",
			circle(0, 0, 90, "none", paper, 2) +
				circle(0, 0, 96, "none", black, 2) +
				'<g class="aim">' +
				rep(4, (i) =>
					g("rotate(" + i * 90 + ")", path("M0 80V112", "none", black, 4)),
				) +
				"</g>",
		) +
		star(206, -228, 45, red) +
		star(-229, 164, 34, red)
	);
}
export function agro(m) {
	const w = m ? 800 : 1200,
		h = m ? 1020 : 733,
		p = m ? 42 : 54,
		r = w - p;
	const body =
		rect(0, 0, w, h, paper) +
		line("02    /    Python e PWA", p, 75, m ? 36 : 29, deep, 580) +
		link(r - 41, 35, 41, deep) +
		at(m ? 393 : 851, m ? 540 : 424, m ? 0.775 : 0.81, branch()) +
		(m
			? display("AGROVISION", p, 121, 716, 116, wine)
			: display("AGRO", p, 158, 469, 144, wine) +
				display("VISION", p, 320, 514, 144, wine, 158)) +
		flow(
			m
				? line(
						"No AgroVision, uma foto da planta",
						p,
						814,
						42,
						ink,
						520,
						-0.028,
						716,
					) +
						line(
							"é o ponto de partida para detectar",
							p,
							868,
							42,
							ink,
							520,
							-0.028,
							716,
						) +
						line(
							"pragas no campo com a ajuda da",
							p,
							922,
							42,
							ink,
							520,
							-0.028,
							716,
						) +
						line("visão computacional.", p, 976, 42, ink)
				: line(
						"No AgroVision, uma foto da planta",
						p,
						538,
						35,
						ink,
						520,
						-0.028,
						506,
					) +
						line(
							"é o ponto de partida para detectar",
							p,
							580,
							35,
							ink,
							520,
							-0.028,
							506,
						) +
						line(
							"pragas no campo com a ajuda da",
							p,
							622,
							35,
							ink,
							520,
							-0.028,
							506,
						) +
						line("visão computacional.", p, 664, 35, ink),
		);
	return {
		w,
		h,
		body,
		style:
			".plant{transform-origin:-110px 246px;animation:sway 7s ease-in-out infinite}.aim{animation:turn 30s linear infinite}.beetle{animation:walk 7s ease-in-out infinite}@keyframes sway{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1.35deg)}}@keyframes walk{35%,55%{transform:translateY(-20px) rotate(9deg)}}",
	};
}
