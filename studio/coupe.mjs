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
} from "./print.mjs";
const dark = "#280f19",
	lacquer = "#98132c",
	light = "#ffd0ad",
	white = "#fff4db",
	clay = "#edc5ad";
function wheel(x) {
	const spoke =
		path("M-3 -17L-8 -61L2 -60L5 -19Z", light) +
		path("M1 -20L1 -57", "none", white, 2);
	const rubber =
		circle(0, 0, 86, dark, "#4c2431", 2) +
		circle(0, 0, 79, "none", "#6d4443", 1.5) +
		circle(0, 0, 68, light, "#000", 3) +
		circle(0, 0, 60, dark, white, 2);
	return at(
		x,
		299,
		1,
		rubber +
			circle(0, 0, 40, "#672532", "#99453f", 3) +
			'<g class="hub">' +
			rep(16, (i) => g("rotate(" + i * 22.5 + ")", spoke)) +
			circle(0, 0, 21, dark, white, 3) +
			rep(5, (i) => g("rotate(" + i * 72 + ")", circle(0, -13, 2.3, white))) +
			circle(0, 0, 8, lacquer, light, 2) +
			"</g>",
	);
}
const shell =
	"M45 260L65 224L48 192L130 178Q208 160 300 111C395 61 531 55 624 104L761 171Q882 185 966 227L986 248L1020 263L1026 322L998 335H906C912 167 702 153 703 330H342C347 157 132 171 139 322L40 298L32 278Z";
function car() {
	return (
		"<defs>" +
		grad("paint", [
			"#711126",
			"#bc2139",
			"#f14e4a",
			"#ae0d28",
			"#ff604e",
			"#ba132a",
			"#78081e",
			"#4a0d1d",
		]) +
		grad("chrome", [white, "#ca8970", dark, white, "#97273a"]) +
		'<clipPath id="frame">' +
		path(shell, "black") +
		"</clipPath></defs>" +
		'<ellipse cx="520" cy="384" rx="521" ry="8" fill="#290d17"/>' +
		path("M60 280L206 192H855L979 302L932 337L146 333Z", dark) +
		wheel(239) +
		wheel(805) +
		path(shell, "url(#paint)", dark, 4) +
		'<g clip-path="url(#frame)">' +
		path("M36 198L433 155L664 172L513 193L278 182L123 204Z", light) +
		path(
			"M56 212C339 133 481 209 761 171L892 193Q648 177 495 211T29 224Z",
			"#910c24",
		) +
		path("M27 222C244 154 516 241 865 184M79 237L781 209", "none", white, 2.1) +
		path("M22 278H1042V317H20Z", "#680b1d") +
		rep(18, (i) =>
			path(
				"M32 " + (253 + i * 4) + "L1033 " + (241 + i * 4),
				"none",
				i < 8 ? "#630d1c" : dark,
				i * 0.133 + 0.5,
			),
		) +
		path("M15 296L1026 308V329L15 321Z", "url(#chrome)") +
		path(
			"M113 282C145 145 335 140 358 285C317 151 153 181 113 282M685 267C702 157 892 142 925 284C874 142 716 186 685 267",
			light,
		) +
		path(
			"M133 315C117 156 363 146 349 324M694 316C694 141 923 170 911 320",
			"none",
			dark,
			6,
		) +
		'<g class="gloss">' +
		path("M-180 0H-20L-176 330H-336Z", white, "none", 1, 'opacity=".29"') +
		"</g></g>" +
		path("M219 167L343 108C399 80 524 72 602 107L722 170Z", dark, white, 5) +
		path(
			"M258 158L352 115Q370 106 383 105L344 160ZM411 101Q501 85 591 115L679 160L396 160Z",
			"#642838",
		) +
		path(
			"M280 157L366 118L324 157ZM466 98L526 100L470 160H413ZM537 104L546 106L499 160H482Z",
			"#ac6866",
		) +
		path(
			"M400 93L392 172M579 103L681 169M184 180Q367 55 513 76",
			"none",
			light,
			4,
		) +
		path(
			"M397 168Q376 227 404 298L657 300Q691 245 669 170M144 185L67 197L73 213M764 171L922 215",
			"none",
			dark,
			2.6,
		) +
		path("M730 155L752 165L754 171L694 168L596 102Z", dark) +
		path("M373 170L637 175M758 166L860 190", "none", white, 3) +
		path("M663 169L641 153Q626 137 612 155L616 170Z", lacquer, dark, 3) +
		path("M619 154L638 156M412 187H450", "none", white, 4) +
		path("M414 191H452", "none", dark, 5) +
		path("M906 215L970 236L984 252L943 244Z", white, dark, 2) +
		path("M924 224L973 243M64 218L131 211", "none", light, 3) +
		path("M54 222L105 218L87 246H42Z", dark) +
		path("M51 229L94 224", "none", "#ff604e", 6) +
		path(
			"M26 263L116 270L112 284L25 277ZM921 270L1034 258V274L924 285Z",
			"url(#chrome)",
			dark,
			3,
		) +
		path("M938 291H1020V307L938 311Z", dark) +
		rep(8, (i) => path("M" + (944 + i * 9) + " 294v12", "none", light, 1.6)) +
		path("M48 195L26 183L125 178L123 183Z", dark) +
		at(
			564,
			232,
			0.66,
			circle(0, 0, 43, white) +
				path("M-19 -22H-2L-12 22H-30ZM7 -22H24L14 22H-3Z", lacquer),
		) +
		g(
			"translate(970 238)",
			'<g class="spark">' + star(0, 0, 91, white) + "</g>",
		) +
		g("translate(398 98)", '<g class="spark">' + star(0, 0, 62, white) + "</g>")
	);
}
export function teles(m) {
	const w = m ? 800 : 1200,
		p = m ? 42 : 54,
		r = w - p,
		h = m ? 870 : 908;
	const body =
		rect(0, 0, w, h, clay) +
		line("01    /    Site comercial", p, 75, m ? 36 : 29, dark, 580) +
		link(r - 41, 35, 41, dark) +
		display("TELES", p, 115, w - p * 2, m ? 235 : 305, lacquer) +
		at(
			m ? 35 : 79,
			m ? 257 : 292,
			m ? 0.69 : 0.968,
			'<g class="car">' + car() + "</g>",
		) +
		flow(
			line(
				"Estética Automotiva",
				p,
				m ? 638 : 753,
				m ? 61 : 55,
				dark,
				730,
				-0.055,
				w - p * 2,
			) +
				(m
					? line("No site da Teles, você compara", p, 710, 42, dark) +
						line(
							"os serviços e pede um orçamento",
							p,
							763,
							42,
							dark,
							520,
							-0.028,
							714,
						) +
						line("pelo WhatsApp.", p, 816, 42, dark)
					: line(
							"No site da Teles, você compara os serviços e pede um",
							p,
							811,
							36,
							dark,
						) + line("orçamento pelo WhatsApp.", p, 856, 36, dark)),
		);
	return {
		w,
		h,
		body,
		style:
			".car{animation:drive 1.4s cubic-bezier(.2,.8,.2,1) backwards}.hub{animation:spin 1.4s cubic-bezier(.2,.8,.2,1) backwards}.spark{animation:flash 5s infinite}.gloss{animation:sweep 6.5s .45s infinite}@keyframes spin{from{transform:rotate(-104deg)}}@keyframes drive{from{transform:translateX(-155px);opacity:.1}}",
	};
}
