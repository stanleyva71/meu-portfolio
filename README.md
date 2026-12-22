# Stanley Vale • Portfólio

[Visitar o portfólio](https://stanleyva71.github.io/meu-portfolio/) · [LinkedIn](https://www.linkedin.com/in/stanleyvale/) · [GitHub](https://github.com/stanleyva71)

![Página inicial do portfólio de Stanley Vale](docs/portfolio.jpg)

Sou estudante de Gestão da Tecnologia da Informação na Fatec Barueri e técnico em Informática pela FIEB. Reuni aqui seis projetos de desenvolvimento web, Java, IA e automação. Cada projeto apresenta o problema, as escolhas técnicas e, quando disponível, o código ou a aplicação.

[Prévia no celular](docs/celular.jpg) · [Grade de projetos](docs/projetos.jpg) · [Sobre mim](docs/sobre-mim.jpg) · [Habilidades](docs/habilidades.jpg) · [Certificados](docs/certificados.jpg) · [Detalhes de um projeto](docs/projeto.jpg)

## Experimente os projetos

A galeria abre em grade. Selecione **Mostrar simulações**, o primeiro dos dois botões ao lado do GitHub, para testar os projetos. A última visualização escolhida fica salva no navegador.

As três simulações usam dados fictícios no navegador. Você pode reiniciá-las pelo ícone de seta circular. Nenhum pedido ou mensagem é enviado durante as simulações.

- **Controle de Estoque** — aumente a quantidade de mouses de duas para três unidades e veja o alerta de reposição desaparecer. Use **Abrir app** para acessar o sistema completo.
- **PavPlas** — escolha as quantidades, revise o orçamento e volte para editar os itens.
- **Ofertas no WhatsApp** — clique em **Simular envio**, desative **Produto disponível** e repita o teste para ver como a automação bloqueia uma oferta sem estoque.

## Sobre mim e habilidades

Os cartões de perfil, experiência e formação reúnem minha trajetória e os links para o currículo e o LinkedIn. Abra **Cursos e idiomas** para conferir as instituições e acessar a seção de certificados.

Em **Habilidades**, filtre as tecnologias por área ou alterne entre a grade e a lista compacta. O link no fim de cada grupo abre um projeto relacionado. A descrição identifica as tecnologias usadas no exemplo. Ao fechar, você volta à seção com os filtros preservados.

## Certificados

A seção mostra os cursos já listados em **Sobre mim**. As imagens são modelos em PNG identificados como exemplos. Clique em um cartão para ampliar a imagem, use as setas para navegar e pressione Escape para fechar.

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
| [src/profile.ts](src/profile.ts) | Projetos, tecnologias, categorias e links |
| [src/Hero.tsx](src/Hero.tsx) | Apresentação, retrato e tecnologias |
| [src/main.tsx](src/main.tsx) | Navegação, tema e idioma |
| [src/Certificates.tsx](src/Certificates.tsx) | Cursos, imagens de exemplo e visualização ampliada |
| [src/Background.tsx](src/Background.tsx) | Perfil, formação, experiência e cursos |
| [src/Skills.tsx](src/Skills.tsx) e [src/background.css](src/background.css) | Grupos de habilidades, exemplos e estilos de ambas as seções |
| [src/ProjectDemo.tsx](src/ProjectDemo.tsx) e [src/demos.css](src/demos.css) | Simulações locais e estilos da galeria |
| [src/Projects.tsx](src/Projects.tsx) | Galeria, filtros e detalhes |
| [src/translations.ts](src/translations.ts) | Descrições dos projetos em inglês |
| [src/Contact.tsx](src/Contact.tsx) | Formulário e integração com EmailJS |
| [src/public/assets/CV-STANLEY.pdf](src/public/assets/CV-STANLEY.pdf) | Currículo |
| [src/style.css](src/style.css) e [src/projects.css](src/projects.css) | Temas, responsividade e estilos dos projetos |

O formulário usa a chave pública do EmailJS e os campos `name`, `email` e `message`. Para reutilizar o projeto, configure os identificadores do seu serviço e modelo em `src/Contact.tsx`. Mantenha chaves privadas fora do navegador.

## Testes

```sh
npx playwright install chromium
npm test
```

Os testes usam visualizações de computador e celular. Verificam a navegação, o currículo, o tema, o idioma, os certificados, o perfil, os filtros de habilidades, os modos da galeria, as simulações, o histórico do navegador, os filtros, o foco do teclado, o zoom, o compartilhamento, a preferência por movimento reduzido e a recuperação após erro. As respostas do EmailJS são simuladas.

## GitHub Pages

A página usa a raiz da branch `main`. Após editar os arquivos em `src/`, rode `npm run pages` e inclua os arquivos gerados no mesmo commit. O script compila a aplicação e sincroniza `index.html`, `static/`, `assets/`, `licenses/` e `sv.svg` na raiz. Edite os originais em `src/` para preservar suas alterações.

A prévia de compartilhamento usa [docs/portfolio.jpg](docs/portfolio.jpg).

## Créditos

- A galeria usa [SpotlightCard do React Bits](https://reactbits.dev/components/spotlight-card), de David Haz, com ajustes de estilo e suporte à preferência por movimento reduzido. [Licença do componente](src/public/licenses/React-Bits.md).
- As fontes [Space Grotesk](src/public/licenses/Space-Grotesk.txt) e [DM Sans](src/public/licenses/DM-Sans.txt) são carregadas localmente via Fontsource.
