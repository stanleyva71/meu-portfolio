# Stanley Vale • Portfólio

[Visitar o portfólio](https://stanleyva71.github.io/meu-portfolio/) · [LinkedIn](https://www.linkedin.com/in/stanleyvale/) · [GitHub](https://github.com/stanleyva71)

![Página inicial do portfólio de Stanley Vale](docs/portfolio.jpg)

Sou estudante de Gestão da Tecnologia da Informação na Fatec Barueri e técnico em Informática pela FIEB. Reuni aqui seis projetos de desenvolvimento web, Java, IA e automação. Cada projeto apresenta o problema, as escolhas técnicas e, quando disponível, o código ou a aplicação.

[Versão para celular](docs/celular.jpg) · [Detalhes de um projeto](docs/projeto.jpg)

## Navegação

- Use **PT / EN** para mudar o idioma e o ícone de sol ou lua para mudar o tema. As duas preferências ficam salvas no navegador. O currículo em PDF está em português.
- Em **Projetos**, escolha uma categoria, abra um cartão e navegue com as setas. Os projetos com captura de tela permitem ampliar a imagem. Pressione Escape para sair do zoom ou fechar a janela.
- **Copiar link** gera um endereço direto, como [Controle de Estoque](https://stanleyva71.github.io/meu-portfolio/#projetos/estoque). A pessoa que abrir o link verá o projeto selecionado.
- A animação da capa pode ser pausada. Se o dispositivo estiver configurado para reduzir movimento, a arte fica estática.

O [portfólio de Matheus Abib](https://matheus-abib-portfolio.netlify.app/) inspirou a tipografia em destaque, o fundo quadriculado e as faixas da capa. A ilustração do pôr do sol foi criada em SVG para este projeto.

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
| [src/Hero.tsx](src/Hero.tsx) e [src/Sunset.tsx](src/Sunset.tsx) | Apresentação e arte animada |
| [src/Background.tsx](src/Background.tsx) | Sobre mim, formação, experiência, cursos e habilidades |
| [src/Projects.tsx](src/Projects.tsx) | Galeria, fluxos e compartilhamento |
| [src/translations.ts](src/translations.ts) | Textos dos projetos em inglês |
| [src/main.tsx](src/main.tsx) | Navegação, tema e idioma |
| [src/Contact.tsx](src/Contact.tsx) | Formulário e integração com EmailJS |
| [src/public/assets/CV-STANLEY.pdf](src/public/assets/CV-STANLEY.pdf) | Currículo |
| [src/style.css](src/style.css) e [src/projects.css](src/projects.css) | Temas, responsividade e estilos dos projetos |

O formulário usa a chave pública do EmailJS e os campos `name`, `email` e `message`. Para reutilizar o projeto, configure os identificadores do seu serviço e modelo em `src/Contact.tsx`. Mantenha chaves privadas fora do navegador.

## Testes

```sh
npx playwright install chromium
npm test
```

Os testes usam visualizações de computador e celular. Verificam a navegação, o currículo, a persistência do tema, o idioma, a animação, os filtros, o foco do teclado, o zoom, os links dos projetos e a recuperação após erro. As respostas do EmailJS são simuladas.

## GitHub Pages

A página usa a raiz da branch `main`. Após editar os arquivos em `src/`, rode `npm run pages` e inclua os arquivos gerados no mesmo commit. O script compila a aplicação e sincroniza `index.html`, `static/`, `assets/` e `sv.svg` na raiz. Edite os originais em `src/` para preservar suas alterações.

A prévia de compartilhamento usa [docs/portfolio.jpg](docs/portfolio.jpg). A fonte DM Sans é servida localmente sob a [SIL Open Font License](docs/DM-Sans-OFL.txt).
