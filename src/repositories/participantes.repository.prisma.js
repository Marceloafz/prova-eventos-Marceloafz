import { prisma } from '../config/database.js';
// BÔNUS — REPOSITÓRIO de Participante.
// Métodos: buscarPorId(id), buscarPorEmail(email), criar({ nome, email }).
export class ParticipantesRepositoryPrisma {
  buscarPorId(id) { return prisma.participante.findUnique({ where: { id } }); }
  buscarPorEmail(email) { return prisma.participante.findUnique({ where: { email } }); }
  criar(dados) { return prisma.participante.create({ data: dados }); }
  // TODO: implemente os métodos.
}
