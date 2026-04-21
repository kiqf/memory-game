# Memory Game

Jogo da memoria desenvolvido com HTML, CSS e JavaScript puro. O objetivo e encontrar todos os pares de cartas iguais ate completar o tabuleiro.

## Link do projeto



## Funcionalidades

- Tabuleiro com cartas embaralhadas a cada nova partida.
- Animacao de virada ao selecionar uma carta.
- Verificacao automatica de pares iguais.
- Bloqueio de cartas ja encontradas.
- Mensagem de vitoria ao completar o jogo.
- Botao para reiniciar a partida.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## Estrutura do projeto

```text
.
├── index.html
└── src
    ├── scripts
    │   └── engine.js
    └── styles
        ├── main.css
        └── reset.css
```

## Como executar

Como o projeto nao possui dependencias externas nem processo de build, basta abrir o arquivo `index.html` diretamente no navegador.

Tambem e possivel executar com uma extensao de servidor local, como Live Server, caso esteja usando um editor de codigo.

## Como jogar

1. Clique em uma carta para revelar seu conteudo.
2. Clique em outra carta para tentar formar um par.
3. Se as duas cartas forem iguais, elas permanecem reveladas.
4. Se forem diferentes, elas voltam a ficar ocultas.
5. Encontre todos os pares para vencer.

## Arquivos principais

- `index.html`: estrutura principal da pagina.
- `src/styles/reset.css`: reset basico de estilos.
- `src/styles/main.css`: estilos visuais do jogo, tabuleiro, cartas e botoes.
- `src/scripts/engine.js`: logica de embaralhamento, criacao das cartas, verificacao de pares e mensagem final.