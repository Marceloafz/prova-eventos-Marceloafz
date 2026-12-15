import { prisma } from '../config/database.js';
// BÔNUS — REPOSITÓRIO de Inscricao (a junção do N-N).
// Métodos úteis: buscarPorParticipanteEvento(pid, eid), contarPorEvento(eid),
//   listarPorEvento(eid) (traga o participante), criar({ participanteId, eventoId }).
export class InscricoesRepositoryPrisma {
  buscarPorParticipanteEvento(participanteId, eventoId) { return prisma.inscricao.findUnique({ where: { participanteId_eventoId: { participanteId, eventoId } } }); }
  contarPorEvento(eventoId) { return prisma.inscricao.count({ where: { eventoId } }); }
  listarPorEvento(eventoId) { return prisma.inscricao.findMany({ where: { eventoId }, include: { participante: true }, orderBy: { id: 'asc' } }); }
  criar(dados) { return prisma.inscricao.create({ data: dados, include: { participante: true, evento: true } }); }
  // TODO: implemente os métodos.
}
