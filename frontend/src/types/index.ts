export type Role = 'USER' | 'ADMIN';
export type AnimalStatus = 'AVAILABLE' | 'ADOPTED' | 'IN_TREATMENT';
export type AnimalSex = 'MALE' | 'FEMALE' | 'UNKNOWN';
export type AdoptionStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type RescueStatus = 'OPEN' | 'RESCUED' | 'CANCELED';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
};

export type Animal = {
  id: string;
  name: string;
  species: string;
  breed?: string | null;
  age?: number | null;
  size: string;
  sex?: AnimalSex | null;
  description?: string | null;
  status: AnimalStatus;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdoptionRequest = {
  id: string;
  userId: string;
  animalId: string;
  message?: string | null;
  status: AdoptionStatus;
  animal: Animal;
  user?: User;
  createdAt: string;
  updatedAt: string;
};

export type RescueReport = {
  id: string;
  userId: string;
  description: string;
  location: string;
  status: RescueStatus;
  user?: User;
  createdAt: string;
  updatedAt: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
