import { AdoptionStatus, AnimalSex, AnimalStatus, RescueStatus } from '../types';

export const animalStatusLabel: Record<AnimalStatus, string> = {
  AVAILABLE: 'Disponível',
  ADOPTED: 'Adotado',
  IN_TREATMENT: 'Em tratamento'
};

export const animalSexLabel: Record<AnimalSex, string> = {
  MALE: 'Macho',
  FEMALE: 'Fêmea',
  UNKNOWN: 'Não informado'
};

export const adoptionStatusLabel: Record<AdoptionStatus, string> = {
  PENDING: 'Pendente',
  APPROVED: 'Aprovada',
  REJECTED: 'Rejeitada'
};

export const rescueStatusLabel: Record<RescueStatus, string> = {
  OPEN: 'Aberto',
  RESCUED: 'Resgatado',
  CANCELED: 'Cancelado'
};
