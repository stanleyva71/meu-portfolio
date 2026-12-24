import type { Project } from './profile'

type ProjectCopy = Pick<Project, 'name' | 'kind' | 'context' | 'solution' | 'summary'>

export const englishProjects: Record<string, ProjectCopy> = {
  estoque: {
    name: 'Inventory Manager',
    kind: 'Full-stack application',
    summary: 'See what came in, what went out and which items are running low.',
    context:
      'I wanted to open the dashboard and know what to reorder without going through the entire catalog.',
    solution:
      'I built a dashboard that flags items running low. The API logs each change in PostgreSQL and calculates the balance. You can also ask Gemini how many units are left. What you can see depends on your role.',
  },
  jarvis: {
    name: 'JARVIS',
    kind: 'Voice assistant',
    summary:
      'A voice assistant that shows me what it’s doing as we talk.',
    context:
      'When I give a voice command, I want to know if the assistant heard me and what it’s doing next. I started adapting MARK LVI by FatihMakes to see that on my desktop.',
    solution:
      'I translated the interface into Portuguese and worked on the PyQt6 dashboard. I can follow the actions JARVIS takes as we talk and try the same command with Gemini or Ollama.',
  },
  pavplas: {
    name: 'PavPlas',
    kind: 'Team capstone project',
    summary: 'Pick items from the PavPlas catalog and request a single quote for the whole list.',
    context:
      'Updating a product meant editing the website itself. For our final project, my classmates and I wanted the PavPlas team to be able to manage the catalog and track quote requests themselves.',
    solution:
      'I helped build the customer side. Shoppers filter products, choose quantities and review the list before sending it. Staff receive the request in the admin area. An API connects our React screens to PostgreSQL.',
  },
  motherboard: {
    name: 'Motherboard',
    kind: 'Front end · Team project',
    summary: 'A computer store where you can pick parts and try the checkout.',
    context:
      'My classmates and I built this store at FIEB. Imagine looking for a graphics card on a tight budget. How do you narrow down the options?',
    solution:
      'I helped build the category and price filters, the cart and the payment screens. You can save a part for later and simulate a payment by Pix, card or bank slip.',
  },
  password: {
    name: 'Password Game',
    kind: 'Desktop application',
    summary: 'Every time you get the password right, the game adds another rule.',
    context:
      'I wanted to practice object-oriented programming in Java by making a game. The fun part is that one letter can solve the newest rule and undo an earlier one.',
    solution:
      'I made the game check every active rule on each keystroke. The Swing interface shows which ones still hold and what you need to change.',
  },
  ofertas: {
    name: 'WhatsApp Offers',
    kind: 'Sales automation',
    summary: 'If an item sells out, the scheduled offer stays out of the group chat.',
    context:
      'The last item can sell between scheduling an offer and sending it. I wanted to spare shoppers the frustration of finding that out at checkout.',
    solution:
      'I built an n8n workflow that checks stock just before sending. If the item is available, it puts together the photo, price and description and sends the offer through Evolution API. Otherwise it stops there. I run the services in Docker.',
  },
}
