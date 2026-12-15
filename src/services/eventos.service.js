import { AppError } from '../utils/appError.js';
// SERVIÇO de Evento — inclui a REGRA DO 1-N: o local informado precisa EXISTIR
// (senão lance `new AppError('local inexistente', 404)`).
// Métodos: listar(), buscarPorId(id), criar({ titulo, data, vagas, localId }).
export class EventosService {
  constructor(repo, locaisRepo) { this.repo = repo; this.locaisRepo = locaisRepo; }
  listar() { return this.repo.listarTodos(); }
  buscarPorId(id) { return this.repo.buscarPorId(Number(id)); }
  async criar(dados) {
    const localId = Number(dados.localId);
    if (!await this.locaisRepo.buscarPorId(localId)) throw new AppError('local inexistente', 404);
    return this.repo.criar({ titulo: dados.titulo.trim(), data: dados.data, vagas: Number(dados.vagas), localId });
  // TODO: implemente os métodos.
}
 }