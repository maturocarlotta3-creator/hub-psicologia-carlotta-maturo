
import { CategoryType, Journal, MetricDefinition } from './types';

export const METRIC_DEFINITIONS: MetricDefinition[] = [
  {
    id: 'jif',
    label: 'JIF (Journal Impact Factor)',
    description: 'Rapporto tra citazioni ricevute e articoli pubblicati in un biennio.',
    color: 'bg-indigo-50 text-indigo-700 border-indigo-100'
  },
  {
    id: 'sjr',
    label: 'SJR (SCImago Journal Rank)',
    description: 'Prestigio citazionale ponderato per l\'autorevolezza della fonte citante.',
    color: 'bg-emerald-50 text-emerald-700 border-emerald-100'
  },
  {
    id: 'h-index',
    label: 'h-index',
    description: 'Indice che combina produttività e impatto citazionale storico del periodico.',
    color: 'bg-amber-50 text-amber-700 border-amber-100'
  }
];

export const JOURNALS_DATA: Journal[] = [
  // Revisione
  {
    id: '1',
    title: 'Annual Review of Psychology',
    publisher: 'Annual Reviews',
    category: CategoryType.REVISION,
    description: 'La rivista più prestigiosa per sintesi generaliste, coprendo ambiti dalla sensazione alla psicologia sociale.',
    url: 'https://www.annualreviews.org/journal/psych',
    jif: 29.4,
    sjr: 13.79,
    badge: 'S2O Open',
    badgeType: 'success'
  },
  {
    id: '2',
    title: 'Psychological Bulletin',
    publisher: 'APA',
    category: CategoryType.REVISION,
    description: 'Specializzata in meta-analisi quantitative e rassegne critiche sullo stato della conoscenza.',
    url: 'https://www.apa.org/pubs/journals/bul',
    jif: 19.8,
    hIndex: 379,
    badge: 'Hybrid',
    badgeType: 'info'
  },
  {
    id: '3',
    title: 'Nature Reviews Psychology',
    publisher: 'Nature Portfolio',
    category: CategoryType.REVISION,
    description: 'Lanciata nel 2022, integra prospettive cognitive, sociali e biologiche con estremo rigore.',
    url: 'https://www.nature.com/nrpsychol',
    jif: 9.8,
    sjr: 7.06,
    badge: 'High Impact',
    badgeType: 'info'
  },
  // Clinica
  {
    id: '4',
    title: 'Psychotherapy and Psychosomatics',
    publisher: 'Karger',
    category: CategoryType.CLINICAL,
    description: 'Punto di riferimento essenziale per la clinimetria e la medicina psicosomatica critica.',
    url: 'https://www.karger.com/pps',
    jif: 17.4,
    hIndex: 123,
    badge: 'Specialistica'
  },
  {
    id: '5',
    title: 'Annual Review of Clinical Psychology',
    publisher: 'Annual Reviews',
    category: CategoryType.CLINICAL,
    description: 'Copre dalla genetica molecolare dei disturbi mentali alle innovazioni psicoterapeutiche.',
    url: 'https://www.annualreviews.org/journal/clinpsy',
    jif: 16.5,
    hIndex: 158,
    badge: 'Top Clinica'
  },
  {
    id: '6',
    title: 'Clinical Psychology Review',
    publisher: 'Elsevier',
    category: CategoryType.CLINICAL,
    description: 'Principale sbocco per meta-analisi cliniche su disturbi d\'ansia e interventi evidence-based.',
    url: 'https://www.journals.elsevier.com/clinical-psychology-review',
    jif: 12.2,
    hIndex: 269,
    badge: 'Meta-analisi'
  },
  // Neuro
  {
    id: '7',
    title: 'Trends in Cognitive Sciences',
    publisher: 'Elsevier/Cell',
    category: CategoryType.NEURO,
    description: 'Ponte tra psicologia, AI, linguistica e neuroscienze. Altissima influenza teorica.',
    url: 'https://www.cell.com/trends/cognitive-sciences/home',
    jif: 17.2,
    sjr: 4.51,
    badge: 'Interdisciplinare'
  },
  {
    id: '8',
    title: 'Nature Human Behaviour',
    publisher: 'Nature Portfolio',
    category: CategoryType.NEURO,
    description: 'Standard per la ricerca empirica su campioni massivi e metodologie avanzate.',
    url: 'https://www.nature.com/nathumbehave',
    jif: 15.9,
    sjr: 5.54,
    badge: 'Empirica'
  },
  {
    id: '9',
    title: 'Behavioral and Brain Sciences',
    publisher: 'Cambridge',
    category: CategoryType.NEURO,
    description: 'Modello unico di Open Peer Commentary. Trasforma la pubblicazione in dibattito.',
    url: 'https://www.cambridge.org/core/journals/behavioral-and-brain-sciences',
    jif: 13.7,
    sjr: 0.54,
    badge: 'Commentary'
  },
  // Sociale
  {
    id: '10',
    title: 'Annual Review of Org. Psychology',
    publisher: 'Annual Reviews',
    category: CategoryType.SOCIAL,
    description: 'Impatto bibliometrico record per il settore del comportamento organizzativo e del lavoro.',
    url: 'https://www.annualreviews.org/journal/orgpsych',
    jif: 31.1,
    sjr: 12.19,
    badge: 'Top Lavoro'
  },
  {
    id: '11',
    title: 'J. of Personality and Social Psych.',
    publisher: 'APA',
    category: CategoryType.SOCIAL,
    description: 'La rivista di riferimento per il settore sociale, nota per validare costrutti fondamentali.',
    url: 'https://www.apa.org/pubs/journals/psp',
    jif: 6.7,
    hIndex: 447,
    badge: 'Storica'
  },
  {
    id: '12',
    title: 'AMPPS',
    publisher: 'SAGE',
    category: CategoryType.SOCIAL,
    description: 'Advances in Methods and Practices. Cruciale per risolvere la crisi della replicabilità.',
    url: 'https://journals.sagepub.com/home/amp',
    jif: 13.4,
    sjr: 6.95,
    badge: 'Metasociologia'
  }
];
