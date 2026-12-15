export type Especialidade =
  | 'Nutrição'
  | 'Pediatria'
  | 'Dermatologia'
  | 'Clínica Geral';

export type TipoAtendimento =
  | 'Primeira consulta'
  | 'Retorno';

export interface HorarioDisponivel {
  data: string;
  horarios: string[];
}

export interface Profissional {
  id: string;
  nome: string;
  especialidade: Especialidade;
  registro: string;
  disponibilidades: HorarioDisponivel[];
}

// Dados temporários para testar o agendamento.
// Os profissionais e horários devem ser substituídos pelos dados reais da clínica.

export const profissionais: Profissional[] = [
  {
    id: 'nutricao-01',
    nome: 'Profissional de Nutrição (DEMO)',
    especialidade: 'Nutrição',
    registro: 'Cadastro demonstrativo',
    disponibilidades: [
      {
        data: '2027-01-05',
        horarios: ['08:00', '09:00', '10:00'],
      },
      {
        data: '2027-01-06',
        horarios: ['13:00', '14:00', '15:00'],
      },
    ],
  },
  {
    id: 'pediatria-01',
    nome: 'Profissional de Pediatria (DEMO)',
    especialidade: 'Pediatria',
    registro: 'Cadastro demonstrativo',
    disponibilidades: [
      {
        data: '2027-01-05',
        horarios: ['08:30', '09:30', '10:30'],
      },
      {
        data: '2027-01-07',
        horarios: ['14:00', '15:00', '16:00'],
      },
    ],
  },
  {
    id: 'dermatologia-01',
    nome: 'Dra. Ivoneilde',
    especialidade: 'Dermatologia',
    registro: 'CRM-PI 2084 · RQE-PI 296',
    disponibilidades: [
      {
        data: '2027-01-06',
        horarios: ['08:00', '09:00', '10:00'],
      },
      {
        data: '2027-01-08',
        horarios: ['13:00', '14:00', '15:00'],
      },
    ],
  },
  {
    id: 'clinica-geral-01',
    nome: 'Profissional de Clínica Geral (DEMO)',
    especialidade: 'Clínica Geral',
    registro: 'Cadastro demonstrativo',
    disponibilidades: [
      {
        data: '2027-01-05',
        horarios: ['07:30', '08:30', '09:30'],
      },
      {
        data: '2027-01-07',
        horarios: ['13:00', '14:00', '15:00'],
      },
    ],
  },
];

export const especialidades: Especialidade[] = [
  'Nutrição',
  'Pediatria',
  'Dermatologia',
  'Clínica Geral',
];
