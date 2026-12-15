// SERVIÇO de Local — regras de negócio. Métodos: listar(), criar(dados).
export class LocaisService {
  constructor(repo) { this.repo = repo; }
  listar() { return this.repo.listarTodos(); }
  criar(dados) { return this.repo.criar({ nome: dados.nome.trim(), cidade: dados.cidade.trim() }); }
  // TODO: listar(), criar(dados).
}
