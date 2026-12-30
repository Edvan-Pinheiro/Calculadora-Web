# Calculadora Web

<p align="center">
  <img src="./docs/assets/banner_hero_1600x900.png" alt="Calculadora Web - Parser Matematico Seguro e Memoria Completa" width="100%" />
</p>

<p align="left">
  <img src="https://img.shields.io/badge/HTML5-CSS3%20%2B%20JS%20Puro-00D712?style=flat-square" alt="HTML5 CSS3 e JS Puro" />
  <img src="https://img.shields.io/badge/Parser-Shunting--Yard%20(Zero%20eval)-333333?style=flat-square" alt="Parser Shunting-Yard sem eval" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <a href="https://edvan.org/projetos/calculadora/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Projeto-edvan.org-0088FF?style=flat-square" alt="Pagina no edvan.org" /></a>
</p>

Calculadora web autoral em tema escuro (`#222222` / `#333333` / `#444444`) desenvolvida em HTML5, CSS3 e JavaScript puro, equipada com avaliador matematico seguro **Shunting-Yard** (zero `eval()` e zero `Function()`), funcoes completas de memoria, atalhos rapidos de potencia de dez, suporte a teclado fisico e gaveta de historico clicavel.

---

## O que o projeto entrega

- **Avaliador aritmetico seguro (zero `eval`):** tokenizador e algoritmo Shunting-Yard proprios com precedencia matematica real (`×`, `÷` e `%` antes de `+` e `-`), limpeza de ruido IEEE-754 (`0,1 + 0,2 = 0,3`) e tratamento explicito de erros para divisao por zero ou raiz negativa.
- **Formato brasileiro e teclado completo:** suporte nativo a virgula decimal com bloqueio de duplicacoes, grade numerica alinhada 4x6, contraste WCAG AAA (`#052E0A` sobre `#00D712`) e atalhos completos de teclado fisico (`0-9`, `,`, `.`, `+`, `-`, `*`, `/`, `%`, `Enter`, `Backspace`, `Escape`/`Delete`).
- **Operacoes cientificas e porcentagem contextual:** calculo imediato para inverso (`1/x`), quadrado (`x²`), raiz quadrada (`√x`) e inversao de sinal (`±`), alem de porcentagem em soma/subtracao e multiplicacao/divisao.
- **Memoria completa e historico clicavel:** fileira dedicada com `MC`, `MR`, `M+`, `M-`, `MS` e `M^`, exibindo o indicador `M:` no visor e abrindo a gaveta de historico recente com restauracao em um clique.
- **Atalhos comerciais `10`, `100` e `1000`:** fileira dedicada na base para acelerar multiplicacoes frequentes e preenchimento em orcamentos.

---

## Capturas Reais da Aplicacao

| Tela inicial (Desktop) | Precedencia e memoria em uso | Gaveta de historico (M^) | Versao mobile 390x844 |
| :---: | :---: | :---: | :---: |
| ![Tela inicial desktop](./docs/prints/01_tela_inicial.png) | ![Calculo em uso](./docs/prints/02_calculo_em_uso.png) | ![Historico recente aberto](./docs/prints/03_recursos.png) | ![Mobile responsivo](./docs/prints/04_mobile.png) |

---

## Tecnologias e Estrutura

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5 semantico** | Visor acessivel (`aria-live`), fileira de memoria, grade 4x6 e gaveta de historico |
| **CSS3** | Layout responsivo dark com alto contraste e ajuste automatico para mobile |
| **JavaScript puro** | Parser Shunting-Yard seguro, estado de memoria, eventos de teclado e historico |

```text
Calculadora-Web/
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_calculo_em_uso.png
│       ├── 03_recursos.png
│       └── 04_mobile.png
├── index.html
├── LICENSE
├── README.md
├── script.js
└── styles.css
```

---

## Como Executar Localmente

1. Clone o repositorio:

```bash
git clone https://github.com/Edvan-Pinheiro/Calculadora-Web.git
cd Calculadora-Web
```

2. Abra `index.html` no navegador ou sirva a pasta localmente:

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Demonstracao e Portfolio

- **Pagina do Projeto:** [https://edvan.org/projetos/calculadora/](https://edvan.org/projetos/calculadora/)
- **Versao Original no Acervo:** [https://edvan.org/projetos/projeto/Calculadora/](https://edvan.org/projetos/projeto/Calculadora/)
- **Portfolio Oficial:** [https://edvan.org](https://edvan.org)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [contato@edvan.org](mailto:contato@edvan.org)
