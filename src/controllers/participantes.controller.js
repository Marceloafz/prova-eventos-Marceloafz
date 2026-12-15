// BÔNUS — CONTROLLER de Participante (API). criar -> 201 json.
export class ParticipantesController {
  constructor(service) { this.service = service; this.criar = this.criar.bind(this); }
  async criar(req, res, next) { try { res.status(201).json(await this.service.criar(req.body)); } catch (e) { next(e); } }
  // TODO: criar(req,res,next).
}
