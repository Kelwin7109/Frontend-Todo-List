## paleta de cores


|Cor           | Codigo HEX | Titulo da cor

|              | #FFF9EF           |
|              | #FFE8BC            |
|              | #2D5667            |
|              | #81CFDB           |
|              | #BCDCFE           |
|              | #708FFF             |








Função	                          Nome da cor	                                    HEX
Fundo	                       Creme muito claro 	                             #FFF9EF
Cards	                       Creme / Bege claro 	                             #FFE8BC
Texto	                        Azul petróleo	                                 #2D5667
Elementos secundários	       Azul turquesa claro 	                             #81CFDB
Elementos secundários	          Azul bebê	                                     #BCDCFE
Destaques	                     Azul lavanda	                                 #708FFF






# Paleta de Cores

A identidade visual do projeto utiliza uma paleta de cores definida para garantir **consistência, hierarquia visual e reconhecimento da marca** em todas as telas da aplicação.

A paleta está organizada em:

- Cores principais da marca
- Cores secundárias
- Cores neutras
- Cores de estado
- Tokens semânticos
- Regras de utilização

---

## 1. Cores Principais

As cores principais representam a identidade visual da marca e devem ser utilizadas nos elementos mais importantes da interface.

| Cor                  | HEX       | Token            | Uso |
|---|---|---|---|
| Cor Principal        | #708FFF | `primary`        | Ações principais e elementos de destaque |
| Cor Principal Escura | #2D5667 | `primary-dark`   | Hover, foco e estados pressionados |
| Cor Secundária       | #81CFDB | `secondary`      | Ações secundárias e elementos de apoio |
| Cor Secundária Escura| #BCDCFE | `secondary-dark` | Hover e estados ativos |

---

## 2. Cores Neutras

As cores neutras são utilizadas para estruturar a interface e criar hierarquia entre fundos, cards, textos e bordas.

| Cor                  | HEX       | Token                | Uso |
|---|---|---|---|
| Background           | #FFF9EF | `background`         | Fundo principal da aplicação |
| Surface              | #FFE8BC | `surface`            | Cards, painéis e áreas de conteúdo |
| Surface Raised       | #BCDCFE | `surface-raised`     | Modais, dropdowns e elementos elevados |
| Texto Principal      | #2D5667 | `on-surface`         | Títulos e textos principais |
| Texto Secundário     | #81CFDB | `on-surface-muted`   | Descrições e informações secundárias |
| Outline              | #BCDCFE | `outline`            | Bordas e divisores |

---

## 3. Cores de Estado

As cores de estado comunicam situações específicas para o usuário.

| Estado     | HEX       | Token     | Uso |
|---|---|
| Sucesso    | #81CFDB | `success` | Operações realizadas com sucesso |
| Atenção    | #FFE8BC | `warning` | Alertas e situações que exigem atenção |
| Erro       | #2D5667 | `danger`  | Erros e ações destrutivas |
| Destaque   | #708FFF | `accent`  | Informações ou elementos de destaque |

---

## 4. Tokens de Design

Os componentes da interface devem utilizar **tokens semânticos** em vez de valores HEX diretamente.

Isso facilita a manutenção do projeto e permite alterar a identidade visual sem precisar modificar todos os componentes individualmente.

```css
:root {

  /* ================================
     CORES DE FUNDO E SUPERFÍCIE
     ================================ */

  --background: #FFF9EF;
  --surface: #FFE8BC;
  --surface-raised: #BCDCFE;


  /* ================================
     TEXTOS E CONTRASTES
     ================================ */

  --on-surface: #2D5667;
  --on-surface-muted: #81CFDB;
  --outline: #BCDCFE;


  /* ================================
     CORES DA MARCA
     ================================ */

  --primary: #708FFF;
  --primary-dark: #2D5667;

  --secondary: #81CFDB;
  --secondary-dark: #BCDCFE;


  /* ================================
     CORES DE DESTAQUE E ESTADOS
     ================================ */

  --accent: #708FFF;

  --success: #81CFDB;
  --warning: #FFE8BC;
  --danger: #2D5667;


  /* ================================
     CORES DE TEXTO
     ================================ */

  --text-heading: var(--on-surface);
  --text-body: var(--on-surface);
  --text-muted: var(--on-surface-muted);
  --text-inverse: var(--surface-raised);

  --text-link: var(--primary-dark);
  --text-link-hover: var(--primary);


  /* ================================
     SUPERFÍCIES
     ================================ */

  --surface-page: var(--background);
  --surface-card: var(--surface);
  --surface-sunken: var(--background);


  /* ================================
     BORDAS
     ================================ */

  --border-subtle: var(--outline);
  --border-default: var(--outline);


  /* ================================
     ACENTOS
     ================================ */

  --accent-primary: var(--primary);
  --accent-primary-hover: var(--primary-dark);

  --accent-secondary: var(--secondary);
  --accent-secondary-hover: var(--secondary-dark);


  /* ================================
     ACESSIBILIDADE
     ================================ */

  --focus-ring: var(--primary);
}
```
# tipografia 

## Fontes ultilizada


-Lora
-inter

###

 --radius-clay-sm: sao bordas

 --shadow-clay-sm:



