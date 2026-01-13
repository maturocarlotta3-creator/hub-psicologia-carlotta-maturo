
export enum CategoryType {
  REVISION = 'Revisione e Sintesi',
  CLINICAL = 'Psicologia Clinica',
  NEURO = 'Neuroscienze e Sperimentale',
  SOCIAL = 'Sociale e Lavoro'
}

export interface Metric {
  label: string;
  value: string | number;
}

export interface Journal {
  id: string;
  title: string;
  publisher: string;
  category: CategoryType;
  description: string;
  url: string;
  jif: number;
  sjr?: number;
  hIndex?: number;
  badge?: string;
  badgeType?: 'success' | 'warning' | 'info';
}

export interface MetricDefinition {
  id: string;
  label: string;
  description: string;
  color: string;
}
