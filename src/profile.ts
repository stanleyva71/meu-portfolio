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
    summary: 'Veja o que entrou, o que saiu e quais produtos estão perto de acabar.',
    context:
      'Ao abrir o painel, eu queria saber quais produtos precisava repor sem ter que conferir o catálogo inteiro.',
    solution:
      'Criei um painel que destaca os produtos com poucas unidades. A API registra cada entrada e saída no PostgreSQL e calcula o saldo. Também dá para perguntar ao Gemini quanto ainda tem de um produto. Cada pessoa vê o que seu perfil permite.',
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
      'Um assistente que ouve meus comandos e mostra na tela o que está fazendo.',
    context:
      'Quando peço algo por voz, quero saber se o assistente me ouviu e qual tarefa está executando. Comecei a adaptar o MARK LVI, de FatihMakes, para acompanhar isso no meu computador.',
    solution:
      'Traduzi a interface para o português e trabalhei no painel em PyQt6. Nele, acompanho as ações do JARVIS enquanto conversamos. Posso testar o mesmo comando com Gemini ou Ollama.',
    stack: ['Python', 'PyQt6', 'Gemini', 'Ollama'],
    repo: 'JARVAN',
  },
  {
    id: 'motherboard',
    name: 'Motherboard',
    category: 'Web',
    kind: 'Front-end · Projeto em equipe',
    summary: 'Uma loja de informática onde você pode escolher peças e simular uma compra.',
    context:
      'Na FIEB, eu e meus colegas montamos uma loja virtual. Pense em alguém que procura uma placa de vídeo e só pode gastar até certo valor. Como ajudar essa pessoa a encontrar uma opção?',
    solution:
      'Ajudei a criar os filtros de categoria e preço, o carrinho e as telas de pagamento. Dá para salvar uma peça nos favoritos e simular a compra com Pix, cartão ou boleto.',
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
    summary: 'Escolha produtos do catálogo da PavPlas e peça um orçamento para todos de uma vez.',
    context:
      'Para mudar um produto, era preciso editar o próprio site. No TCC, nosso grupo quis dar à equipe da PavPlas uma forma de cuidar do catálogo e acompanhar os pedidos de orçamento.',
    solution:
      'Ajudei a criar as telas que o cliente usa para pedir um orçamento. Ele filtra os produtos, escolhe as quantidades e revisa o pedido antes de enviar. A equipe recebe a solicitação na área administrativa. Uma API liga as telas em React ao PostgreSQL.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
  },
  {
    id: 'ofertas',
    simulation: 'ofertas',
    name: 'Ofertas no WhatsApp',
    category: 'IA e automação',
    kind: 'Automação de vendas',
    summary: 'A oferta só vai para o grupo se ainda houver estoque na hora do envio.',
    context:
      'Entre agendar uma oferta e mandar a mensagem, a última unidade pode ser vendida. Eu queria evitar que alguém recebesse um anúncio e só descobrisse na hora da compra que o produto acabou.',
    solution:
      'Montei um fluxo no n8n que consulta o estoque na hora do envio. Se ainda houver unidades, ele reúne foto, preço e descrição e envia a oferta aos grupos pela Evolution API. Se o estoque zerou, o fluxo para ali. Uso Docker para rodar os serviços.',
    stack: ['n8n', 'Docker', 'PostgreSQL', 'Redis', 'Evolution API'],
    repo: 'projeto-n8n-automacao-vendas',
  },
  {
    id: 'password',
    name: 'Password Game',
    category: 'Java',
    kind: 'Aplicação desktop',
    summary: 'Cada vez que você acerta a senha, aparece mais uma regra.',
    context:
      'Queria praticar Java e orientação a objetos com um jogo. A graça é que uma letra pode resolver a regra mais recente e, ao mesmo tempo, estragar uma que você já tinha cumprido.',
    solution:
      'Programei o jogo para conferir todas as regras a cada tecla. Na tela que fiz com Swing, você vê na hora quais regras a senha já cumpre e o que precisa ajustar.',
    stack: ['Java', 'Swing', 'POO'],
    image: password,
    repo: 'password-game',
  },
]
