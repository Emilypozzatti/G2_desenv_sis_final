import { AnimalSex, AnimalStatus } from '@prisma/client';
import { Request, Response } from 'express';
import { z } from 'zod';
import { animalService } from '../services/animalService';

const animalSchema = z.object({
  name: z.string().min(1),
  species: z.string().min(1),
  breed: z.string().optional(),
  age: z.coerce.number().int().nonnegative().optional(),
  size: z.string().min(1),
  sex: z.nativeEnum(AnimalSex).optional(),
  description: z.string().optional(),
  status: z.nativeEnum(AnimalStatus),
  imageUrl: z.string().url().optional().or(z.string().startsWith('data:image/')).or(z.literal(''))
});

const updateAnimalSchema = animalSchema.partial();

export const animalController = {
  async create(req: Request, res: Response) {
    const data = animalSchema.parse(req.body);
    const animal = await animalService.create({
      ...data,
      imageUrl: data.imageUrl || undefined
    });
    return res.status(201).json(animal);
  },

  async list(req: Request, res: Response) {
    const querySchema = z.object({
      name: z.string().optional(),
      species: z.string().optional(),
      size: z.string().optional(),
      status: z.nativeEnum(AnimalStatus).optional(),
      page: z.coerce.number().int().positive().optional(),
      limit: z.coerce.number().int().positive().max(100).optional()
    });
    const filters = querySchema.parse(req.query);
    const animals = await animalService.list(filters);
    return res.json(animals);
  },

  async findById(req: Request, res: Response) {
    const animal = await animalService.findById(req.params.id);
    return res.json(animal);
  },

  async update(req: Request, res: Response) {
    const data = updateAnimalSchema.parse(req.body);
    const animal = await animalService.update(req.params.id, {
      ...data,
      imageUrl: data.imageUrl || undefined
    });
    return res.json(animal);
  },

  async remove(req: Request, res: Response) {
    await animalService.remove(req.params.id);
    return res.status(204).send();
  }
};
