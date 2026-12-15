import { Router } from 'express';
import { LocaisRepositoryPrisma } from '../repositories/locais.repository.prisma.js';
import { EventosRepositoryPrisma } from '../repositories/eventos.repository.prisma.js';
import { ParticipantesRepositoryPrisma } from '../repositories/participantes.repository.prisma.js';
import { InscricoesRepositoryPrisma } from '../repositories/inscricoes.repository.prisma.js';
import { LocaisService } from '../services/locais.service.js';
import { EventosService } from '../services/eventos.service.js';
import { ParticipantesService } from '../services/participantes.service.js';
import { InscricoesService } from '../services/inscricoes.service.js';
import { LocaisController } from '../controllers/locais.controller.js';
import { EventosController } from '../controllers/eventos.controller.js';
import { ParticipantesController } from '../controllers/participantes.controller.js';
import { InscricoesController } from '../controllers/inscricoes.controller.js';
import { validarLocal, validarEvento, validarParticipante, validarInscricao } from '../middlewares/validacao.middleware.js';

// COMPOSITION ROOT + ROTAS. Monte a cadeia (repository -> service -> controller)
// e declare as rotas abaixo. Ligue os middlewares de validação nos POST.
//
// Núcleo (obrigatório):
//   GET  /                              -> redireciona para /eventos
//   GET  /eventos                       -> TELA (SSR): lista eventos com o nome do local
//   GET  /api/locais                    -> 200 json (lista)
//   POST /api/locais                    -> validarLocal  -> 201 json
//   GET  /api/eventos                   -> 200 json (cada evento com o nome do local)
//   POST /api/eventos                   -> validarEvento -> 201 json (404 se o local não existe)
//
// Bônus (N-N):
//   POST /api/participantes             -> validarParticipante -> 201 (409 se e-mail duplicado)
//   POST /api/inscricoes                -> validarInscricao     -> 201 (404/409/422)
//   GET  /api/eventos/:id/participantes -> 200 json (lista)
export function criarRotas() {
  const router = Router();
  const locaisRepo = new LocaisRepositoryPrisma();
  const eventosRepo = new EventosRepositoryPrisma();
  const participantesRepo = new ParticipantesRepositoryPrisma();
  const inscricoesRepo = new InscricoesRepositoryPrisma();
  const locais = new LocaisController(new LocaisService(locaisRepo));
  const eventos = new EventosController(new EventosService(eventosRepo, locaisRepo));
  const participantes = new ParticipantesController(new ParticipantesService(participantesRepo));
  const inscricoes = new InscricoesController(new InscricoesService(inscricoesRepo, participantesRepo, eventosRepo));

  // TODO: instanciar repositórios, services e controllers; declarar as rotas acima.

  router.get('/', (req, res) => res.redirect('/eventos'));
  router.get('/eventos', eventos.pagina);
  router.get('/api/locais', locais.listar);
  router.post('/api/locais', validarLocal, locais.criar);
  router.get('/api/eventos', eventos.listarApi);
  router.post('/api/eventos', validarEvento, eventos.criar);
  router.post('/api/participantes', validarParticipante, participantes.criar);
  router.post('/api/inscricoes', validarInscricao, inscricoes.criar);
  router.get('/api/eventos/:id/participantes', inscricoes.listarPorEvento);
  return router;
}
