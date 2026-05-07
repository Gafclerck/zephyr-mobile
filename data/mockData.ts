// ─── Types ────────────────────────────────────────────────────────────────────
export type StageStatus = 'completed' | 'in-progress' | 'pending';

export type DocType = 'pdf' | 'image' | 'figma' | 'zip' | 'doc';

export interface Stage {
  id: string;
  name: string;
  status: StageStatus;
  description: string;
  completedAt?: string;
  startedAt?: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  startDate: string;
  estimatedEndDate: string;
  stages: Stage[];
  nextStep: string;
}

export interface Message {
  id: string;
  sender: 'client' | 'team';
  senderName: string;
  content: string;
  timestamp: string;
}

export interface Document {
  id: string;
  name: string;
  type: DocType;
  date: string;
  size: string;
}

export interface ClientProfile {
  name: string;
  company: string;
  email: string;
  phone: string;
  initials: string;
  projectManager: string;
  pmEmail: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const mockProject: Project = {
  id: '1',
  name: 'Refonte du Site Web',
  client: 'Acme Corp',
  startDate: '2026-04-01',
  estimatedEndDate: '2026-06-30',
  nextStep: 'Réviser les maquettes de design et envoyer vos retours avant vendredi',
  stages: [
    {
      id: '1',
      name: 'Analyse',
      status: 'completed',
      description: 'Collecte des besoins, analyse concurrentielle et définition du périmètre terminées.',
      completedAt: '2026-04-08',
    },
    {
      id: '2',
      name: 'Planification',
      status: 'completed',
      description: 'Feuille de route du projet, sélection de la stack technique et allocation des ressources finalisées.',
      completedAt: '2026-04-15',
    },
    {
      id: '3',
      name: 'Design',
      status: 'in-progress',
      description: 'Design UI/UX, wireframing et création de prototypes sous Figma. Maquettes haute fidélité en cours de révision.',
      startedAt: '2026-04-16',
    },
    {
      id: '4',
      name: 'Développement',
      status: 'pending',
      description: 'Développement frontend et backend basé sur les designs approuvés.',
    },
    {
      id: '5',
      name: 'Tests',
      status: 'pending',
      description: 'Tests QA, optimisation des performances, audit d\'accessibilité et corrections de bugs.',
    },
    {
      id: '6',
      name: 'Livraison',
      status: 'pending',
      description: 'Déploiement final en production, passation client et support post-lancement.',
    },
  ],
};

export const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'team',
    senderName: 'Sarah — Designer',
    content: `Bonjour ! Les premiers wireframes sont prêts pour votre révision. Je les ai ajoutés dans la section Documents.`,
    timestamp: '2026-05-06T09:00:00Z',
  },
  {
    id: '2',
    sender: 'client',
    senderName: 'Vous',
    content: `Super ! Je jetterai un œil cet après-midi. Hâte de voir les designs.`,
    timestamp: '2026-05-06T09:15:00Z',
  },
  {
    id: '3',
    sender: 'team',
    senderName: 'Alex — Chef de Projet',
    content: `Nous prévoyons d'avoir les maquettes haute fidélité prêtes pour vendredi. Le design est vraiment propre et respecte bien l'image de marque.`,
    timestamp: '2026-05-06T10:30:00Z',
  },
  {
    id: '4',
    sender: 'client',
    senderName: 'Vous',
    content: 'Parfait. Pouvons-nous prévoir un court appel pour les parcourir ensemble ?',
    timestamp: '2026-05-06T10:45:00Z',
  },
  {
    id: '5',
    sender: 'team',
    senderName: 'Alex — Chef de Projet',
    content: `Absolument ! Je vais envoyer une invitation pour vendredi à 14h. Est-ce que cela vous convient ?`,
    timestamp: '2026-05-06T11:00:00Z',
  },
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Brief du Projet.pdf',
    type: 'pdf',
    date: '2026-04-02',
    size: '1.2 Mo',
  },
  {
    id: '2',
    name: 'Wireframes v1.fig',
    type: 'figma',
    date: '2026-04-20',
    size: '4.8 Mo',
  },
  {
    id: '3',
    name: 'Charte Graphique.pdf',
    type: 'pdf',
    date: '2026-04-25',
    size: '3.1 Mo',
  },
  {
    id: '4',
    name: 'Maquette Accueil.png',
    type: 'image',
    date: '2026-05-02',
    size: '2.4 Mo',
  },
  {
    id: '5',
    name: 'Designs Mobiles.zip',
    type: 'zip',
    date: '2026-05-04',
    size: '8.7 Mo',
  },
  {
    id: '6',
    name: 'Specs Techniques.doc',
    type: 'doc',
    date: '2026-04-15',
    size: '0.8 Mo',
  },
];

export const mockClient: ClientProfile = {
  name: 'Martin Dupont',
  company: 'Acme Corp',
  email: 'martin.dupont@acme.com',
  phone: '+33 6 12 34 56 78',
  initials: 'MD',
  projectManager: 'Alex Leroy',
  pmEmail: 'alex@zephyr.agency',
};
