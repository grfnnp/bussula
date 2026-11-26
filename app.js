(() => {
'use strict';
const CFG = window.BUSSOLA_CONFIG || {};

/* =========================================================
   Utilidades
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => ymd(new Date());
const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return ymd(d); };
const utc = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const daysBetween = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
const fromToday = s => daysBetween(today(), s);
const monday = s => { const d = toDate(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };
const weekday = s => toDate(s).getDay();
const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const MESL = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const DIA = ['dom','seg','ter','qua','qui','sex','sáb'];
const DIAL = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const fmtD = s => { if (!s) return ''; const d = toDate(s); return d.getDate() + ' ' + MES[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''); };
const fmtDL = s => { const d = toDate(s); return DIAL[d.getDay()] + ', ' + d.getDate() + ' de ' + MESL[d.getMonth()]; };
const fmtMin = m => { m = Math.round(m || 0); const h = Math.floor(m / 60), r = m % 60; return h ? h + 'h' + (r ? pad(r) : '') : r + 'min'; };
const money = v => (Number(v) || 0).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function whenLabel(s) {
  const d = fromToday(s);
  if (d === 0) return ['hoje', 'soon'];
  if (d === 1) return ['amanhã', 'soon'];
  if (d < 0) return [(-d) + (d === -1 ? ' dia' : ' dias') + ' atrás', 'late'];
  if (d <= 7) return ['em ' + d + ' dias', 'soon'];
  return [fmtD(s), ''];
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2600); }

/* =========================================================
   Ícones (traço fino, estilo caderno)
   ========================================================= */
const P = {
  hoje:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  amanha:'<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.3 6.3 0 0 0 10 10z"/><path d="M17 3.5l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5L15 5.5l1.5-.5z"/>',
  agenda:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3"/>',
  projetos:'<rect x="3.5" y="4" width="7" height="16" rx="1.8"/><rect x="13.5" y="4" width="7" height="10" rx="1.8"/>',
  metas:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.2"/>',
  mais:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
  financas:'<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14.5h2"/>',
  quarto:'<path d="M3 18.5V7M3 14h18v4.5M21 14v-1.5a3 3 0 0 0-3-3h-7.5V14"/><circle cx="6.8" cy="11.6" r="1.6"/>',
  livros:'<path d="M5 19.5V6a2 2 0 0 1 2-2h12v13H7a2 2 0 0 0-2 2.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-4"/>',
  diario:'<path d="M4.5 19.5h4l10.5-10.5-4-4L4.5 15.5z"/><path d="M13 7l4 4"/>',
  revisao:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.5H8"/><path d="M12 8.5V12l2.5 1.5"/>',
  ajustes:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  agua:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
  comida:'<path d="M4 11.5h16a8 8 0 0 1-16 0z"/><path d="M9.5 8c0-1.8 1.6-2 1.6-3.8M14 8c0-1.8 1.6-2 1.6-3.8"/>',
  leitura:'<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z"/><path d="M12 6.5v13"/>',
  treino:'<path d="M6.5 7.5v9M17.5 7.5v9M3.5 10v4M20.5 10v4M6.5 12h11"/>',
  estudo:'<path d="M3 9l9-4.5L21 9l-9 4.5z"/><path d="M7 11v4.5c1.5 1.5 3 2 5 2s3.5-.5 5-2V11"/>',
  gcal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
};
const ico = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k] || ''}</svg>`;

/* =========================================================
   Armazenamento local + sincronização
   ========================================================= */
const LS = 'bussola.v1';
const SEED_TS = Date.UTC(2026, 10, 26, 12);
let DB = {items: {}, dirty: [], lastSynced: null, lastSyncAt: null, seed: 0};
try { const raw = localStorage.getItem(LS); if (raw) DB = Object.assign(DB, JSON.parse(raw)); } catch (e) {}
function persist() { try { localStorage.setItem(LS, JSON.stringify(DB)); } catch (e) { toast('Não há espaço para salvar neste aparelho.'); } }
const get = id => { const it = DB.items[id]; return it && !it.deleted ? it.data : null; };
const list = kind => Object.values(DB.items).filter(i => i.kind === kind && !i.deleted).map(i => Object.assign({id: i.id}, i.data));
function put(kind, id, data) {
  const clean = Object.assign({}, data); delete clean.id;
  DB.items[id] = {id, kind, data: clean, updated_at: Date.now(), deleted: false};
  dirty(id); persist(); render();
}
function patch(kind, id, fields) { put(kind, id, Object.assign({}, get(id) || {}, fields)); }
function remove(id) { const it = DB.items[id]; if (!it) return; it.deleted = true; it.updated_at = Date.now(); dirty(id); persist(); render(); }
function dirty(id) { if (!DB.dirty.includes(id)) DB.dirty.push(id); schedulePush(); }

/* Dados iniciais (ids fixos: se dois aparelhos criarem, viram o mesmo item) */
function seed() {
  if (DB.seed >= 1) return;
  const S = (kind, id, data) => { if (!DB.items[id]) DB.items[id] = {id, kind, data, updated_at: SEED_TS, deleted: false}; };
  [['formacao','Formação & carreira',1,'Enfermagem, biomedicina, IC, concurso'],
   ['corpo','Corpo & energia',2,'Musculação, água, alimentação'],
   ['financas','Finanças',3,'Sair do aperto, com números'],
   ['quarto','Quarto',4,'Organização e limpeza'],
   ['lazer','Lazer & mente',5,'Descanso e o que faz bem'],
   ['futuro','Futuro & trajetória',6,'Mestrado, docência, sonhos']
  ].forEach(([k, n, c, d], i) => S('area', 'area-' + k, {nome: n, cor: c, desc: d, ordem: i}));

  S('projeto', 'p-tcc', {titulo:'TCC de Enfermagem', area:'area-formacao', status:'ativo', prazo:'2026-12-02',
    tarefas:[{t:'Revisar os slides',done:false},{t:'Ensaiar a apresentação cronometrando',done:false},{t:'Preparar respostas para a banca',done:false},{t:'Enviar a versão final',done:false}], notas:''});
  S('projeto', 'p-estagio', {titulo:'Estágio final de Enfermagem', area:'area-formacao', status:'ativo', tarefas:[{t:'Organizar documentos e relatório do estágio',done:false}], notas:''});
  S('projeto', 'p-ic', {titulo:'Iniciação científica: coleta', area:'area-formacao', status:'pausado', pausaAte:'2027-03-01',
    contador:{atual:122, meta:400, unid:'participantes'}, tarefas:[{t:'Planejar a retomada da coleta em março',done:false}], notas:'Pausa nas férias até 1º de março.'});
  S('projeto', 'p-pmpe', {titulo:'Concurso PMPE', area:'area-formacao', status:'ativo', inicio:'2026-12-07', prazo:'2027-02-21',
    tarefas:[{t:'Ler o edital e listar as matérias',done:false},{t:'Montar o cronograma por matéria',done:false},{t:'Separar material e provas anteriores',done:false},{t:'Fazer um simulado por mês',done:false}], notas:'Prova em 21/02/2027.'});
  S('projeto', 'p-biomed', {titulo:'Biomedicina: rematrícula', area:'area-formacao', status:'ativo',
    tarefas:[{t:'Ver o valor da mensalidade',done:false},{t:'Escolher as disciplinas na rematrícula',done:false}], notas:''});
  S('projeto', 'p-dividas', {titulo:'Quitar as dívidas', area:'area-financas', status:'ativo',
    tarefas:[{t:'Listar todas as dívidas na aba Finanças',done:false},{t:'Descobrir os juros de cada uma',done:false},{t:'Escolher a ordem de pagamento',done:false}], notas:''});
  S('projeto', 'p-mestrado', {titulo:'Mapa do mestrado', area:'area-futuro', status:'ideia',
    tarefas:[{t:'Listar programas em fisiologia e neurofisiologia',done:false},{t:'Ver linhas de pesquisa e orientadores',done:false},{t:'Anotar os prazos de seleção',done:false},{t:'Escolher 3 programas',done:false}], notas:'Objetivo de longo prazo: docência universitária em fisiologia humana ou neurofisiologia.'});

  S('evento', 'e-tcc', {titulo:'Apresentação do TCC', data:'2026-12-02', area:'area-formacao',
    todo:[{t:'Levar o notebook e o pen drive com a apresentação',done:false},{t:'Revisar os slides uma última vez',done:false}], notas:''});
  S('evento', 'e-pmpe-ini', {titulo:'Início dos estudos para a PMPE', data:'2026-12-07', area:'area-formacao',
    todo:[{t:'Estudar de 2 a 3 horas',done:false}], notas:'Foco total até a prova.'});
  S('evento', 'e-pmpe-prova', {titulo:'Prova da PMPE', data:'2027-02-21', area:'area-formacao',
    todo:[{t:'Documento com foto',done:false},{t:'Caneta preta transparente',done:false},{t:'Conferir o local da prova',done:false}], notas:''});
  S('evento', 'e-ic', {titulo:'Retomada da coleta da IC', data:'2027-03-01', area:'area-formacao', todo:[], notas:'Meta: chegar a 400 participantes.'});

  S('meta', 'g-treino', {titulo:'Treinar pelo menos 5 dias por semana', area:'area-corpo', auto:'treino'});
  S('meta', 'g-pmpe', {titulo:'Cumprir o plano de estudos da PMPE', area:'area-formacao', auto:'pmpe'});
  S('meta', 'g-ic', {titulo:'Chegar a 400 participantes na IC', area:'area-formacao', auto:'ic'});
  S('meta', 'g-livros', {titulo:'Ler 1 livro por mês em 2027', area:'area-lazer', auto:'livros', alvo:12});
  S('meta', 'g-dividas', {titulo:'Quitar todas as dívidas', area:'area-financas', auto:'dividas'});
  S('meta', 'g-formar', {titulo:'Formar em Enfermagem', area:'area-formacao', atual:0, alvo:1, unid:'formatura', prazo:'2027-12-31'});
  S('meta', 'g-mestrado', {titulo:'Mapear programas de mestrado', area:'area-futuro', atual:0, alvo:10, unid:'programas'});

  S('cfg', 'cfg-habitos', {agua:8, refeicoes:4, paginas:12, treinoSemana:5});
  S('cfg', 'cfg-pmpe', {inicio:'2026-12-07', prova:'2027-02-21', fases:[
    {ate:'2026-12-31', min:2, ideal:3}, {ate:'2027-01-31', min:3, ideal:4}, {ate:'2027-02-20', min:4, ideal:5}]});
  S('cfg', 'cfg-quarto', {itens:[
    {id:'q1', t:'Arrumar a cama', f:'d'}, {id:'q2', t:'Roupas no lugar', f:'d'},
    {id:'q3', t:'Organizar a mesa de estudo', f:'s'}, {id:'q4', t:'Varrer e passar pano', f:'s'},
    {id:'q5', t:'Trocar a roupa de cama', f:'s'}, {id:'q6', t:'Tirar o lixo', f:'s'}]});
  S('cfg', 'cfg-fin', {metodo:'avalanche'});
  DB.seed = 1; persist();
}

let sb = null, session = null, syncState = 'off', syncing = false, pushTimer = null, lastError = '';
function schedulePush() { if (!sb || !session) return; clearTimeout(pushTimer); pushTimer = setTimeout(syncNow, 1500); }
async function initSync() {
  if (!CFG.supabaseUrl || !CFG.supabaseAnonKey || !window.supabase) { syncState = 'off'; renderSync(); return; }
  try {
    sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey, {auth: {persistSession: true, autoRefreshToken: true, storageKey: 'bussola.auth'}});
    const {data} = await sb.auth.getSession();
    session = data.session; syncState = session ? 'ok' : 'login';
    sb.auth.onAuthStateChange((_e, s) => { const was = !!session; session = s; syncState = s ? syncState : 'login'; if (s && !was) syncNow(); render(); });
    if (session) syncNow();
  } catch (e) { syncState = 'error'; lastError = String(e && e.message || e); }
  renderSync();
}
async function syncNow() {
  if (!sb || !session || syncing || !navigator.onLine) return;
  syncing = true; syncState = 'syncing'; renderSync();
  try { await push(); await pull(); syncState = 'ok'; DB.lastSyncAt = Date.now(); lastError = ''; }
  catch (e) { syncState = 'error'; lastError = String(e && e.message || e); }
  syncing = false; persist(); render();
}
async function push() {
  const ids = [...DB.dirty]; if (!ids.length) return;
  const sent = {};
  const rows = ids.map(id => DB.items[id]).filter(Boolean).map(it => { sent[it.id] = it.updated_at; return {
    user_id: session.user.id, id: it.id, kind: it.kind, data: it.data, deleted: !!it.deleted, updated_at: new Date(it.updated_at).toISOString()}; });
  for (let i = 0; i < rows.length; i += 200) {
    const {error} = await sb.from('items').upsert(rows.slice(i, i + 200), {onConflict: 'user_id,id'});
    if (error) throw error;
  }
  DB.dirty = DB.dirty.filter(id => !(id in sent) || (DB.items[id] && DB.items[id].updated_at > sent[id]));
}
async function pull() {
  const since = DB.lastSynced ? new Date(Date.parse(DB.lastSynced) - 5000).toISOString() : null;
  let offset = 0, maxSeen = DB.lastSynced;
  for (;;) {
    let q = sb.from('items').select('id,kind,data,deleted,updated_at,synced_at').order('synced_at', {ascending: true}).order('id').range(offset, offset + 999);
    if (since) q = q.gt('synced_at', since);
    const {data, error} = await q; if (error) throw error;
    for (const r of data) {
      const ts = Date.parse(r.updated_at), local = DB.items[r.id];
      if (!local || ts >= local.updated_at) {
        DB.items[r.id] = {id: r.id, kind: r.kind, data: r.data || {}, deleted: !!r.deleted, updated_at: ts};
        DB.dirty = DB.dirty.filter(x => x !== r.id);
      }
      if (!maxSeen || r.synced_at > maxSeen) maxSeen = r.synced_at;
    }
    if (data.length < 1000) break;
    offset += 1000;
  }
  DB.lastSynced = maxSeen;
}
function renderSync() {
  const el = $('#syncSide'); if (!el) return;
  const t = {off:'Só neste aparelho', login:'Entre para sincronizar', syncing:'Sincronizando…', ok: DB.lastSyncAt ? 'Sincronizado às ' + new Date(DB.lastSyncAt).toTimeString().slice(0,5) : 'Sincronizado', error:'Sem sincronizar agora'}[syncState];
  el.className = 'sync ' + syncState; el.querySelector('span').textContent = t;
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { syncNow(); render(); } });
window.addEventListener('online', syncNow);
setInterval(() => { if (document.visibilityState === 'visible') syncNow(); }, 60000);

/* =========================================================
   Regras do domínio
   ========================================================= */
const areas = () => list('area').sort((a, b) => (a.ordem ?? 9) - (b.ordem ?? 9));
const areaOf = id => get(id);
const aColor = id => { const a = areaOf(id); return a ? 'var(--c' + (a.cor || 1) + ')' : 'var(--soft)'; };
const aChip = id => { const a = areaOf(id); return a ? `<span class="chip"><span class="dot" style="--dc:${aColor(id)}"></span>${esc(a.nome)}</span>` : ''; };
const cfg = id => get(id) || {};
const habitDay = d => get('h-' + d) || {};
const studyMin = d => num((get('s-' + d) || {}).min);

function pmpePhase(d) {
  const c = cfg('cfg-pmpe'); if (!c.inicio || d < c.inicio || d >= c.prova) return null;
  return (c.fases || []).find(f => d <= f.ate) || (c.fases || []).slice(-1)[0] || null;
}
function pmpeTargetMin(d) { const wd = weekday(d); if (wd === 0 || wd === 6) return 0; const f = pmpePhase(d); return f ? num(f.min) * 60 : 0; }
function pmpeWeek(m) { let done = 0, target = 0, ideal = 0; for (let i = 0; i < 7; i++) { const d = addDays(m, i); done += studyMin(d); target += pmpeTargetMin(d); const f = pmpePhase(d); if (f && weekday(d) % 6) ideal += num(f.ideal) * 60; } return {done, target, ideal}; }
function pmpeTotals() {
  const c = cfg('cfg-pmpe'); let done = 0, plan = 0, planToDate = 0; const t = today();
  if (!c.inicio) return {done, plan, planToDate};
  for (let d = c.inicio; d < c.prova; d = addDays(d, 1)) { const m = pmpeTargetMin(d); plan += m; if (d <= t) planToDate += m; }
  list('estudo').forEach(s => { if (s.id.slice(2) >= c.inicio) done += num(s.min); });
  return {done, plan, planToDate};
}
function treinosSemana(m) { let n = 0; for (let i = 0; i < 7; i++) if (habitDay(addDays(m, i)).treino) n++; return n; }
function debtRest(dv) { return Math.max(0, num(dv.saldo) - (dv.pagamentos || []).reduce((s, p) => s + num(p.v), 0)); }
function debtsSorted() {
  const met = cfg('cfg-fin').metodo || 'avalanche';
  return list('divida').sort((a, b) => {
    const ra = debtRest(a), rb = debtRest(b);
    if ((ra <= 0) !== (rb <= 0)) return ra <= 0 ? 1 : -1;
    return met === 'avalanche' ? (num(b.juros) - num(a.juros)) || (ra - rb) : (ra - rb) || (num(b.juros) - num(a.juros));
  });
}
function goalValue(g) {
  if (g.auto === 'treino') { const alvo = num(cfg('cfg-habitos').treinoSemana) || 5; const n = treinosSemana(monday(today())); return {atual: n, alvo, unid: 'treinos nesta semana'}; }
  if (g.auto === 'pmpe') { const t = pmpeTotals(); return {atual: +(t.done / 60).toFixed(1), alvo: +(t.plan / 60).toFixed(0), unid: 'horas (plano mínimo)', extra: t.planToDate ? 'Até hoje o plano pedia ' + fmtMin(t.planToDate) : 'Começa em ' + fmtD(cfg('cfg-pmpe').inicio)}; }
  if (g.auto === 'ic') { const p = get('p-ic') || {}; const c = p.contador || {}; return {atual: num(c.atual), alvo: num(c.meta) || 400, unid: c.unid || 'participantes'}; }
  if (g.auto === 'livros') { const n = list('livro').filter(l => l.status === 'lido' && (l.fim || '').startsWith('2027')).length; return {atual: n, alvo: num(g.alvo) || 12, unid: 'livros em 2027'}; }
  if (g.auto === 'dividas') { const ds = list('divida'); const tot = ds.reduce((s, d) => s + num(d.saldo), 0); const rest = ds.reduce((s, d) => s + debtRest(d), 0); return tot ? {atual: tot - rest, alvo: tot, unid: '', money: true, extra: 'Faltam ' + money(rest)} : {atual: 0, alvo: 0, unid: '', extra: 'Cadastre suas dívidas em Finanças'}; }
  return {atual: num(g.atual), alvo: num(g.alvo), unid: g.unid || ''};
}
const pct = (a, b) => b > 0 ? Math.max(0, Math.min(100, Math.round(a / b * 100))) : 0;

function occurrences(from, to) {
  const out = [];
  list('evento').forEach(e => {
    if (!e.data) return;
    if (!e.anual) { if (e.data >= from && e.data <= to) out.push({date: e.data, ev: e}); return; }
    for (let y = +from.slice(0, 4); y <= +to.slice(0, 4); y++) { const d = y + e.data.slice(4); if (d >= from && d <= to && d >= e.data) out.push({date: d, ev: e}); }
  });
  return out.sort((a, b) => a.date.localeCompare(b.date) || (a.ev.hora || '99').localeCompare(b.ev.hora || '99'));
}
function deadlines(days) {
  const out = [], lim = addDays(today(), days);
  list('projeto').forEach(p => { if (p.prazo && p.status !== 'concluido' && p.prazo <= lim) out.push({date: p.prazo, title: p.titulo, kind: 'projeto', id: p.id, area: p.area}); });
  list('meta').forEach(g => { if (g.prazo && !g.auto && pct(num(g.atual), num(g.alvo)) < 100 && g.prazo <= lim) out.push({date: g.prazo, title: g.titulo, kind: 'meta', id: g.id, area: g.area}); });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
function gcalUrl(e, date) {
  const d0 = (date || e.data).replace(/-/g, '');
  let dates;
  if (e.hora) {
    const [h, m] = e.hora.split(':').map(Number);
    const end = e.fim || pad((h + 1) % 24) + ':' + pad(m);
    dates = d0 + 'T' + e.hora.replace(':', '') + '00/' + d0 + 'T' + end.replace(':', '') + '00';
  } else dates = d0 + '/' + addDays(date || e.data, 1).replace(/-/g, '');
  const todo = (e.todo || []).filter(t => t.t).map(t => '☐ ' + t.t).join('\n');
  const details = [e.notas, todo ? 'O que fazer:\n' + todo : ''].filter(Boolean).join('\n\n');
  const p = new URLSearchParams({action: 'TEMPLATE', text: e.titulo || 'Compromisso', dates, details});
  if (e.hora) { try { p.set('ctz', Intl.DateTimeFormat().resolvedOptions().timeZone); } catch (x) {} }
  if (e.anual) p.set('recur', 'RRULE:FREQ=YEARLY');
  return 'https://calendar.google.com/calendar/render?' + p.toString();
}

/* =========================================================
   Carta do dia
   ========================================================= */
const ROMAN = n => { if (!n) return '0'; const v = [[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]; let s = ''; for (const [a, r] of v) while (n >= a) { s += r; n -= a; } return s; };
function cardSvg(c) {
  const stroke = 'var(--accent)';
  let sym = '';
  if (c.arcano === 'maior') sym = `<path d="M32 36l3 8.5 9 .5-7 5.5 2.5 8.5-7.5-5-7.5 5 2.5-8.5-7-5.5 9-.5z" fill="none" stroke="${stroke}" stroke-width="1.3" stroke-linejoin="round"/><path d="M38 70a8 8 0 1 1-6-13 6.5 6.5 0 0 0 6 13z" fill="none" stroke="var(--military)" stroke-width="1.3"/>`;
  else if (c.naipe === 'copas') sym = `<path d="M22 40h20c0 11-4.5 16-10 16s-10-5-10-16z M32 56v9 M25 67h14" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>`;
  else if (c.naipe === 'espadas') sym = `<path d="M32 28l3 6v26h-6V34z M25 60h14 M32 60v9 M29.5 70h5" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  else if (c.naipe === 'paus') sym = `<path d="M26 70L39 32 M39 32c3-1 5 1 4 4 M33 49c-3-1-6 1-5 4 M36 41c3 0 5 2 3 5" fill="none" stroke="${stroke}" stroke-width="1.4" stroke-linecap="round"/>`;
  else sym = `<circle cx="32" cy="50" r="12" fill="none" stroke="${stroke}" stroke-width="1.4"/><path d="M32 40.5l5.6 17.2-14.6-10.6h18l-14.6 10.6z" fill="none" stroke="${stroke}" stroke-width="1" stroke-linejoin="round"/>`;
  const top = c.arcano === 'maior' ? ROMAN(c.numero) : (['A','2','3','4','5','6','7','8','9','10','V','C','R','R'][c.numero - 1]);
  return `<svg viewBox="0 0 64 104" aria-hidden="true"><rect x="1.5" y="1.5" width="61" height="101" rx="7" fill="var(--bg)" stroke="${stroke}" stroke-width="1.2"/><rect x="6" y="6" width="52" height="92" rx="4" fill="none" stroke="var(--line)" stroke-width="1"/>
    <text x="32" y="20" text-anchor="middle" font-size="9" fill="${stroke}" font-family="var(--f-display)" letter-spacing="1">${top}</text>${sym}
    <circle cx="14" cy="86" r=".9" fill="var(--muted)"/><circle cx="50" cy="84" r=".9" fill="var(--muted)"/><circle cx="44" cy="90" r=".6" fill="var(--muted)"/><circle cx="20" cy="91" r=".6" fill="var(--muted)"/></svg>`;
}

/* =========================================================
   Navegação
   ========================================================= */
const VIEWS = {
  hoje:{t:'Hoje', i:'hoje'}, amanha:{t:'Amanhã', i:'amanha'}, agenda:{t:'Agenda', i:'agenda'}, projetos:{t:'Projetos', i:'projetos'}, metas:{t:'Metas', i:'metas'},
  financas:{t:'Finanças', i:'financas'}, quarto:{t:'Quarto', i:'quarto'}, livros:{t:'Livros', i:'livros'}, diario:{t:'Diário', i:'diario'}, revisao:{t:'Revisão', i:'revisao'},
  ajustes:{t:'Ajustes', i:'ajustes'}, mais:{t:'Mais', i:'mais'},
};
let view = 'hoje';
function renderNav() {
  const link = (k, cls = 'navlink') => `<a class="${cls}" href="#${k}" ${k === view ? 'aria-current="page"' : ''}>${ico(VIEWS[k].i)}<span>${VIEWS[k].t}</span></a>`;
  $('#sideNav').innerHTML = ['hoje','amanha','agenda','projetos','metas'].map(k => link(k)).join('') + '<div class="group label">Vida</div>' + ['financas','quarto','livros','diario','revisao'].map(k => link(k)).join('') + '<div class="group label">App</div>' + link('ajustes');
  const inMore = !['hoje','agenda','projetos','metas'].includes(view);
  $('#bottomNav').innerHTML = ['hoje','agenda','projetos','metas'].map(k => link(k, '')).join('') + `<a href="#mais" ${inMore ? 'aria-current="page"' : ''}>${ico('mais')}<span>Mais</span></a>`;
}
function route() { const h = location.hash.slice(1); view = VIEWS[h] ? h : 'hoje'; render(); window.scrollTo(0, 0); }
window.addEventListener('hashchange', route);

/* Rascunhos: texto digitado na página não se perde quando a tela atualiza */
const DRAFT = {};
const draftVal = (k, v) => k in DRAFT ? DRAFT[k] : (v ?? '');

function render() {
  renderNav(); renderSync();
  const v = $('#view');
  const act = document.activeElement && v.contains(document.activeElement) ? document.activeElement.id : null;
  const fn = {hoje: vHoje, amanha: vAmanha, agenda: vAgenda, projetos: vProjetos, metas: vMetas, financas: vFinancas, quarto: vQuarto, livros: vLivros, diario: vDiario, revisao: vRevisao, ajustes: vAjustes, mais: vMais}[view];
  v.innerHTML = fn();
  if (act) { const el = document.getElementById(act); if (el) { el.focus(); try { if (el.value && el.setSelectionRange) el.setSelectionRange(el.value.length, el.value.length); } catch (e) {} } }
}
const head = (t, sub, right = '') => `<div class="head"><div><h1>${t}</h1>${sub ? `<p class="sub muted">${sub}</p>` : ''}</div>${right}</div>`;
const emptyBox = (ic, t, p, btn = '') => `<div class="empty">${ico(ic)}<h3>${t}</h3><p>${p}</p>${btn}</div>`;

/* =========================================================
   Telas
   ========================================================= */
function vHoje() {
  const t = today(), d = new Date(), h = d.getHours();
  const saud = h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const pc = cfg('cfg-pmpe'); const dProva = pc.prova ? fromToday(pc.prova) : null;
  const card = TAROT.doDia(t);
  const prio = (get('n-' + t) || {}).prioridade;
  const evs = occurrences(t, t);
  const dl = deadlines(7);
  const quartoD = (cfg('cfg-quarto').itens || []).filter(i => i.f === 'd');
  const qDone = (get('q-d-' + t) || {}).done || {};
  const sunday = d.getDay() === 0;

  return head(saud, fmtDL(t), dProva != null && dProva >= 0 ? `<span class="chip accent">PMPE em ${dProva} ${dProva === 1 ? 'dia' : 'dias'}</span>` : '') +
  (prio ? `<div class="prio">${ico('metas')}<div><div class="label">Prioridade do dia</div><b>${esc(prio)}</b></div></div>` : '') +
  (sunday ? `<a class="notice tap" href="#revisao" style="text-decoration:none">Domingo: <b style="color:var(--accent)">faça a revisão da semana</b> em 5 minutos e planeje a próxima.</a>` :
   h >= 18 ? `<a class="notice tap" href="#amanha" style="text-decoration:none">${'Fim de dia: <b style="color:var(--accent)">dê uma olhada em amanhã</b> para ver se algo mudou.'}</a>` : '') +
  `<section class="panel tarot">${cardSvg(card)}<div><div class="label">Carta do dia</div><div class="nome">${esc(card.nome)}</div><div class="chaves">${esc(card.chaves)}${card.tema ? ' · ' + esc(card.tema) : ''}</div><p class="atencao"><b>Atenção:</b> ${esc(card.atencao)}</p></div></section>` +
  `<section class="section"><div class="section-h"><h2>Hábitos de hoje</h2><span class="muted small">um toque e pronto</span></div>${habitsTiles(t)}</section>` +
  pmpeCard(t) +
  `<section class="section"><div class="section-h"><h2>Na agenda hoje</h2><button class="btn sm" type="button" data-act="new" data-kind="evento" data-date="${t}">${ico('plus')} Compromisso</button></div>
    <div class="panel">${evs.length ? `<div class="list">${evs.map(o => eventRow(o, true)).join('')}</div>` : `<p class="muted">Nada marcado para hoje.</p>`}</div></section>` +
  (dl.length ? `<section class="section"><h2>Prazos próximos</h2><div class="panel"><div class="list">${dl.map(x => { const [w, c] = whenLabel(x.date); return `<div class="row tap" data-act="edit" data-kind="${x.kind}" data-id="${esc(x.id)}"><span class="dot" style="--dc:${aColor(x.area)};margin-top:7px"></span><div class="grow"><div class="title">${esc(x.title)}</div></div><span class="when ${c}">${w}</span></div>`; }).join('')}</div></div></section>` : '') +
  (quartoD.length ? `<section class="section"><div class="section-h"><h2>Quarto</h2><a class="btn sm ghost" href="#quarto">Semana</a></div><div class="panel"><div class="todo">${quartoD.map(i => `<label><input type="checkbox" data-act="quarto" data-scope="d" data-item="${esc(i.id)}" ${qDone[i.id] ? 'checked' : ''}><span class="${qDone[i.id] ? 'done' : ''}">${esc(i.t)}</span></label>`).join('')}</div></div></section>` : '');
}

function habitsTiles(t) {
  const c = cfg('cfg-habitos'), hd = habitDay(t);
  const m = monday(t);
  const tile = (key, ic, label, val, meta, unit, ctrl) => { const done = meta && val >= meta; return `<div class="habit ${done ? 'done' : ''}">
    <div class="top"><span class="label">${label}</span>${ico(ic, 'hi')}</div>
    <div class="val num">${val}<small> / ${meta} ${unit}</small></div>
    <div class="meter"><i style="width:${pct(val, meta)}%"></i></div>
    <div class="ctrl">${ctrl}</div></div>`; };
  const b = (k, d, l) => `<button class="btn sm" type="button" data-act="habit" data-k="${k}" data-d="${d}" aria-label="${k} ${l}">${l}</button>`;
  const tw = treinosSemana(m), metaT = num(c.treinoSemana) || 5;
  const dots = [...Array(7)].map((_, i) => { const d = addDays(m, i); return `<span class="${habitDay(d).treino ? 'on' : ''} ${d === t ? 'today' : ''}" title="${DIA[weekday(d)]}"></span>`; }).join('');
  return `<div class="habits">
    ${tile('agua', 'agua', 'Água', num(hd.agua), num(c.agua) || 8, 'copos', b('agua', -1, '−') + b('agua', 1, '+1'))}
    ${tile('refeicoes', 'comida', 'Comi bem', num(hd.refeicoes), num(c.refeicoes) || 4, 'refeições', b('refeicoes', -1, '−') + b('refeicoes', 1, '+1'))}
    ${tile('paginas', 'leitura', 'Leitura', num(hd.paginas), num(c.paginas) || 12, 'pág.', b('paginas', -5, '−5') + b('paginas', 5, '+5') + b('paginas', 10, '+10'))}
    <div class="habit ${hd.treino ? 'done' : ''}">
      <div class="top"><span class="label">Treino</span>${ico('treino', 'hi')}</div>
      <div class="val num">${tw}<small> / ${metaT} na semana</small></div>
      <div class="weekdots">${dots}</div>
      <div class="ctrl"><button class="btn sm ${hd.treino ? '' : 'primary'}" type="button" data-act="treino">${hd.treino ? 'Treinei ✓' : 'Treinei hoje'}</button></div>
    </div></div>`;
}

function pmpeCard(t) {
  const c = cfg('cfg-pmpe'); if (!c.prova || t > c.prova) return '';
  const wk = pmpeWeek(monday(t)), mt = studyMin(t), tgt = pmpeTargetMin(t), f = pmpePhase(t);
  const before = t < c.inicio;
  const b = (d, l) => `<button class="btn sm" type="button" data-act="estudo" data-d="${d}">${l}</button>`;
  return `<section class="section"><div class="section-h"><h2>Estudo para a PMPE</h2><span class="muted small">${before ? 'começa ' + fmtDL(c.inicio) : f ? 'fase: ' + f.min + ' a ' + f.ideal + 'h por dia útil' : 'fim de semana: estudar é opcional'}</span></div>
    <div class="panel" style="display:flex;flex-direction:column;gap:14px">
      <div class="stats"><div class="stat"><span class="label">Hoje</span><b class="num">${fmtMin(mt)}</b>${tgt ? `<span class="muted small">meta ${fmtMin(tgt)}</span>` : ''}</div>
      <div class="stat"><span class="label">Semana</span><b class="num">${fmtMin(wk.done)}</b>${wk.target ? `<span class="muted small">meta ${fmtMin(wk.target)} · ideal ${fmtMin(wk.ideal)}</span>` : ''}</div></div>
      ${wk.target ? `<div class="bar" style="--bc:var(--accent)"><i style="width:${pct(wk.done, wk.target)}%"></i></div>` : ''}
      <div class="btns">${b(-15, '−15min')}${b(15, '+15min')}${b(30, '+30min')}${b(60, '+1h')}</div>
    </div></section>`;
}

function eventRow(o, withTodo) {
  const e = o.ev, d = toDate(o.date), isT = o.date === today();
  const todo = (e.todo || []).filter(x => x.t);
  const doneN = todo.filter(x => x.done).length;
  return `<div class="row">
    <div class="datebox ${isT ? 'today' : ''}"><b class="num">${d.getDate()}</b><small>${MES[d.getMonth()]}</small></div>
    <div class="grow">
      <div class="tap" data-act="edit" data-kind="evento" data-id="${esc(e.id)}"><div class="title">${esc(e.titulo)}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:3px"><span class="muted small">${e.hora ? esc(e.hora) + (e.fim ? '–' + esc(e.fim) : '') : 'dia todo'}</span>${aChip(e.area)}${todo.length ? `<span class="muted small num">${doneN}/${todo.length} feito</span>` : ''}</div></div>
      ${withTodo && todo.length ? `<div class="todo">${(e.todo || []).map((x, i) => x.t ? `<label><input type="checkbox" data-act="evtodo" data-id="${esc(e.id)}" data-i="${i}" ${x.done ? 'checked' : ''}><span class="${x.done ? 'done' : ''}">${esc(x.t)}</span></label>` : '').join('')}</div>` : ''}
    </div>
    <a class="btn icon ghost" href="${esc(gcalUrl(e, o.date))}" target="_blank" rel="noopener" title="Mandar para o Google Agenda" aria-label="Mandar para o Google Agenda">${ico('gcal')}</a>
  </div>`;
}

function vAmanha() {
  const t = addDays(today(), 1);
  const evs = occurrences(t, t);
  const dl = deadlines(3).filter(x => x.date >= t);
  const n = get('n-' + t) || {};
  const pm = pmpeTargetMin(t);
  return head('Amanhã', fmtDL(t), `<button class="btn primary" type="button" data-act="new" data-kind="evento" data-date="${t}">${ico('plus')} Para amanhã</button>`) +
  `<section class="panel section"><label class="field"><span>A única coisa que precisa acontecer amanhã</span>
    <input type="text" id="prioAmanha" data-draft="prio-${t}" value="${esc(draftVal('prio-' + t, n.prioridade))}" placeholder="Ex.: estudar 3h de português para a PMPE"></label>
    <div><button class="btn sm" type="button" data-act="save-prio" data-date="${t}">Salvar prioridade</button></div></section>` +
  `<section class="section"><h2>Compromissos</h2><div class="panel">${evs.length ? `<div class="list">${evs.map(o => eventRow(o, true)).join('')}</div>` : `<p class="muted">Nada marcado. Que tal reservar um horário de estudo?</p>`}</div></section>` +
  (pm ? `<div class="notice">Plano PMPE para amanhã: <b style="color:var(--fg)">${fmtMin(pm)}</b> de estudo, no mínimo.</div>` : '') +
  (dl.length ? `<section class="section"><h2>Prazos nos próximos dias</h2><div class="panel"><div class="list">${dl.map(x => { const [w, c] = whenLabel(x.date); return `<div class="row tap" data-act="edit" data-kind="${x.kind}" data-id="${esc(x.id)}"><div class="grow"><div class="title">${esc(x.title)}</div></div><span class="when ${c}">${w}</span></div>`; }).join('')}</div></div></section>` : '');
}

let agendaPast = false;
function vAgenda() {
  const t = today();
  const from = agendaPast ? addDays(t, -60) : t, to = addDays(t, 90);
  const occ = occurrences(from, to);
  const groups = {};
  occ.forEach(o => { (groups[o.date] = groups[o.date] || []).push(o); });
  const keys = Object.keys(groups).sort();
  return head('Agenda', 'Cada compromisso com o que fazer de fato. O ícone de calendário manda tudo para o Google Agenda, com alerta.', `<button class="btn primary" type="button" data-act="new" data-kind="evento">${ico('plus')} Compromisso</button>`) +
  `<div class="btns"><button class="btn sm ${agendaPast ? '' : 'ghost'}" type="button" data-act="agenda-past">${agendaPast ? 'Esconder passados' : 'Mostrar passados'}</button></div>` +
  (keys.length ? keys.map(k => { const dd = fromToday(k); const lbl = dd === 0 ? 'Hoje' : dd === 1 ? 'Amanhã' : fmtDL(k); return `<section class="day-group"><div class="day-label">${esc(lbl)}${dd > 1 ? ` <span class="muted small" style="font-family:var(--f-body)">em ${dd} dias</span>` : ''}</div><div class="panel"><div class="list">${groups[k].map(o => eventRow(o, dd >= 0 && dd <= 1)).join('')}</div></div></section>`; }).join('')
    : `<div class="panel">${emptyBox('agenda', 'Agenda livre', 'Nenhum compromisso nos próximos 3 meses.')}</div>`);
}

const STATUS = {ativo: 'Em andamento', pausado: 'Pausado', ideia: 'Ideia', concluido: 'Concluído'};
function vProjetos() {
  const ps = list('projeto');
  const order = ['ativo', 'pausado', 'ideia', 'concluido'];
  return head('Projetos', 'O que tem começo, meio e fim.', `<button class="btn primary" type="button" data-act="new" data-kind="projeto">${ico('plus')} Projeto</button>`) +
  order.map(s => { const items = ps.filter(p => (p.status || 'ativo') === s).sort((a, b) => (a.prazo || '9').localeCompare(b.prazo || '9')); if (!items.length) return '';
    return `<section class="section"><div class="section-h"><h2>${STATUS[s]}</h2><span class="muted small num">${items.length}</span></div><div class="grid2">${items.map(projCard).join('')}</div></section>`; }).join('') ||
  `<div class="panel">${emptyBox('projetos', 'Nenhum projeto', 'Crie o primeiro para começar.')}</div>`;
}
function projCard(p) {
  const tasks = (p.tarefas || []).filter(x => x.t); const dn = tasks.filter(x => x.done).length;
  const c = p.contador;
  const tag = p.status === 'pausado' && p.pausaAte ? `<span class="chip mil">volta ${fmtD(p.pausaAte)}</span>` : p.prazo && p.status !== 'concluido' ? (() => { const [w, k] = whenLabel(p.prazo); return `<span class="when ${k}">prazo ${w}</span>`; })() : '';
  const open = (p.tarefas || []).map((x, i) => [x, i]).filter(([x]) => x.t && !x.done).slice(0, 3);
  return `<article class="panel pcard" style="--dc:${aColor(p.area)}">
    <div class="t"><div class="tap" data-act="edit" data-kind="projeto" data-id="${esc(p.id)}" style="min-width:0"><div class="title">${esc(p.titulo)}</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;align-items:center">${aChip(p.area)}${tag}</div></div>
    <button class="btn sm ghost" type="button" data-act="edit" data-kind="projeto" data-id="${esc(p.id)}">Abrir</button></div>
    ${c && num(c.meta) ? `<div class="counter"><b class="num">${num(c.atual)}</b><span class="muted">/ ${num(c.meta)} ${esc(c.unid || '')}</span><span style="flex:1"></span>
      <button class="btn sm" type="button" data-act="count" data-id="${esc(p.id)}" data-d="-1">−1</button><button class="btn sm" type="button" data-act="count" data-id="${esc(p.id)}" data-d="1">+1</button><button class="btn sm" type="button" data-act="count" data-id="${esc(p.id)}" data-d="5">+5</button></div>
      <div class="bar" style="--bc:${aColor(p.area)}"><i style="width:${pct(num(c.atual), num(c.meta))}%"></i></div>` : ''}
    ${tasks.length ? `<div><div class="muted small num" style="margin-bottom:2px">${dn} de ${tasks.length} tarefas</div><div class="todo">${open.map(([x, i]) => `<label><input type="checkbox" data-act="ptask" data-id="${esc(p.id)}" data-i="${i}"><span>${esc(x.t)}</span></label>`).join('')}</div></div>` : ''}
  </article>`;
}

function vMetas() {
  const gs = list('meta');
  const autoOrder = {treino: 0, pmpe: 1, ic: 2, dividas: 3, livros: 4};
  gs.sort((a, b) => (a.auto ? autoOrder[a.auto] : 10) - (b.auto ? autoOrder[b.auto] : 10) || String(a.titulo).localeCompare(b.titulo));
  return head('Metas', 'Tudo em números. As metas com <span class="chip mil">automática</span> se atualizam sozinhas com o que você marca no app.', `<button class="btn primary" type="button" data-act="new" data-kind="meta">${ico('plus')} Meta</button>`) +
  `<section class="panel">${gs.length ? gs.map(g => { const v = goalValue(g); const p = pct(v.atual, v.alvo);
    const nums = v.money ? `${money(v.atual)} <span class="muted small">de ${money(v.alvo)}</span>` : `${String(v.atual).replace('.', ',')} <span class="muted small">/ ${v.alvo} ${esc(v.unid)}</span>`;
    return `<div class="goal tap" data-act="edit" data-kind="meta" data-id="${esc(g.id)}">
      <div class="t"><div style="min-width:0"><div class="title">${esc(g.titulo)}</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;align-items:center">${aChip(g.area)}${g.auto ? '<span class="chip mil">automática</span>' : ''}${p >= 100 && v.alvo ? '<span class="chip accent">batida</span>' : ''}${g.prazo && !g.auto ? `<span class="muted small">até ${fmtD(g.prazo)}</span>` : ''}</div></div>
      <div class="nums num">${nums}</div></div>
      <div class="bar" style="--bc:${aColor(g.area)}"><i style="width:${p}%"></i></div>
      ${v.extra ? `<span class="muted small">${esc(v.extra)}</span>` : ''}
    </div>`; }).join('') : emptyBox('metas', 'Nenhuma meta', 'Crie uma meta com um número para acompanhar.')}</section>`;
}

function vFinancas() {
  const ds = debtsSorted(); const met = cfg('cfg-fin').metodo || 'avalanche';
  const tot = ds.reduce((s, d) => s + num(d.saldo), 0), rest = ds.reduce((s, d) => s + debtRest(d), 0);
  const parcelas = ds.filter(d => debtRest(d) > 0).reduce((s, d) => s + num(d.parcela), 0);
  const firstOpen = ds.find(d => debtRest(d) > 0);
  return head('Finanças', 'Primeiro passo: enxergar o tamanho real das dívidas. Depois, uma ordem clara para quitar.', `<button class="btn primary" type="button" data-act="new" data-kind="divida">${ico('plus')} Dívida</button>`) +
  `<section class="panel" style="display:flex;flex-direction:column;gap:14px">
    <div class="stats"><div class="stat"><span class="label">Falta pagar</span><b class="num">${money(rest)}</b></div><div class="stat"><span class="label">Já pago</span><b class="num" style="color:var(--good)">${money(tot - rest)}</b></div><div class="stat"><span class="label">Parcelas por mês</span><b class="num">${money(parcelas)}</b></div></div>
    ${tot ? `<div class="bar" style="--bc:var(--good)"><i style="width:${pct(tot - rest, tot)}%"></i></div>` : ''}
  </section>
  <section class="section"><div class="section-h"><h2>Ordem para quitar</h2>
    <div class="seg" role="group" aria-label="Método"><button type="button" data-act="metodo" data-m="avalanche" aria-pressed="${met === 'avalanche'}">Maiores juros</button><button type="button" data-act="metodo" data-m="bola" aria-pressed="${met === 'bola'}">Menores valores</button></div></div>
    <p class="muted small">${met === 'avalanche' ? 'Paga o mínimo em todas e coloca todo dinheiro extra na dívida de juros mais altos. É o jeito que mais economiza.' : 'Paga o mínimo em todas e coloca todo dinheiro extra na menor dívida. Cada uma quitada dá ânimo para a próxima.'}</p>
    <div class="panel">${ds.length ? `<div class="list">${ds.map((d, i) => { const r = debtRest(d); const q = r <= 0; return `<div class="row tap" data-act="edit" data-kind="divida" data-id="${esc(d.id)}">
        <div class="datebox"><b class="num">${q ? '✓' : i + 1}</b><small>${q ? 'quitada' : 'ordem'}</small></div>
        <div class="grow"><div class="title">${esc(d.credor)}${d === firstOpen ? ' <span class="chip accent">foque aqui</span>' : ''}</div>
          <div class="muted small">${num(d.juros) ? String(d.juros).replace('.', ',') + '% ao mês · ' : ''}${num(d.parcela) ? 'parcela ' + money(d.parcela) : ''}${d.venc ? ' · vence dia ' + esc(d.venc) : ''}</div>
          <div class="bar" style="--bc:var(--good);height:5px;margin-top:6px"><i style="width:${pct(num(d.saldo) - r, num(d.saldo))}%"></i></div></div>
        <div class="num" style="text-align:right;font-family:var(--f-display)">${money(r)}<div class="muted small">de ${money(d.saldo)}</div></div></div>`; }).join('')}</div>`
      : emptyBox('financas', 'Liste cada dívida', 'Cartão, empréstimo, crediário, cheque especial, dinheiro emprestado de alguém… Coloque o valor total de hoje, a parcela e os juros, se souber.', `<button class="btn primary" type="button" data-act="new" data-kind="divida">Adicionar a primeira</button>`)}</div></section>`;
}

function vQuarto() {
  const t = today(), m = monday(t);
  const its = cfg('cfg-quarto').itens || [];
  const dDone = (get('q-d-' + t) || {}).done || {}, wDone = (get('q-w-' + m) || {}).done || {};
  const sec = (f, title, done, scope) => { const xs = its.filter(i => i.f === f); return `<section class="section"><div class="section-h"><h2>${title}</h2><span class="muted small num">${xs.filter(i => done[i.id]).length}/${xs.length}</span></div><div class="panel"><div class="todo">${xs.map(i => `<label><input type="checkbox" data-act="quarto" data-scope="${scope}" data-item="${esc(i.id)}" ${done[i.id] ? 'checked' : ''}><span class="${done[i.id] ? 'done' : ''}">${esc(i.t)}</span></label>`).join('') || '<span class="muted">Nada aqui.</span>'}</div></div></section>`; };
  return head('Quarto', 'Tarefas rápidas: as diárias zeram todo dia, as semanais toda segunda.') + sec('d', 'Todo dia', dDone, 'd') + sec('s', 'Esta semana', wDone, 's') +
  `<section class="section"><h2>Editar a lista</h2><div class="panel" style="display:flex;flex-direction:column;gap:10px">
    ${its.map(i => `<div style="display:flex;gap:8px;align-items:center"><span class="grow" style="flex:1">${esc(i.t)} <span class="muted small">· ${i.f === 'd' ? 'diária' : 'semanal'}</span></span><button class="btn sm ghost danger" type="button" data-act="quarto-del" data-item="${esc(i.id)}">Remover</button></div>`).join('')}
    <div class="frow"><input type="text" id="qNew" data-draft="qnew" value="${esc(draftVal('qnew'))}" placeholder="Nova tarefa"><select id="qNewF"><option value="d">Todo dia</option><option value="s">Toda semana</option></select></div>
    <div><button class="btn sm" type="button" data-act="quarto-add">Adicionar</button></div></div></section>`;
}

function vLivros() {
  const ls = list('livro');
  const lendo = ls.filter(l => l.status === 'lendo'), lidos = ls.filter(l => l.status === 'lido').sort((a, b) => (b.fim || '').localeCompare(a.fim || '')), quero = ls.filter(l => l.status === 'quero');
  const n27 = lidos.filter(l => (l.fim || '').startsWith('2027')).length;
  const t = today(); let pagSem = 0; for (let i = 0; i < 7; i++) pagSem += num(habitDay(addDays(t, -i)).paginas);
  const row = l => `<div class="row tap" data-act="edit" data-kind="livro" data-id="${esc(l.id)}">${ico('leitura')}<div class="grow"><div class="title">${esc(l.titulo)}</div><div class="muted small">${esc(l.autor || '')}${l.fim ? ' · terminado em ' + fmtD(l.fim) : ''}</div></div></div>`;
  return head('Livros', 'Meta: 1 livro por mês em 2027.', `<button class="btn primary" type="button" data-act="new" data-kind="livro">${ico('plus')} Livro</button>`) +
  `<section class="panel"><div class="stats"><div class="stat"><span class="label">Lidos em 2027</span><b class="num">${n27}<span class="muted small"> / 12</span></b></div><div class="stat"><span class="label">Páginas · 7 dias</span><b class="num">${pagSem}</b></div></div></section>` +
  [['Lendo agora', lendo], ['Quero ler', quero], ['Lidos', lidos]].map(([t2, xs]) => xs.length ? `<section class="section"><h2>${t2}</h2><div class="panel"><div class="list">${xs.map(row).join('')}</div></div></section>` : '').join('') +
  (!ls.length ? `<div class="panel">${emptyBox('livros', 'Sua estante está vazia', 'Adicione o livro que você está lendo ou quer ler.')}</div>` : '');
}

function vDiario() {
  const es = list('diario').sort((a, b) => (b.data || '').localeCompare(a.data || '') || (b.criado || 0) - (a.criado || 0));
  return head('Diário', 'Escreva quando der vontade. Não tem cobrança nem sequência de dias.') +
  `<section class="panel section"><textarea id="dTxt" data-draft="diario" placeholder="Uma conquista, um aprendizado, um desabafo…">${esc(draftVal('diario'))}</textarea><div><button class="btn primary" type="button" data-act="diario-save">Guardar</button></div></section>` +
  (es.length ? `<section class="panel"><div class="list">${es.map(e => { const d = toDate(e.data || today()); return `<div class="row tap" data-act="edit" data-kind="diario" data-id="${esc(e.id)}"><div class="datebox"><b class="num">${d.getDate()}</b><small>${MES[d.getMonth()]}</small></div><p class="grow" style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(e.texto)}</p></div>`; }).join('')}</div></section>` : '');
}

const QUESTOES = [
  ['q1', 'O que deu certo nesta semana?'],
  ['q2', 'O que travou ou ficou para trás?'],
  ['q3', 'O que eu aprendi, sobre mim ou nos estudos?'],
  ['q4', 'Qual é a prioridade nº 1 da próxima semana?'],
  ['q5', 'O que preciso colocar na agenda, com detalhes?'],
];
let revWeek = null;
function vRevisao() {
  const t = today();
  if (!revWeek) revWeek = monday(t);
  const m = revWeek, end = addDays(m, 6);
  const r = get('r-' + m) || {};
  const ans = r.respostas || {};
  const c = cfg('cfg-habitos');
  let agua = 0, ref = 0, pag = 0, dias = 0;
  for (let i = 0; i < 7; i++) { const d = addDays(m, i); if (d > t) break; dias++; const h = habitDay(d); agua += num(h.agua); ref += num(h.refeicoes); pag += num(h.paginas); }
  const wk = pmpeWeek(m), tr = treinosSemana(m);
  const its = cfg('cfg-quarto').itens || [], wDone = (get('q-w-' + m) || {}).done || {};
  const sem = its.filter(i => i.f === 's');
  const pagos = list('divida').reduce((s, d) => s + (d.pagamentos || []).filter(p => p.d >= m && p.d <= end).reduce((a, p) => a + num(p.v), 0), 0);
  const past = list('revisao').filter(x => x.semana !== m).sort((a, b) => b.semana.localeCompare(a.semana)).slice(0, 8);
  const st = (l, v, sub) => `<div class="stat"><span class="label">${l}</span><b class="num">${v}</b>${sub ? `<span class="muted small">${sub}</span>` : ''}</div>`;
  return head('Revisão da semana', `${fmtD(m)} a ${fmtD(end)}`, `<div class="btns"><button class="btn sm" type="button" data-act="rev-week" data-d="-7" aria-label="Semana anterior">‹</button><button class="btn sm" type="button" data-act="rev-week" data-d="0">Esta</button><button class="btn sm" type="button" data-act="rev-week" data-d="7" aria-label="Próxima semana">›</button></div>`) +
  `<section class="panel"><div class="stats" style="row-gap:16px">
    ${st('Treinos', tr + '/' + (num(c.treinoSemana) || 5))}
    ${wk.target || wk.done ? st('Estudo PMPE', fmtMin(wk.done), wk.target ? 'meta ' + fmtMin(wk.target) : '') : ''}
    ${st('Água', dias ? (agua / dias).toFixed(1).replace('.', ',') : '–', 'copos por dia')}
    ${st('Comi bem', dias ? (ref / dias).toFixed(1).replace('.', ',') : '–', 'refeições por dia')}
    ${st('Leitura', pag, 'páginas')}
    ${sem.length ? st('Quarto', sem.filter(i => wDone[i.id]).length + '/' + sem.length, 'tarefas semanais') : ''}
    ${pagos ? st('Dívidas pagas', money(pagos)) : ''}
  </div></section>
  <section class="panel section">${QUESTOES.map(([k, q]) => `<label class="field"><span style="color:var(--fg);font-size:.95rem">${q}</span><textarea id="rev_${k}" data-draft="rev-${m}-${k}" rows="2" style="min-height:56px">${esc(draftVal('rev-' + m + '-' + k, ans[k]))}</textarea></label>`).join('')}
    <div class="btns"><button class="btn primary" type="button" data-act="rev-save">Salvar revisão</button><button class="btn" type="button" data-act="new" data-kind="evento" data-date="${addDays(m, 7)}">${ico('plus')} Agendar algo</button></div>
    ${r.salvoEm ? `<span class="muted small">Salva em ${fmtD(r.salvoEm)}</span>` : ''}</section>` +
  (past.length ? `<section class="section"><h2>Revisões anteriores</h2><div class="panel"><div class="list">${past.map(p => `<div class="row tap" data-act="rev-open" data-m="${esc(p.semana)}"><div class="grow"><div class="title">Semana de ${fmtD(p.semana)}</div><div class="muted small" style="overflow-wrap:anywhere">${esc((p.respostas || {}).q4 ? 'Prioridade: ' + p.respostas.q4 : (p.respostas || {}).q1 || '')}</div></div></div>`).join('')}</div></div></section>` : '');
}

let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (view === 'mais' || view === 'ajustes') render(); });
function vMais() {
  return head('Mais') + `<div class="morelinks">${['amanha','financas','quarto','livros','diario','revisao','ajustes'].map(k => `<a href="#${k}">${ico(VIEWS[k].i)}<span>${VIEWS[k].t}</span></a>`).join('')}</div>` +
  (installEvt ? `<div class="notice">Este app pode ser instalado neste aparelho. <button class="btn sm primary" type="button" data-act="install">Instalar</button></div>` : '');
}

function vAjustes() {
  const c = cfg('cfg-habitos'), pc = cfg('cfg-pmpe');
  let tema = 'escuro'; try { tema = localStorage.getItem('bussola.tema') || 'escuro'; } catch (e) {}
  const syncBox = !sb ? `<p class="muted">A sincronização ainda não foi configurada neste app. Siga o passo a passo do arquivo <b>COMO-INSTALAR.md</b> (preencha o <b>config.js</b>). Enquanto isso, tudo fica salvo neste aparelho.</p>`
    : session ? `<p>Conectado como <b>${esc(session.user.email)}</b>.</p><p class="muted small">${syncState === 'error' ? 'Não consegui sincronizar agora: ' + esc(lastError) : DB.lastSyncAt ? 'Última sincronização: ' + new Date(DB.lastSyncAt).toLocaleString('pt-BR') : ''}</p><div class="btns"><button class="btn" type="button" data-act="sync">Sincronizar agora</button><button class="btn ghost" type="button" data-act="logout">Sair</button></div>`
    : `<p class="muted">Entre com o mesmo e-mail e senha no celular e no notebook para os dados aparecerem nos dois.</p>
      <div class="frow"><label class="field"><span>E-mail</span><input type="email" id="lgEmail" autocomplete="email"></label><label class="field"><span>Senha</span><input type="password" id="lgPass" autocomplete="current-password"></label></div>
      <div class="btns"><button class="btn primary" type="button" data-act="login">Entrar</button><button class="btn" type="button" data-act="signup">Criar conta</button></div>`;
  const n = (id, label, val, step = 1) => `<label class="field"><span>${label}</span><input type="number" id="${id}" value="${esc(val)}" min="0" step="${step}" data-cfg="${id}"></label>`;
  return head('Ajustes') +
  `<section class="section"><h2>Sincronização</h2><div class="panel section">${syncBox}</div></section>` +
  `<section class="section"><h2>Aparência</h2><div class="panel"><div class="seg" role="group" aria-label="Tema">${[['escuro','Escuro'],['sistema','Igual ao celular'],['claro','Claro']].map(([k, l]) => `<button type="button" data-act="tema" data-t="${k}" aria-pressed="${tema === k}">${l}</button>`).join('')}</div></div></section>` +
  (installEvt ? `<section class="section"><h2>Instalar</h2><div class="panel"><button class="btn primary" type="button" data-act="install">Instalar a Bússola neste aparelho</button></div></section>` : '') +
  `<section class="section"><h2>Metas dos hábitos</h2><div class="panel"><div class="frow">${n('agua', 'Copos de água por dia', c.agua)}${n('refeicoes', 'Refeições boas por dia', c.refeicoes)}${n('paginas', 'Páginas por dia', c.paginas)}${n('treinoSemana', 'Treinos por semana', c.treinoSemana)}</div></div></section>` +
  `<section class="section"><h2>Plano de estudo da PMPE</h2><div class="panel section">
    <div class="frow"><label class="field"><span>Começo</span><input type="date" id="pmIni" value="${esc(pc.inicio)}" data-pm="inicio"></label><label class="field"><span>Dia da prova</span><input type="date" id="pmProva" value="${esc(pc.prova)}" data-pm="prova"></label></div>
    ${(pc.fases || []).map((f, i) => `<div class="frow"><label class="field"><span>Fase ${i + 1} até</span><input type="date" id="pmF${i}a" value="${esc(f.ate)}" data-fase="${i}" data-f="ate"></label><label class="field"><span>Mínimo (h/dia útil)</span><input type="number" id="pmF${i}m" value="${esc(f.min)}" step="0.5" min="0" data-fase="${i}" data-f="min"></label><label class="field"><span>Ideal (h/dia útil)</span><input type="number" id="pmF${i}i" value="${esc(f.ideal)}" step="0.5" min="0" data-fase="${i}" data-f="ideal"></label></div>`).join('')}
    <p class="muted small">De segunda a sexta. Fim de semana fica livre no plano, mas o que você estudar conta.</p></div></section>` +
  `<section class="section"><h2>Áreas da vida</h2><div class="panel section">${areas().map(a => `<label class="field"><span><span class="dot" style="--dc:${aColor(a.id)};display:inline-block;margin-right:6px"></span>Nome</span><input type="text" id="ar-${esc(a.id)}" value="${esc(a.nome)}" data-area="${esc(a.id)}"></label>`).join('')}</div></section>` +
  `<section class="section"><h2>Backup</h2><div class="panel section"><p class="muted small">Uma cópia de tudo em um arquivo, para guardar ou levar para outro aparelho.</p>
    <div class="btns"><button class="btn" type="button" data-act="export">Baixar backup</button><label class="btn" for="impFile">Restaurar de um arquivo</label><input type="file" id="impFile" accept="application/json,.json" hidden></div></div></section>`;
}

/* =========================================================
   Formulários
   ========================================================= */
const F = (k, label, type, o = {}) => Object.assign({k, label, type}, o);
const FORMS = {
  evento: {t: 'compromisso', fields: [F('titulo', 'O quê', 'text', {req: 1, ph: 'Ex.: Aula de fisiologia, plantão, consulta'}), [F('data', 'Data', 'date', {req: 1}), F('hora', 'Começa', 'time'), F('fim', 'Termina', 'time')], F('area', 'Área', 'area'), F('todo', 'O que fazer de fato', 'tasks', {ph: 'Ex.: levar jaleco, revisar capítulo 3'}), F('notas', 'Detalhes', 'textarea', {ph: 'Local, sala, material, links…'}), F('anual', 'Repete todo ano (aniversários, datas fixas)', 'check')]},
  projeto: {t: 'projeto', fields: [F('titulo', 'Nome do projeto', 'text', {req: 1}), [F('area', 'Área', 'area'), F('status', 'Situação', 'select', {opts: Object.entries(STATUS)})], [F('prazo', 'Prazo', 'date'), F('pausaAte', 'Pausado até', 'date')], [F('contador.atual', 'Contador: atual', 'number'), F('contador.meta', 'Contador: alvo', 'number'), F('contador.unid', 'Unidade', 'text', {ph: 'participantes'})], F('tarefas', 'Tarefas', 'tasks'), F('notas', 'Notas', 'textarea')]},
  meta: {t: 'meta', fields: [F('titulo', 'Meta', 'text', {req: 1, ph: 'Ex.: Juntar R$ 1.000 de reserva'}), F('area', 'Área', 'area'), [F('atual', 'Valor atual', 'number', {manual: 1}), F('alvo', 'Alvo', 'number'), F('unid', 'Unidade', 'text', {manual: 1, ph: 'livros, kg, R$'})], F('prazo', 'Prazo', 'date', {manual: 1}), F('notas', 'Por que importa / como vou fazer', 'textarea')]},
  livro: {t: 'livro', fields: [F('titulo', 'Título', 'text', {req: 1}), F('autor', 'Autor(a)', 'text'), [F('status', 'Situação', 'select', {opts: [['lendo', 'Lendo'], ['quero', 'Quero ler'], ['lido', 'Lido']]}), F('fim', 'Terminei em', 'date')]]},
  divida: {t: 'dívida', fields: [F('credor', 'Com quem / o quê', 'text', {req: 1, ph: 'Ex.: Cartão Nubank, empréstimo, crediário'}), [F('saldo', 'Valor total devido (R$)', 'number', {step: '0.01', req: 1}), F('parcela', 'Parcela mensal (R$)', 'number', {step: '0.01'})], [F('juros', 'Juros (% ao mês)', 'number', {step: '0.01'}), F('venc', 'Vence todo dia', 'number')], F('pagamentos', 'Pagamentos feitos', 'payments'), F('obs', 'Observações', 'textarea')]},
  diario: {t: 'registro', fields: [F('data', 'Data', 'date', {req: 1}), F('texto', 'Texto', 'textarea', {req: 1})]},
};
let editing = null;
const getPath = (o, p) => p.split('.').reduce((a, k) => a == null ? a : a[k], o);
function setPath(o, p, v) { const ks = p.split('.'); let a = o; ks.slice(0, -1).forEach(k => { a[k] = a[k] && typeof a[k] === 'object' ? a[k] : {}; a = a[k]; }); a[ks[ks.length - 1]] = v; }

function openForm(kind, id, preset) {
  const spec = FORMS[kind]; const item = id ? get(id) : null;
  if (id && !item) return;
  const v = JSON.parse(JSON.stringify(Object.assign({}, preset || {}, item || {})));
  if (!item) {
    if (kind === 'evento' && !v.data) v.data = today();
    if (kind === 'diario') v.data = today();
    if (kind === 'projeto') v.status = 'ativo';
    if (kind === 'livro') v.status = 'lendo';
  }
  const isAuto = kind === 'meta' && v.auto;
  editing = {kind, id: id || null, lists: {todo: v.todo || [], tarefas: v.tarefas || [], pagamentos: v.pagamentos || []}, base: v};
  const field = f => {
    if (isAuto && (f.manual || (f.k === 'alvo' && v.auto !== 'livros'))) return '';
    const val = getPath(v, f.k), fid = 'f_' + f.k.replace('.', '_');
    if (f.type === 'textarea') return `<label class="field"><span>${f.label}</span><textarea id="${fid}" ${f.req ? 'required' : ''} placeholder="${esc(f.ph || '')}">${esc(val)}</textarea></label>`;
    if (f.type === 'area') return `<label class="field"><span>${f.label}</span><select id="${fid}"><option value="">Sem área</option>${areas().map(a => `<option value="${esc(a.id)}" ${a.id === val ? 'selected' : ''}>${esc(a.nome)}</option>`).join('')}</select></label>`;
    if (f.type === 'select') return `<label class="field"><span>${f.label}</span><select id="${fid}">${f.opts.map(([k, l]) => `<option value="${k}" ${k === val ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
    if (f.type === 'check') return `<label class="check"><input type="checkbox" id="${fid}" ${val ? 'checked' : ''}> ${f.label}</label>`;
    if (f.type === 'tasks') return `<div class="field"><span>${f.label}</span><div class="taskedit" id="lst_${f.k}" data-ph="${esc(f.ph || 'Descreva')}"></div><button class="btn sm" type="button" data-act="lst-add" data-l="${f.k}" style="align-self:flex-start">${ico('plus')} Item</button></div>`;
    if (f.type === 'payments') return `<div class="field"><span>${f.label}</span><div class="taskedit" id="lst_pagamentos"></div><button class="btn sm" type="button" data-act="lst-add" data-l="pagamentos" style="align-self:flex-start">${ico('plus')} Registrar pagamento</button></div>`;
    return `<label class="field"><span>${f.label}</span><input type="${f.type}" id="${fid}" value="${esc(val)}" ${f.type === 'number' ? `step="${f.step || 'any'}"` : ''} ${f.req ? 'required' : ''} placeholder="${esc(f.ph || '')}"></label>`;
  };
  const body = spec.fields.map(f => Array.isArray(f) ? `<div class="frow">${f.map(field).join('')}</div>` : field(f)).join('');
  const gbtn = kind === 'evento' ? `<button class="btn" type="button" data-act="gcal-form">${ico('gcal')} Google Agenda</button>` : '';
  $('#dlgForm').innerHTML = `<h2>${item ? 'Editar' : 'Novo'} ${spec.t}</h2>${isAuto ? '<p class="muted small">Esta meta é automática: o progresso vem do que você marca no app.</p>' : ''}${body}
    <div class="dlg-foot"><div class="btns">${item ? `<button class="btn ghost danger" type="button" data-act="del">Excluir</button>` : ''}${gbtn}</div>
    <div class="btns"><button class="btn" type="button" data-act="close">Cancelar</button><button class="btn primary" type="submit">Salvar</button></div></div>`;
  ['todo', 'tarefas', 'pagamentos'].forEach(renderList);
  const dlg = $('#dlg'); if (!dlg.open) dlg.showModal();
  if (!item) { const fi = $('#dlgForm input[type=text], #dlgForm textarea'); if (fi) fi.focus(); }
}
function renderList(l) {
  const box = document.getElementById('lst_' + l); if (!box) return;
  const arr = editing.lists[l];
  if (l === 'pagamentos') {
    box.innerHTML = arr.map((p, i) => `<div class="it"><input type="date" value="${esc(p.d)}" data-li="${i}" data-lf="d" data-l="pagamentos" aria-label="Data"><input type="number" step="0.01" value="${esc(p.v)}" data-li="${i}" data-lf="v" data-l="pagamentos" placeholder="R$" aria-label="Valor"><button class="btn sm ghost" type="button" data-act="lst-del" data-l="pagamentos" data-i="${i}" aria-label="Remover">✕</button></div>`).join('') || '<span class="muted small">Nenhum pagamento registrado.</span>';
    return;
  }
  box.innerHTML = arr.map((t, i) => `<div class="it"><input type="checkbox" ${t.done ? 'checked' : ''} data-li="${i}" data-lf="done" data-l="${l}" aria-label="Feito"><input type="text" id="li_${l}_${i}" value="${esc(t.t)}" data-li="${i}" data-lf="t" data-l="${l}" placeholder="${esc(box.dataset.ph)}"><button class="btn sm ghost" type="button" data-act="lst-del" data-l="${l}" data-i="${i}" aria-label="Remover">✕</button></div>`).join('') || '<span class="muted small">Nada ainda.</span>';
}
function readForm() {
  const {kind, base} = editing; const out = JSON.parse(JSON.stringify(base));
  const all = FORMS[kind].fields.flat();
  all.forEach(f => {
    if (f.type === 'tasks') { out[f.k] = editing.lists[f.k].filter(t => (t.t || '').trim()).map(t => ({t: t.t.trim(), done: !!t.done})); return; }
    if (f.type === 'payments') { out.pagamentos = editing.lists.pagamentos.filter(p => num(p.v)).map(p => ({d: p.d || today(), v: num(p.v)})); return; }
    const el = document.getElementById('f_' + f.k.replace('.', '_')); if (!el) return;
    let val = f.type === 'check' ? el.checked : f.type === 'number' ? (el.value === '' ? null : Number(el.value)) : el.value.trim();
    setPath(out, f.k, val);
  });
  if (kind === 'projeto' && out.contador && !num(out.contador.meta)) delete out.contador;
  if (kind === 'livro' && out.status === 'lido' && !out.fim) out.fim = today();
  return out;
}
$('#dlgForm').addEventListener('submit', e => {
  e.preventDefault(); if (!editing) return;
  const data = readForm();
  if (editing.kind === 'diario' && !editing.id) data.criado = Date.now();
  put(editing.kind, editing.id || uid(editing.kind[0]), data);
  $('#dlg').close(); toast('Salvo');
});
$('#dlgForm').addEventListener('input', e => {
  const t = e.target; if (t.dataset.l == null || t.dataset.li == null) return;
  const it = editing.lists[t.dataset.l][+t.dataset.li]; if (!it) return;
  it[t.dataset.lf] = t.type === 'checkbox' ? t.checked : t.value;
});
$('#dlgForm').addEventListener('change', e => { const t = e.target; if (t.type === 'checkbox' && t.dataset.l) editing.lists[t.dataset.l][+t.dataset.li].done = t.checked; });

/* =========================================================
   Ações
   ========================================================= */
function toggleIn(arrId, kind, i) { const p = get(arrId); if (!p) return; const key = kind === 'evento' ? 'todo' : 'tarefas'; const arr = JSON.parse(JSON.stringify(p[key] || [])); if (!arr[i]) return; arr[i].done = !arr[i].done; patch(kind, arrId, {[key]: arr}); }

document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, t = today();
  if (el.tagName === 'INPUT' && el.type === 'checkbox' && !['quarto', 'evtodo', 'ptask'].includes(a)) return;
  switch (a) {
    case 'new': openForm(el.dataset.kind, null, el.dataset.date ? {data: el.dataset.date} : null); break;
    case 'edit': if (el.dataset.kind === 'meta' || FORMS[el.dataset.kind]) openForm(el.dataset.kind, el.dataset.id); break;
    case 'close': $('#dlg').close(); break;
    case 'del':
      if (el.dataset.ok) { remove(editing.id); $('#dlg').close(); toast('Excluído'); }
      else { el.dataset.ok = '1'; el.textContent = 'Toque de novo para excluir'; }
      break;
    case 'gcal-form': { const d = readForm(); if (!d.data) { toast('Escolha a data primeiro.'); break; } window.open(gcalUrl(d), '_blank', 'noopener'); break; }
    case 'lst-add': { const l = el.dataset.l; editing.lists[l].push(l === 'pagamentos' ? {d: t, v: ''} : {t: '', done: false}); renderList(l); const box = document.getElementById('lst_' + l); const inp = box && box.querySelectorAll(l === 'pagamentos' ? 'input[type=number]' : 'input[type=text]'); if (inp && inp.length) inp[inp.length - 1].focus(); break; }
    case 'lst-del': editing.lists[el.dataset.l].splice(+el.dataset.i, 1); renderList(el.dataset.l); break;
    case 'habit': { const k = el.dataset.k, h = habitDay(t); put('habito', 'h-' + t, Object.assign({}, h, {[k]: Math.max(0, num(h[k]) + Number(el.dataset.d))})); break; }
    case 'treino': { const h = habitDay(t); put('habito', 'h-' + t, Object.assign({}, h, {treino: !h.treino})); if (!h.treino) toast('Treino marcado. Boa!'); break; }
    case 'estudo': put('estudo', 's-' + t, {min: Math.max(0, studyMin(t) + Number(el.dataset.d))}); break;
    case 'evtodo': toggleIn(el.dataset.id, 'evento', +el.dataset.i); break;
    case 'ptask': toggleIn(el.dataset.id, 'projeto', +el.dataset.i); break;
    case 'count': { const p = get(el.dataset.id); if (!p || !p.contador) break; patch('projeto', el.dataset.id, {contador: Object.assign({}, p.contador, {atual: Math.max(0, num(p.contador.atual) + Number(el.dataset.d))})}); break; }
    case 'quarto': { const id = el.dataset.scope === 'd' ? 'q-d-' + t : 'q-w-' + monday(t); const cur = get(id) || {}; const done = Object.assign({}, cur.done || {}); done[el.dataset.item] = !done[el.dataset.item]; put('quarto', id, {done}); break; }
    case 'quarto-add': { const txt = (DRAFT.qnew || '').trim(); if (!txt) { toast('Escreva a tarefa.'); break; } const c = cfg('cfg-quarto'); put('cfg', 'cfg-quarto', {itens: [...(c.itens || []), {id: uid('q'), t: txt, f: $('#qNewF').value}]}); delete DRAFT.qnew; render(); break; }
    case 'quarto-del': { const c = cfg('cfg-quarto'); put('cfg', 'cfg-quarto', {itens: (c.itens || []).filter(i => i.id !== el.dataset.item)}); break; }
    case 'metodo': put('cfg', 'cfg-fin', {metodo: el.dataset.m}); break;
    case 'save-prio': { const k = 'prio-' + el.dataset.date; const v = (k in DRAFT ? DRAFT[k] : (get('n-' + el.dataset.date) || {}).prioridade || '').trim(); put('nota', 'n-' + el.dataset.date, {prioridade: v}); delete DRAFT[k]; toast(v ? 'Prioridade salva' : 'Prioridade apagada'); break; }
    case 'diario-save': { const txt = (DRAFT.diario || '').trim(); if (!txt) { toast('Escreva algo primeiro.'); break; } put('diario', uid('d'), {data: t, texto: txt, criado: Date.now()}); delete DRAFT.diario; render(); toast('Guardado'); break; }
    case 'rev-week': revWeek = +el.dataset.d === 0 ? monday(t) : addDays(revWeek, +el.dataset.d); render(); break;
    case 'rev-open': revWeek = el.dataset.m; render(); window.scrollTo(0, 0); break;
    case 'rev-save': { const m = revWeek, prev = get('r-' + m) || {}; const resp = Object.assign({}, prev.respostas || {}); QUESTOES.forEach(([k]) => { const dk = 'rev-' + m + '-' + k; if (dk in DRAFT) { resp[k] = DRAFT[dk]; delete DRAFT[dk]; } }); put('revisao', 'r-' + m, {semana: m, respostas: resp, salvoEm: t}); toast('Revisão salva'); break; }
    case 'agenda-past': agendaPast = !agendaPast; render(); break;
    case 'tema': { const v = el.dataset.t; try { localStorage.setItem('bussola.tema', v); } catch (x) {} const r = document.documentElement; if (v === 'escuro') r.dataset.theme = 'dark'; else if (v === 'claro') r.dataset.theme = 'light'; else delete r.dataset.theme; render(); break; }
    case 'install': if (installEvt) { installEvt.prompt(); installEvt = null; render(); } break;
    case 'sync': syncNow(); break;
    case 'logout': if (sb) { await sb.auth.signOut(); toast('Você saiu. Os dados continuam neste aparelho.'); } break;
    case 'login': case 'signup': {
      const email = $('#lgEmail').value.trim(), password = $('#lgPass').value;
      if (!email || password.length < 6) { toast('Use um e-mail válido e uma senha de pelo menos 6 caracteres.'); break; }
      el.disabled = true;
      const res = a === 'login' ? await sb.auth.signInWithPassword({email, password}) : await sb.auth.signUp({email, password});
      el.disabled = false;
      if (res.error) toast(/invalid login/i.test(res.error.message) ? 'E-mail ou senha incorretos.' : /registered/i.test(res.error.message) ? 'Esse e-mail já tem conta. Toque em Entrar.' : 'Não deu certo: ' + res.error.message);
      else if (a === 'signup' && !res.data.session) toast('Conta criada. Confirme pelo link no seu e-mail e depois toque em Entrar.');
      else toast('Conectado. Sincronizando…');
      break; }
    case 'export': {
      const blob = new Blob([JSON.stringify({app: 'bussola', versao: 1, exportadoEm: new Date().toISOString(), items: DB.items}, null, 1)], {type: 'application/json'});
      const u = URL.createObjectURL(blob); const ln = document.createElement('a'); ln.href = u; ln.download = 'bussola-backup-' + t + '.json'; document.body.appendChild(ln); ln.click(); ln.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
      break; }
  }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.dataset.cfg) { const c = cfg('cfg-habitos'); put('cfg', 'cfg-habitos', Object.assign({}, c, {[t.dataset.cfg]: num(t.value)})); toast('Meta atualizada'); }
  if (t.dataset.pm) { patch('cfg', 'cfg-pmpe', {[t.dataset.pm]: t.value}); }
  if (t.dataset.fase != null) { const c = cfg('cfg-pmpe'); const fases = JSON.parse(JSON.stringify(c.fases || [])); fases[+t.dataset.fase][t.dataset.f] = t.dataset.f === 'ate' ? t.value : num(t.value); patch('cfg', 'cfg-pmpe', {fases}); }
  if (t.dataset.area) { const v = t.value.trim(); if (v) patch('area', t.dataset.area, {nome: v}); }
  if (t.id === 'impFile' && t.files && t.files[0]) {
    try {
      const d = JSON.parse(await t.files[0].text());
      if (d.app !== 'bussola' || !d.items) throw new Error('formato');
      let n = 0;
      Object.values(d.items).forEach(it => { const loc = DB.items[it.id]; if (!loc || it.updated_at > loc.updated_at) { DB.items[it.id] = it; DB.dirty.includes(it.id) || DB.dirty.push(it.id); n++; } });
      persist(); schedulePush(); render(); toast(n + ' itens restaurados');
    } catch (x) { toast('Esse arquivo não é um backup da Bússola.'); }
    t.value = '';
  }
});
document.addEventListener('input', e => { const t = e.target; if (t.dataset && t.dataset.draft) DRAFT[t.dataset.draft] = t.value; });

/* Virada do dia com o app aberto */
let lastDay = today();
setInterval(() => { if (today() !== lastDay) { lastDay = today(); render(); } }, 60000);

seed();
route();
initSync();
})();
