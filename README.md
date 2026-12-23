# Stanley Vale • Portfólio

[Visitar o portfólio](https://stanleyva71.github.io/meu-portfolio/) · [LinkedIn](https://www.linkedin.com/in/stanleyvale/) · [GitHub](https://github.com/stanleyva71)

![Página inicial do portfólio de Stanley Vale](docs/portfolio.jpg)

Sou estudante de Gestão da Tecnologia da Informação na Fatec Barueri e técnico em Informática pela FIEB. Reuni aqui seis projetos de desenvolvimento web, Java, IA e automação. Cada projeto apresenta o problema, as escolhas técnicas e, quando disponível, o código ou a aplicação.

[Modo código](docs/modo-codigo.jpg) · [Prévia no celular](docs/celular.jpg) · [Projetos no celular](docs/projetos-celular.jpg) · [Grade de projetos](docs/projetos.jpg) · [Certificados](docs/certificados.jpg) · [Carrossel no celular](docs/carrossel.jpg) · [Rodapé](docs/rodape.jpg) · [Detalhes de um projeto](docs/projeto.jpg)

## Modo desenvolvedor

Digite `D`, `E`, `V` em sequência fora dos campos de texto ou toque no ícone de terminal no rodapé. Use `status`, `stack`, `projects`, `github` ou `help` para explorar o portfólio. O terminal reconhece apenas os comandos da lista e funciona localmente. Para voltar ao site, use `exit`, Esc ou o botão no topo.

[Prévia do terminal](docs/dev.jpg) · [Painel de atividade](docs/github.jpg)

## GitHub

O painel abaixo de Habilidades consulta a API REST pública do GitHub quando se aproxima da tela. Refaz a consulta a cada cinco minutos enquanto estiver visível e oferece atualização manual. As consultas usam o navegador do visitante, sem tokens. O painel reaproveita o histórico dos repositórios sem novos envios.

- O mapa de 52 semanas conta commits de `stanleyva71` nas branches padrão dos próprios repositórios públicos, por data de autoria em UTC. O calendário do perfil também considera outras atividades. Use as setas, o mouse ou o toque para consultar um dia.
- A barra agrupa os repositórios por linguagem principal informada pelo GitHub. Projetos sem linguagem identificada entram somente no total de repositórios.
- A lista de commits aponta para as alterações e a de projetos segue a data do último envio. Se a API estiver indisponível, o painel identifica a cópia salva com sua data. Sem cache, exibe o levantamento público de 22/12/2026, ordenado pelo último commit encontrado em cada repositório.

## Efeitos visuais

- O nome Stanley Vale aparece letra por letra ao abrir a página. A animação preserva o espaço do título e respeita a preferência por movimento reduzido.

- Os títulos revelam o texto na entrada da seção. Os botões principais acompanham o mouse e a capa do projeto se expande ao abrir os detalhes. A preferência por movimento reduzido desativa esses efeitos.


- Clique, toque ou pressione Enter em **Ver código** para revelar o retrato em caracteres. **Ver retrato** restaura a ilustração.
- A diagonal da capa traz uma chuva de caracteres em duas camadas com rastros em `#f4b577`. A chuva é contínua nas duas versões do retrato. A animação pausa fora da tela, em abas ocultas ou com a preferência de movimento reduzido. Implementação própria em React e Canvas, inspirada no [Terminal Rain do React Bits](https://pro.reactbits.dev/docs/components/terminal-rain).
- O navegador calcula o desenho em caracteres uma vez, usando o brilho da imagem local. A imagem permanece no dispositivo.
- A mudança entre temas começa no botão e se espalha pela página quando o navegador oferece suporte à View Transition API. Os cartões da galeria reagem ao cursor e as capas do JARVIS, da PavPlas e do fluxo de ofertas têm animações próprias.
- Em **Sobre mim**, a linha do tempo se acende ao entrar na tela. Mova o mouse sobre a trajetória para iluminar cada etapa.
- Em **Habilidades**, toque em um ícone ou passe o mouse sobre ele. Um pulso de luz liga a categoria à tecnologia escolhida e acompanha as quebras de linha no celular.
- Com a preferência do sistema por movimento reduzido, o retrato continua alternando por comando, e a troca de tema é imediata.

## Experimente os projetos

A galeria abre em grade. Selecione **Mostrar simulações**, o primeiro dos dois botões ao lado do GitHub, para testar os projetos. A última visualização escolhida fica salva no navegador.

As três simulações usam dados fictícios no navegador. Você pode reiniciá-las pelo ícone de seta circular. Nenhum pedido ou mensagem é enviado durante as simulações.

- **Controle de Estoque** — aumente a quantidade de mouses de duas para três unidades e veja o alerta de reposição desaparecer. Use **Abrir app** para acessar o sistema completo.
- **PavPlas** — escolha as quantidades, revise o orçamento e volte para editar os itens.
- **Ofertas no WhatsApp** — clique em **Simular envio**, desative **Produto disponível** e repita o teste para ver como a automação bloqueia uma oferta sem estoque.

## Certificados

A seção mostra os cursos já listados em **Sobre mim**. As imagens são modelos em PNG identificados como exemplos. Clique em um cartão para ampliar a imagem, use as setas para navegar e pressione Escape para fechar.

O carrossel mostra até três cartões no computador, dois no tablet e um no celular. Quando há mais certificados do que espaço, aparecem setas e um contador. Use o toque, as setas do teclado ou Home e End.

Para adicionar um certificado, salve a imagem em [src/images](src/images), importe o arquivo no início de [src/Certificates.tsx](src/Certificates.tsx) e inclua um item em `courses` com a instituição, os títulos em português e inglês, a imagem e o campo `example`. A lista de cursos em Sobre mim usa os mesmos dados.

Para incluir o documento real, substitua o PNG correspondente em [src/images](src/images) e altere `example` para `false` somente naquele curso em [src/Certificates.tsx](src/Certificates.tsx). Confira os dados pessoais visíveis antes de publicar.

## Navegação

- Use **PT / EN** para alternar o idioma. O site salva o tema e o idioma no navegador. O currículo continua em português.
- Em **Projetos**, filtre os cartões por área e abra um projeto para conhecer o desafio, a solução, o fluxo e as tecnologias. As setas do teclado alternam os projetos. Voltar e Avançar no navegador preservam a categoria selecionada. Escape fecha o zoom ou a janela.
- Use **Copiar link** para compartilhar um projeto específico. O endereço termina em `#projetos/` seguido do identificador do projeto.
- A capa preserva a marca Stanley.dev, o retrato ilustrado e a diagonal em tons de cobre e dourado. A apresentação dos projetos tem como referência o [portfólio de Matheus Abib](https://matheus-abib-portfolio.netlify.app/).

## Como executar

Use Node.js 22.12+ ou 24 LTS e npm. Na raiz do repositório, execute

```sh
npm ci
npm run dev
```

O endereço local aparece no terminal. Para verificar a tipagem e compilar a versão de produção, use `npm run build`. Para conferir o resultado em `dist/`, use `npm run preview`.

## Como editar

| Arquivo | Conteúdo |
| --- | --- |
| [src/DeveloperMode.tsx](src/DeveloperMode.tsx) | Terminal, comandos e atalho |
| [src/GitHubActivity.tsx](src/GitHubActivity.tsx) e [src/activity.ts](src/activity.ts) | Mapa, consultas públicas e cache |
| [src/Decode.tsx](src/Decode.tsx) | Animação dos títulos |
| [src/profile.ts](src/profile.ts) | Projetos, tecnologias, categorias e links |
| [src/CodePortrait.tsx](src/CodePortrait.tsx) | Retrato em caracteres e órbitas |
| [src/effects.ts](src/effects.ts) e [src/motion.css](src/motion.css) | Interações, transição de tema e movimento |
| [src/Hero.tsx](src/Hero.tsx) | Apresentação, retrato e tecnologias |
| [src/main.tsx](src/main.tsx) | Navegação, tema e idioma |
| [src/Certificates.tsx](src/Certificates.tsx) | Cursos, imagens de exemplo e visualização ampliada |
| [src/Background.tsx](src/Background.tsx) | Formação, experiência, cursos e habilidades |
| [src/ProjectDemo.tsx](src/ProjectDemo.tsx) e [src/demos.css](src/demos.css) | Simulações locais e estilos da galeria |
| [src/Projects.tsx](src/Projects.tsx) | Galeria, filtros e detalhes |
| [src/translations.ts](src/translations.ts) | Descrições dos projetos em inglês |
| [src/Footer.tsx](src/Footer.tsx) | Rodapé, redes, currículo e acesso ao terminal |
| [src/Contact.tsx](src/Contact.tsx) | Formulário e integração com EmailJS |
| [src/public/assets/CV-STANLEY.pdf](src/public/assets/CV-STANLEY.pdf) | Currículo |
| [src/style.css](src/style.css) e [src/projects.css](src/projects.css) | Temas, responsividade e estilos dos projetos |

O formulário usa a chave pública do EmailJS e os campos `name`, `email` e `message`. Para reutilizar o projeto, configure os identificadores do seu serviço e modelo em `src/Contact.tsx`. Mantenha chaves privadas fora do navegador.

## Testes

```sh
npx playwright install chromium
npm test
```

Os testes usam visualizações de computador e celular. Verificam a navegação, o currículo, o modo código, a chuva contínua, a transição de tema, o idioma, os certificados, os modos da galeria, as simulações, o histórico do navegador, os filtros, o foco do teclado, o zoom, o compartilhamento, a preferência por movimento reduzido e a recuperação após erro. As respostas do EmailJS são simuladas.

## GitHub Pages

A página usa a raiz da branch `main`. Após editar os arquivos em `src/`, rode `npm run pages` e inclua os arquivos gerados no mesmo commit. O script compila a aplicação e sincroniza `index.html`, `static/`, `assets/`, `licenses/` e `sv.svg` na raiz. Edite os originais em `src/` para preservar suas alterações.

A prévia de compartilhamento usa [docs/portfolio.jpg](docs/portfolio.jpg).

## Créditos

- A galeria usa [SpotlightCard do React Bits](https://reactbits.dev/components/spotlight-card), de David Haz, com ajustes de estilo e suporte à preferência por movimento reduzido. [Licença do componente](src/public/licenses/React-Bits.md).
- As fontes [Space Grotesk](src/public/licenses/Space-Grotesk.txt) e [DM Sans](src/public/licenses/DM-Sans.txt) são carregadas localmente via Fontsource.
