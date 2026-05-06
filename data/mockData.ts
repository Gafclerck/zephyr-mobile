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
  name: 'Website Redesign',
  client: 'Acme Corp',
  startDate: '2026-04-01',
  estimatedEndDate: '2026-06-30',
  nextStep: 'Review design mockups and provide your feedback before Friday',
  stages: [
    {
      id: '1',
      name: 'Analysis',
      status: 'completed',
      description: 'Requirements gathering, competitive analysis, and project scoping completed.',
      completedAt: '2026-04-08',
    },
    {
      id: '2',
      name: 'Planning',
      status: 'completed',
      description: 'Project roadmap, technical stack selection, and resource allocation finalised.',
      completedAt: '2026-04-15',
    },
    {
      id: '3',
      name: 'Design',
      status: 'in-progress',
      description: 'UI/UX design, wireframing, and prototype creation in Figma. High-fidelity mockups in review.',
      startedAt: '2026-04-16',
    },
    {
      id: '4',
      name: 'Development',
      status: 'pending',
      description: 'Frontend and backend development based on approved designs.',
    },
    {
      id: '5',
      name: 'Testing',
      status: 'pending',
      description: 'QA testing, performance optimisation, accessibility audit, and bug fixes.',
    },
    {
      id: '6',
      name: 'Delivery',
      status: 'pending',
      description: 'Final deployment to production, client handover, and post-launch support.',
    },
  ],
};

export const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'team',
    senderName: 'Sarah — Designer',
    content: `Good morning! The initial wireframes are ready for your review. I've uploaded them in the Documents section.`,
    timestamp: '2026-05-06T09:00:00Z',
  },
  {
    id: '2',
    sender: 'client',
    senderName: 'You',
    content: `Great! I'll take a look this afternoon. Looking forward to seeing the designs.`,
    timestamp: '2026-05-06T09:15:00Z',
  },
  {
    id: '3',
    sender: 'team',
    senderName: 'Alex — Project Manager',
    content: `We're targeting to have the high-fidelity mockups ready by Friday. The design is looking really clean and on-brand.`,
    timestamp: '2026-05-06T10:30:00Z',
  },
  {
    id: '4',
    sender: 'client',
    senderName: 'You',
    content: 'Perfect. Can we schedule a quick call to walk through them together?',
    timestamp: '2026-05-06T10:45:00Z',
  },
  {
    id: '5',
    sender: 'team',
    senderName: 'Alex — Project Manager',
    content: `Absolutely! I'll send a calendar invite for Friday at 2 PM. Does that work for you?`,
    timestamp: '2026-05-06T11:00:00Z',
  },
];

export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Project Brief.pdf',
    type: 'pdf',
    date: '2026-04-02',
    size: '1.2 MB',
  },
  {
    id: '2',
    name: 'Wireframes v1.fig',
    type: 'figma',
    date: '2026-04-20',
    size: '4.8 MB',
  },
  {
    id: '3',
    name: 'Brand Guidelines.pdf',
    type: 'pdf',
    date: '2026-04-25',
    size: '3.1 MB',
  },
  {
    id: '4',
    name: 'Homepage Mockup.png',
    type: 'image',
    date: '2026-05-02',
    size: '2.4 MB',
  },
  {
    id: '5',
    name: 'Mobile Designs.zip',
    type: 'zip',
    date: '2026-05-04',
    size: '8.7 MB',
  },
  {
    id: '6',
    name: 'Technical Specs.doc',
    type: 'doc',
    date: '2026-04-15',
    size: '0.8 MB',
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
