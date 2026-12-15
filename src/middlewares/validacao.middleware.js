// Validação de ENTRADA (formato/obrigatoriedade). Em caso de erro, responda
// `res.status(400).json({ erros: [...] })` e NÃO chame next().
//
// Núcleo:
//   validarLocal  — nome e cidade obrigatórios.
//   validarEvento — titulo obrigatório; data no formato AAAA-MM-DD; vagas inteiro > 0;
//                   localId inteiro válido.
// Bônus:
//   validarParticipante — nome obrigatório; email com formato válido.
//   validarInscricao    — participanteId e eventoId inteiros válidos.

const falhar = (res, erros) => res.status(400).json({ erros });
const texto = (v) => typeof v === 'string' && v.trim().length > 0;
const inteiroPositivo = (v) =>
  (typeof v === 'number' || (typeof v === 'string' && v.trim() !== '')) &&
  Number.isInteger(Number(v)) &&
  Number(v) > 0;

export function validarLocal(req, res, next) {
  const erros = [];
  if (!texto(req.body?.nome)) erros.push('nome é obrigatório');
  if (!texto(req.body?.cidade)) erros.push('cidade é obrigatória');
  if (erros.length) return falhar(res, erros);
  // TODO: validar req.body.{nome, cidade}
  next();
}

export function validarEvento(req, res, next) {
  const { titulo, data, vagas, localId } = req.body ?? {};
  const erros = [];
  if (!texto(titulo)) erros.push('titulo é obrigatório');
  if (typeof data !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(`${data}T00:00:00Z`)) || new Date(`${data}T00:00:00Z`).toISOString().slice(0, 10) !== data) erros.push('data deve estar no formato AAAA-MM-DD');
  if (!inteiroPositivo(vagas)) erros.push('vagas deve ser um inteiro maior que zero');
  if (!inteiroPositivo(localId)) erros.push('localId deve ser um inteiro válido');
  if (erros.length) return falhar(res, erros);
  // TODO: validar req.body.{titulo, data, vagas, localId}
  next();
}

// ── BÔNUS ──
export function validarParticipante(req, res, next) {
  const { nome, email } = req.body ?? {};
  const erros = [];
  if (!texto(nome)) erros.push('nome é obrigatório');
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) erros.push('email inválido');
  if (erros.length) return falhar(res, erros);
  // TODO: validar req.body.{nome, email}
  next();
}

export function validarInscricao(req, res, next) {
  const { participanteId, eventoId } = req.body ?? {};
  const erros = [];
  if (!inteiroPositivo(participanteId)) erros.push('participanteId deve ser um inteiro válido');
  if (!inteiroPositivo(eventoId)) erros.push('eventoId deve ser um inteiro válido');
  if (erros.length) return falhar(res, erros);
  // TODO: validar req.body.{participanteId, eventoId}
  next();
}
