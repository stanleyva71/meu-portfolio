import type { Simulation } from './ProjectDemo'
import estoque from './images/estoque.webp'
import motherboard from './images/motherboard.webp'
import password from './images/password.png'

export const github = 'https://github.com/stanleyva71'
export const linkedin = 'https://www.linkedin.com/in/stanleyvale/'
export const phone = '+5511978362511'
export const email = 'stanleyva71@gmail.com'
export const resume = import.meta.env.BASE_URL + 'assets/CV-STANLEY.pdf'

export const filters = ['Todos', 'Web', 'IA e automação', 'Java'] as const
export type Filter = (typeof filters)[number]

export interface Project {
  id: string
  name: string
  category: Exclude<Filter, 'Todos'>
  kind: string
  summary: string
  context: string
  solution: string
  stack: string[]
  image?: string
  repo?: string
  demo?: string
  simulation?: Simulation
}

export const projects: Project[] = [
  {
    id: 'estoque',
    simulation: 'estoque',
    name: 'Controle de Estoque',
    category: 'Web',
    kind: 'Aplicação full stack',
    summary: 'Um painel para acompanhar entradas, saídas e produtos com estoque baixo.',
    context:
      'Quais produtos precisam de reposição? Criei este sistema para responder a essa pergunta sem precisar conferir cada item do catálogo.',
    solution:
      'A API registra as movimentações e calcula os indicadores a partir do PostgreSQL. O painel exibe os alertas e o usuário também pode consultar o estoque em linguagem natural com o Gemini. As permissões variam conforme o perfil de acesso.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Gemini'],
    image: estoque,
    repo: 'controle-estoque-react',
    demo: 'https://controle-estoque-react-roan.vercel.app/',
  },
  {
    id: 'jarvis',
    name: 'JARVIS',
    category: 'IA e automação',
    kind: 'Assistente de voz',
    summary:
      'Minha adaptação de um assistente de voz com interface em português e comandos para o computador.',
    context:
      'Queria experimentar como um assistente de voz pode mostrar o que está fazendo enquanto conversa comigo. Parti do projeto MARK LVI, de FatihMakes.',
    solution:
      'Na minha versão, trabalho na tradução da interface, no painel em PyQt6 e na apresentação visual do assistente. O projeto integra comandos de voz, ações no computador e diferentes provedores de IA, como Gemini e Ollama.',
    stack: ['Python', 'PyQt6', 'Gemini', 'Ollama'],
    repo: 'JARVAN',
  },
  {
    id: 'motherboard',
    name: 'Motherboard',
    category: 'Web',
    kind: 'Front-end · Projeto em equipe',
    summary: 'Loja de informática com filtros por categoria e preço, favoritos e checkout simulado.',
    context:
      'No curso técnico, desenvolvemos em equipe uma loja de componentes de computador. O objetivo era construir a jornada de compra, da escolha de uma peça à simulação de pagamento.',
    solution:
      'Organizamos o catálogo por categorias e criamos as telas de cadastro, favoritos e carrinho. O checkout apresenta opções de Pix, cartão e boleto sem processar pagamentos reais.',
    stack: ['JavaScript', 'Bootstrap', 'HTML', 'CSS', 'Swiper'],
    image: motherboard,
    repo: 'motherboard-ecommerce',
  },
  {
    id: 'pavplas',
    simulation: 'pavplas',
    name: 'PavPlas',
    category: 'Web',
    kind: 'Projeto em equipe · TCC',
    summary: 'Catálogo industrial com busca, carrinho de orçamento e área administrativa.',
    context:
      'Em um catálogo estático, cada mudança de produto exige editar o site. No nosso TCC, buscamos facilitar a atualização do catálogo e organizar os pedidos de orçamento.',
    solution:
      'Trabalhei com a equipe no fluxo comercial. O cliente filtra os produtos, reúne os itens no carrinho e solicita um orçamento. Uma API separa a interface em React dos dados em PostgreSQL e a equipe administra o catálogo em uma área autenticada.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'ofertas',
    simulation: 'ofertas',
    name: 'Ofertas no WhatsApp',
    category: 'IA e automação',
    kind: 'Automação de vendas',
    summary: 'Fluxo que agenda ofertas e interrompe o envio quando o produto fica indisponível.',
    context:
      'Divulgar ofertas manualmente exige repetir o mesmo trabalho ao longo do dia. E, se o produto acabar, é preciso lembrar de suspender a divulgação.',
    solution:
      'O n8n consulta a disponibilidade antes de montar a mensagem com imagem, preço e descrição. A Evolution API faz o envio aos grupos configurados. O fluxo roda em contêineres Docker.',
    stack: ['n8n', 'Docker', 'PostgreSQL', 'Redis', 'Evolution API'],
    repo: 'projeto-n8n-automacao-vendas',
  },
  {
    id: 'password',
    name: 'Password Game',
    category: 'Java',
    kind: 'Aplicação desktop',
    summary: 'Jogo em Java no qual cada nova regra torna mais difícil criar uma senha válida.',
    context:
      'Usei um jogo de lógica para praticar programação orientada a objetos e manipulação de texto. O desafio é satisfazer a regra nova sem quebrar as anteriores.',
    solution:
      'A cada edição, o programa verifica as condições ativas. A interface em Swing destaca os requisitos atendidos e mostra o que ainda precisa mudar para avançar.',
    stack: ['Java', 'Swing', 'POO'],
    image: password,
    repo: 'password-game',
  },
]
