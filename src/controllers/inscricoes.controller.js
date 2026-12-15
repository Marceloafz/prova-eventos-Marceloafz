// BÔNUS — CONTROLLER de Inscricao (API). criar -> 201 json; listarPorEvento -> 200 json.
export class InscricoesController {
  constructor(service) { this.service = service; this.criar = this.criar.bind(this); this.listarPorEvento = this.listarPorEvento.bind(this); }
  async criar(req, res, next) { try { res.status(201).json(await this.service.inscrever(req.body)); } catch (e) { next(e); } }
  async listarPorEvento(req, res, next) { try { res.status(200).json(await this.service.listarPorEvento(req.params.id)); } catch (e) { next(e); } }
  // TODO: criar, listarPorEvento.
}
