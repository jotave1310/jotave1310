import { fileURLToPath } from "node:url";
import fs from "node:fs";
import { sheet } from "./print.mjs";
import { cover } from "./cover.mjs";
import { teles } from "./coupe.mjs";
import { agro } from "./herbarium.mjs";
import { expotin } from "./optic.mjs";
import { bench, contact, social } from "./studio.mjs";
process.chdir(fileURLToPath(new URL("..", import.meta.url)));
fs.mkdirSync("edicao", { recursive: true });
const site = "https://joaoalvesdev.site/";
const works = [
	[
		"01-abertura",
		cover,
		site,
		"João Alves — Creative Developer. Sou desenvolvedor web em Cruzeiro, SP. Crio sites e sistemas para empresas de todo o Brasil. Visitar meu portfólio.",
	],
	[
		"02-teles",
		teles,
		"https://telesesteticaautomotiva.com.br",
		"Teles Estética Automotiva. Site para comparar serviços e pedir um orçamento pelo WhatsApp. Abrir site.",
	],
	[
		"03-agro",
		agro,
		"https://agrovision-h2eh.onrender.com/",
		"AgroVision. Aplicação em Python e PWA que usa uma foto da planta e visão computacional para ajudar a detectar pragas no campo. Abrir projeto.",
	],
	[
		"04-expotin",
		expotin,
		"https://dashanalytics.netlify.app/",
		"Expotin Vision. No painel, reuni câmeras e dados de vários ambientes para acompanhar tudo de uma vez. Abrir demonstração.",
	],
	[
		"05-oficina",
		bench,
		site + "#process",
		"Ferramentas. Interfaces com HTML, CSS, JavaScript, TypeScript e React. Servidores e dados com PHP, Python e MySQL. Trabalho com Git, GitHub e Linux. Conhecer meu processo.",
	],
	[
		"06-contato",
		contact,
		"https://wa.me/5512991887960?text=Ol%C3%A1%2C%20Jo%C3%A3o!%20Vim%20pelo%20seu%20GitHub%20e%20quero%20conversar%20sobre%20um%20projeto.",
		"Vamos conversar? Falar com João Alves pelo WhatsApp.",
	],
	[
		"07-linkedin",
		social("LinkedIn"),
		"https://www.linkedin.com/in/jo%C3%A3o-alves-57b808366",
		"LinkedIn de João Alves",
	],
	[
		"08-instagram",
		social("Instagram"),
		"https://www.instagram.com/alveesjao/",
		"Instagram de João Alves, @alveesjao",
	],
];
function visit([name, render, href, alt], i) {
	for (const m of [true, false]) {
		const { w, h, body, style } = render(m);
		for (const move of [false, true]) {
			const key = name + (m ? "-m" : "") + (move ? "" : "-fixo");
			fs.writeFileSync(
				"edicao/" + key + ".svg",
				sheet(w, h, body, alt, style, move),
			);
		}
	}
	const src = "./edicao/" + name;
	return (
		'<a href="' +
		href +
		'"><picture><source media="(max-width: 960px) and (prefers-reduced-motion: reduce)" srcset="' +
		src +
		'-m-fixo.svg"><source media="(max-width: 960px)" srcset="' +
		src +
		'-m.svg"><source media="(prefers-reduced-motion: reduce)" srcset="' +
		src +
		'-fixo.svg"><img src="' +
		src +
		'.svg" width="' +
		(i >= 6 ? 50 : 100) +
		'%" alt="' +
		alt +
		'"></picture></a>'
	);
}
const parts = works.map(visit);
fs.writeFileSync(
	"README.md",
	[...parts.slice(0, 6), parts.slice(6).join("")].join("\n\n") + "\n",
);
