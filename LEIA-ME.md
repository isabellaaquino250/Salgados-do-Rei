# Salgados do Rei — site

Abra o `index.html` no navegador (mantenha as pastas juntas).

## Estrutura

```
salgados-do-rei/
├── index.html                 estrutura da página (somente HTML)
├── assets/img/                imagens (logo, hero, produtos, equipe)
├── css/                       estilos — carregados nesta ordem
│   ├── 01-base.css            reset, variáveis básicas, layout geral
│   ├── 02-paleta.css          cores da marca
│   ├── 03-escala-tipografia.css  tamanhos de texto
│   ├── 04-parceiros.css       seção Parceiros
│   ├── 05-refinamento.css     ajustes gerais das seções
│   ├── 06-identidade.css      identidade visual e responsivo
│   ├── 07-cabecalho-base.css  cabeçalho (base) e menu
│   ├── 08-acabamento.css      fundo escuro, cabeçalho em cápsula, cards, rodapé
│   ├── 09-marca-tipografia.css   nome da empresa e avaliações (Inter Bold)
│   ├── 10-cardapio-servicos.css  Cardápio + blocos de serviços
│   ├── 11-hero-animacoes.css  título animado e efeitos do Hero
│   ├── 12-sobre-nos.css       foto da equipe
│   └── 13-efeitos-rolagem.css cabeçalho que some/volta, parallax, fade-in
└── js/
    ├── menu.js                menu em tela cheia (celular)
    ├── cardapio.js            filtro Salgados/Doces e botão "Peça aqui!"
    ├── cabecalho.js           cabeçalho ao rolar, progresso e item ativo do menu
    ├── hero.js                parallax da foto do Hero
    └── revelar.js             fade-in só nos cards e no texto do Sobre nós
```

A ordem dos arquivos CSS importa: os mais novos ajustam os anteriores.
Fontes (Inter e Playfair Display) vêm do Google Fonts, no `<head>` do `index.html`.

## Onde mexer

- Nome da empresa / avaliações: `css/09-marca-tipografia.css`
- Foto do Sobre nós: troque `assets/img/Equipe.jpg` (mesmo nome)
- Quais elementos fazem fade-in: lista de seletores em `js/revelar.js`
- Número do WhatsApp: procure `5511934869898` no `index.html`

CSS: todos os estilos estão reunidos em um único arquivo: css/style.css.
