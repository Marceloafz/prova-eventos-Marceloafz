import { AppError } from '../utils/appError.js';
// BÔNUS — SERVIÇO de Participante. Regra: e-mail ÚNICO (senão 409). Método: criar({ nome, email }).
export class ParticipantesService {
  constructor(repo) { this.repo = repo; }
  async criar(dados) {
    const email = dados.email.trim().toLowerCase();
    if (await this.repo.buscarPorEmail(email)) throw new AppError('e-mail já cadastrado', 409);
    try { return await this.repo.criar({ nome: dados.nome.trim(), email }); }
    catch (e) { if (e.code === 'P2002') throw new AppError('e-mail já cadastrado', 409); throw e; }
  }

  // TODO: criar(dados) com a regra de e-mail único.
}
