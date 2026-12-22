# Stanley Vale • Portfólio

[Visitar o portfólio](https://stanleyva71.github.io/meu-portfolio/) · [LinkedIn](https://www.linkedin.com/in/stanleyvale/) · [GitHub](https://github.com/stanleyva71)

![Página inicial do portfólio de Stanley Vale](docs/portfolio.jpg)

Sou estudante de Gestão da Tecnologia da Informação na Fatec Barueri e técnico em Informática pela FIEB. Reuni aqui seis projetos de desenvolvimento web, Java, IA e automação. Cada projeto apresenta o problema, as escolhas técnicas e, quando disponível, o código ou a aplicação.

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
| [src/main.tsx](src/main.tsx) | Navegação, formação, experiência e habilidades |
| [src/Contact.tsx](src/Contact.tsx) | Formulário e integração com EmailJS |
| [src/public/assets/CV-STANLEY.pdf](src/public/assets/CV-STANLEY.pdf) | Currículo |
| [src/style.css](src/style.css) e [src/projects.css](src/projects.css) | Temas, responsividade e estilos dos projetos |

O formulário usa a chave pública do EmailJS e os campos `name`, `email` e `message`. Para reutilizar o projeto, configure os identificadores do seu serviço e modelo em `src/Contact.tsx`. Mantenha chaves privadas fora do navegador.

## Testes

```sh
npx playwright install chromium
npm test
```

Os testes usam visualizações de computador e celular. Verificam a navegação, o currículo, a persistência do tema, os filtros, o foco do teclado e a recuperação após erro. As respostas do EmailJS são simuladas.

## GitHub Pages

A página usa a raiz da branch `main`. Após editar os arquivos em `src/`, rode `npm run pages` e inclua os arquivos gerados no mesmo commit. O script compila a aplicação e sincroniza `index.html`, `static/`, `assets/` e `sv.svg` na raiz. Edite os originais em `src/` para preservar suas alterações.

A prévia de compartilhamento usa [docs/portfolio.jpg](docs/portfolio.jpg). A fonte DM Sans é servida localmente sob a [SIL Open Font License](docs/DM-Sans-OFL.txt).
