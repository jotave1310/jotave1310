# Estúdio JA

O perfil reúne seis cartazes e dois links sociais em SVG. Cada link envolve uma peça completa. Para preservar a leitura em leitores de tela, atualize o texto alternativo em `edition.mjs` sempre que alterar a arte.

## Gerar

Na pasta `studio`, com Node.js 24, execute `npm ci` e `npm run build`. O gerador grava o README principal e os SVGs em `edicao/`. O perfil funciona sem scripts, chamadas a geradores externos ou instalação de fontes pelo visitante.

## Compor

- `type.mjs` contém os contornos das capitais de título, o ajuste de pares e a composição dos textos em Archivo. A licença da família está em `archivo-license.txt`.
- `print.mjs` define a paleta, a assinatura JA, primitivas de desenho e a animação de cada letra. Preserve o til apenas na grafia de João. Nunca o use como símbolo ou assinatura.
- `cover.mjs` constrói o volume da capa por projeção de lâminas. `coupe.mjs`, `herbarium.mjs` e `optic.mjs` desenham, respectivamente, Teles Estética Automotiva, AgroVision e Expotin Vision. Preserve a ordem e os endereços do portfólio.
- `studio.mjs` desenha a oficina, o convite para conversar e os links sociais.
- `edition.mjs` combina as peças com seus destinos. A variante `-m` usa composição vertical até 960 px. A variante `-fixo` dispensa animações. Cada SVG inclui todos os próprios contornos.

## Revisar antes do envio

Confira as quatro combinações de largura e preferência de movimento em imagens incorporadas. Confirme os links do README renderizado, a leitura em 320 px e a seleção das variantes na página do perfil. Atualize o código e a saída na mesma revisão.
