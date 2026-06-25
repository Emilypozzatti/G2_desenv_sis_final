"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.animalController = void 0;
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
const animalService_1 = require("../services/animalService");
const animalSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    species: zod_1.z.string().min(1),
    breed: zod_1.z.string().optional(),
    age: zod_1.z.coerce.number().int().nonnegative().optional(),
    size: zod_1.z.string().min(1),
    sex: zod_1.z.nativeEnum(client_1.AnimalSex).optional(),
    description: zod_1.z.string().optional(),
    status: zod_1.z.nativeEnum(client_1.AnimalStatus),
    imageUrl: zod_1.z.string().url().optional().or(zod_1.z.string().startsWith('data:image/')).or(zod_1.z.literal(''))
});
const updateAnimalSchema = animalSchema.partial();
exports.animalController = {
    async create(req, res) {
        const data = animalSchema.parse(req.body);
        const animal = await animalService_1.animalService.create({
            ...data,
            imageUrl: data.imageUrl || undefined
        });
        return res.status(201).json(animal);
    },
    async list(req, res) {
        const querySchema = zod_1.z.object({
            name: zod_1.z.string().optional(),
            species: zod_1.z.string().optional(),
            size: zod_1.z.string().optional(),
            status: zod_1.z.nativeEnum(client_1.AnimalStatus).optional(),
            page: zod_1.z.coerce.number().int().positive().optional(),
            limit: zod_1.z.coerce.number().int().positive().max(100).optional()
        });
        const filters = querySchema.parse(req.query);
        const animals = await animalService_1.animalService.list(filters);
        return res.json(animals);
    },
    async findById(req, res) {
        const animal = await animalService_1.animalService.findById(req.params.id);
        return res.json(animal);
    },
    async update(req, res) {
        const data = updateAnimalSchema.parse(req.body);
        const animal = await animalService_1.animalService.update(req.params.id, {
            ...data,
            imageUrl: data.imageUrl || undefined
        });
        return res.json(animal);
    },
    async remove(req, res) {
        await animalService_1.animalService.remove(req.params.id);
        return res.status(204).send();
    }
};
