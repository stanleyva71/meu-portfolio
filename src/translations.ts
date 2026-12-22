import type { Project } from './profile'

type ProjectCopy = Pick<Project, 'name' | 'kind' | 'context' | 'solution' | 'summary'>

export const englishProjects: Record<string, ProjectCopy> = {
  estoque: {
    name: 'Inventory Manager',
    kind: 'Full-stack application',
    summary: 'A dashboard for tracking incoming stock, outgoing items and low inventory.',
    context:
      'What needs restocking? I built this system so a shop manager can answer that question without checking every product.',
    solution:
      'The API records stock movements and calculates metrics from PostgreSQL. The dashboard flags low stock, and users can ask questions in plain language through Gemini. Access depends on each user’s role.',
  },
  jarvis: {
    name: 'JARVIS',
    kind: 'Voice assistant',
    summary:
      'My adaptation of a desktop voice assistant with a Portuguese interface and computer controls.',
    context:
      'I wanted to see how an assistant could show what it was doing while speaking to me. I started from MARK LVI by FatihMakes.',
    solution:
      'My work focuses on the Portuguese translation, the PyQt6 dashboard and the visual representation of the assistant. The project connects voice commands to desktop actions and supports providers such as Gemini and Ollama.',
  },
  pavplas: {
    name: 'PavPlas',
    kind: 'Team capstone project',
    summary: 'An industrial catalog with search, a quotation cart and an admin area.',
    context:
      'A static catalog requires a website edit each time a product changes. Our team set out to simplify catalog maintenance and organize quote requests.',
    solution:
      'I worked on the customer journey with my team. Visitors filter products, collect items in a cart and request a quote. An API connects the React interface to PostgreSQL, and staff manage products in an authenticated area.',
  },
  motherboard: {
    name: 'Motherboard',
    kind: 'Front end · Team project',
    summary: 'A hardware store with price and category filters, favorites and simulated checkout.',
    context:
      'At technical school we built an online computer shop, following shoppers from their first product search through checkout.',
    solution:
      'We grouped items into categories and created registration, favorites and cart screens. The checkout simulates Pix, bank slips and card payments without moving any money.',
  },
  password: {
    name: 'Password Game',
    kind: 'Desktop application',
    summary: 'A Java game that adds new requirements as you try to create a valid password.',
    context:
      'I used this puzzle to practice object-oriented programming and string manipulation. Each new rule must be met without breaking any previous ones.',
    solution:
      'Every edit triggers a check against all active rules. The Swing interface highlights satisfied requirements and shows what the player still needs to change.',
  },
  ofertas: {
    name: 'WhatsApp Offers',
    kind: 'Sales automation',
    summary: 'Scheduled promotions that automatically stop when a product is unavailable.',
    context:
      'Manually posting offers means repeating the same work throughout the day. If a product sells out, someone needs to remember to stop promoting it.',
    solution:
      'The n8n workflow checks product availability before combining an image, price and description. The Evolution API delivers the message to configured groups. The services run in Docker containers.',
  },
}
