import { AppError } from '../utils/appError.js';
// BÔNUS — SERVIÇO de Inscricao (N-N). Regras ao inscrever:
//   - participante e evento precisam EXISTIR (404);
//   - não pode haver inscrição DUPLICADA do mesmo par (409);
//   - o evento não pode exceder o número de `vagas` (422).
// Métodos: inscrever({ participanteId, eventoId }), listarPorEvento(eventoId).
export class InscricoesService {
  constructor(repo, participantesRepo, eventosRepo) { this.repo = repo; this.participantesRepo = participantesRepo; this.eventosRepo = eventosRepo; }
  async inscrever({ participanteId, eventoId }) {
    participanteId = Number(participanteId); eventoId = Number(eventoId);
    const participante = await this.participantesRepo.buscarPorId(participanteId);
    if (!participante) throw new AppError('participante inexistente', 404);
    const evento = await this.eventosRepo.buscarPorId(eventoId);
    if (!evento) throw new AppError('evento inexistente', 404);
    if (await this.repo.buscarPorParticipanteEvento(participanteId, eventoId)) throw new AppError('inscrição duplicada', 409);
    if (await this.repo.contarPorEvento(eventoId) >= evento.vagas) throw new AppError('evento sem vagas disponíveis', 422);
    try { return await this.repo.criar({ participanteId, eventoId }); }
    catch (e) { if (e.code === 'P2002') throw new AppError('inscrição duplicada', 409); throw e; }
  }
  listarPorEvento(eventoId) { return this.repo.listarPorEvento(Number(eventoId)); }
  // TODO: implemente os métodos com as regras acima.
}
