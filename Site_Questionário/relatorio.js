// ─── Constantes ─────────────────────────────────────────────────────────────
const REL_KEY   = 'metrica_fgv_respostas';
const REL_LETRAS = ['a', 'b', 'c', 'd', 'e'];

const NIVEIS = [
  { min: 4.5, label: 'Excelência',         cor: '#0ea5e9', bg: '#e0f2fe',
    desc: 'A empresa demonstra práticas de sustentabilidade plenamente integradas, com monitoramento contínuo e revisão periódica em todas as dimensões.' },
  { min: 3.5, label: 'Avançado',           cor: '#16a34a', bg: '#dcfce7',
    desc: 'A empresa possui estruturas sólidas de gestão ambiental com metas definidas e integração às operações. Há oportunidades de refinamento e excelência.' },
  { min: 2.5, label: 'Estruturado',        cor: '#ca8a04', bg: '#fef9c3',
    desc: 'A empresa possui iniciativas formais em diversas dimensões, mas a integração e o monitoramento ainda podem ser aprofundados.' },
  { min: 1.5, label: 'Em Desenvolvimento', cor: '#ea580c', bg: '#ffedd5',
    desc: 'A empresa reconhece a importância da sustentabilidade e possui ações pontuais, mas ainda carece de estrutura formal e metas claras.' },
  { min: 0,   label: 'Inicial',            cor: '#dc2626', bg: '#fee2e2',
    desc: 'A empresa está no início da jornada de sustentabilidade. Há grande espaço para estruturação de políticas, processos e metas ambientais.' },
];

const DIM_CORES = [
  '#0d2b5e','#1a4da2','#0ea5e9','#22c55e',
  '#16a34a','#ca8a04','#7b5ea7','#ea580c',
];

const DIM_LABELS_CURTOS = [
  'Gest. Ambiental',
  'Mud. Climáticas',
  'Energia',
  'Resíduos',
  'Rec. Hídricos',
  'Licenciamento',
  'Cultura',
  'Compras',
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getNivel(score) {
  for (const n of NIVEIS) if (score >= n.min) return n;
  return NIVEIS[NIVEIS.length - 1];
}

function getScore(p, answerIndex) {
  if (answerIndex === undefined || answerIndex === null) return null;
  if (p.id === 19 && answerIndex === 0) return null; // Não se aplica (opção a)
  if (p.id === 22 && answerIndex === 4) return null; // Não se aplica (opção e)
  return answerIndex + 1; // 0→1, 1→2, 2→3, 3→4, 4→5
}

function mediaValidos(arr) {
  const validos = arr.filter(v => v !== null && v !== undefined);
  if (!validos.length) return null;
  return validos.reduce((a, b) => a + b, 0) / validos.length;
}

function fmt(n) {
  if (n === null || n === undefined) return '—';
  return n.toFixed(1);
}

// ─── Cálculos ─────────────────────────────────────────────────────────────────

function calcularTudo(respostas) {
  let todasScores = [];
  let totalPerguntas = 0;
  let totalRespondidas = 0;

  const dims = DIMENSOES.map((dim, di) => {
    const indicadores = dim.indicadores.map(ind => {
      const perguntas = ind.perguntas.map(p => {
        totalPerguntas++;
        const ansIdx = respostas[p.id];
        const score  = ansIdx !== undefined ? getScore(p, ansIdx) : null;
        if (ansIdx !== undefined) totalRespondidas++;
        if (score !== null) todasScores.push(score);
        return { p, ansIdx, score };
      });
      const mediaInd = mediaValidos(perguntas.map(x => x.score));
      return { ind, perguntas, media: mediaInd };
    });

    const scoresTodas = indicadores.flatMap(i => i.perguntas.map(x => x.score));
    const mediaDim = mediaValidos(scoresTodas);
    return { dim, indicadores, media: mediaDim, cor: DIM_CORES[di] };
  });

  const mediaGeral = mediaValidos(todasScores);
  return { dims, mediaGeral, totalPerguntas, totalRespondidas };
}

// ─── Radar SVG ───────────────────────────────────────────────────────────────

function desenharRadar(dims) {
  const svg   = document.getElementById('radarSVG');
  const cx = 260, cy = 260, R = 165;
  const N = 8;
  const niveis = [1, 2, 3, 4, 5];
  const angulo = i => (2 * Math.PI * i / N) - Math.PI / 2;

  let html = '';

  // Grades de fundo
  niveis.forEach(nivel => {
    const r = (nivel / 5) * R;
    const pts = Array.from({length: N}, (_, i) => {
      const a = angulo(i);
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(' ');
    const opacity = nivel === 5 ? '.12' : '.07';
    html += `<polygon points="${pts}" fill="none" stroke="#0d2b5e" stroke-width="1" stroke-opacity="${opacity}" />`;
  });

  // Eixos
  for (let i = 0; i < N; i++) {
    const a = angulo(i);
    html += `<line x1="${cx}" y1="${cy}" x2="${cx + R * Math.cos(a)}" y2="${cy + R * Math.sin(a)}"
      stroke="#0d2b5e" stroke-width="1" stroke-opacity=".12" />`;
  }

  // Rótulos dos níveis (lado direito do radar)
  niveis.forEach(nivel => {
    const r = (nivel / 5) * R;
    const a = angulo(2); // eixo da direita
    const lx = cx + r * Math.cos(a) + 4;
    const ly = cy + r * Math.sin(a);
    html += `<text x="${lx}" y="${ly}" font-size="9" fill="#94a3b8" dominant-baseline="middle">${nivel}</text>`;
  });

  // Polígono dos dados
  const pontosDados = dims.map((d, i) => {
    const val = d.media !== null ? d.media : 0;
    const r   = (val / 5) * R;
    const a   = angulo(i);
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });

  const ptStr = pontosDados.map(p => `${p.x},${p.y}`).join(' ');
  html += `<polygon points="${ptStr}" fill="${DIM_CORES[0]}" fill-opacity=".18" stroke="${DIM_CORES[0]}" stroke-width="2" />`;

  // Pontos de dados
  pontosDados.forEach((pt, i) => {
    html += `<circle cx="${pt.x}" cy="${pt.y}" r="5" fill="${DIM_CORES[i]}" stroke="white" stroke-width="2" />`;
  });

  // Labels dos eixos
  for (let i = 0; i < N; i++) {
    const a = angulo(i);
    const dist = R + 28;
    const lx = cx + dist * Math.cos(a);
    const ly = cy + dist * Math.sin(a);

    let anchor = 'middle';
    if (Math.cos(a) > 0.3)  anchor = 'start';
    if (Math.cos(a) < -0.3) anchor = 'end';

    const score = dims[i].media !== null ? ` (${fmt(dims[i].media)})` : '';
    const linhas = DIM_LABELS_CURTOS[i].split(' ');

    html += `<text text-anchor="${anchor}" font-size="10.5" font-weight="700" fill="#0d2b5e">`;
    linhas.forEach((linha, li) => {
      const dy = li === 0 ? '0' : '13';
      const baseline = Math.sin(a) < -0.3 ? 'auto' : (Math.sin(a) > 0.3 ? 'hanging' : 'middle');
      html += `<tspan x="${lx}" dy="${dy}" dominant-baseline="${baseline}">${linha}</tspan>`;
    });
    html += `<tspan x="${lx}" dy="13" font-size="9.5" font-weight="800" fill="${DIM_CORES[i]}">${score}</tspan>`;
    html += `</text>`;
  }

  svg.innerHTML = html;
}

// ─── Render ───────────────────────────────────────────────────────────────────

function renderRelatorio(respostas) {
  const { dims, mediaGeral, totalPerguntas, totalRespondidas } = calcularTudo(respostas);

  // Data
  document.getElementById('relData').textContent =
    'Gerado em ' + new Date().toLocaleDateString('pt-BR', { day:'2-digit', month:'long', year:'numeric' });

  // Score geral
  renderScoreGeral(mediaGeral, totalRespondidas, totalPerguntas);

  // Radar
  desenharRadar(dims);
  renderRadarLegenda(dims);

  // Cards
  renderDimCards(dims);

  // Insights
  renderInsights(dims);

  // Detalhamento
  renderDetalhamento(dims, respostas);
}

// ─── Score geral ──────────────────────────────────────────────────────────────

function renderScoreGeral(media, respondidas, total) {
  const nivel = media !== null ? getNivel(media) : null;
  const pct   = media !== null ? ((media - 1) / 4) * 100 : 0;
  const circ  = 2 * Math.PI * 46; // raio=46
  const dash  = (pct / 100) * circ;

  document.getElementById('scoreGeralCard').innerHTML = `
    <div class="score-ring">
      <svg viewBox="0 0 100 100">
        <circle class="score-ring__track" cx="50" cy="50" r="46"/>
        <circle class="score-ring__fill" cx="50" cy="50" r="46"
          stroke="${nivel ? nivel.cor : '#cbd1db'}"
          stroke-dasharray="${dash} ${circ}"
          stroke-dashoffset="0"/>
      </svg>
      <div class="score-ring__label">
        <span class="score-ring__num">${media !== null ? fmt(media) : '—'}</span>
        <span class="score-ring__den">de 5,0</span>
      </div>
    </div>
    <div class="score-geral__info">
      ${nivel ? `<span class="score-geral__nivel" style="background:${nivel.bg};color:${nivel.cor}">${nivel.label}</span>` : ''}
      <div class="score-geral__titulo">Score geral de maturidade</div>
      <div class="score-geral__desc">${nivel ? nivel.desc : 'Responda mais perguntas para obter o diagnóstico.'}</div>
    </div>`;

  const dimComMedia = dims => dims.filter(d => d.media !== null);

  document.getElementById('scoreResumoCard').innerHTML = `
    <div class="score-stat">
      <div class="score-stat__num" style="color:var(--navy)">${respondidas}</div>
      <div class="score-stat__label">perguntas respondidas</div>
    </div>
    <div class="score-stat">
      <div class="score-stat__num" style="color:var(--gray-600)">${total - respondidas}</div>
      <div class="score-stat__label">não respondidas</div>
    </div>
    <div class="score-stat">
      <div class="score-stat__num" style="color:var(--blue)">${Math.round((respondidas/total)*100)}%</div>
      <div class="score-stat__label">de completude</div>
    </div>
    <div class="score-stat">
      <div class="score-stat__num" style="color:var(--navy)">8</div>
      <div class="score-stat__label">dimensões avaliadas</div>
    </div>`;
}

// ─── Legenda radar ────────────────────────────────────────────────────────────

function renderRadarLegenda(dims) {
  document.getElementById('radarLegend').innerHTML = dims.map((d, i) => `
    <div class="radar-legend-item">
      <span class="radar-legend-dot" style="background:${DIM_CORES[i]}"></span>
      <span class="radar-legend-name">${DIM_LABELS_CURTOS[i]}</span>
      <span class="radar-legend-score" style="color:${DIM_CORES[i]}">${fmt(d.media)}</span>
    </div>`).join('');
}

// ─── Cards das dimensões ──────────────────────────────────────────────────────

function renderDimCards(dims) {
  document.getElementById('dimCards').innerHTML = dims.map((d, i) => {
    const nivel = d.media !== null ? getNivel(d.media) : null;
    const pct   = d.media !== null ? ((d.media / 5) * 100).toFixed(0) : 0;
    const total = d.dim.indicadores.flatMap(ind => ind.perguntas).length;
    const resp  = d.indicadores.flatMap(ind => ind.perguntas).filter(x => x.ansIdx !== undefined).length;
    return `
      <div class="dim-card">
        <div class="dim-card__header">
          <div class="dim-card__num">${d.dim.id}</div>
          <div class="dim-card__title">${d.dim.titulo}</div>
        </div>
        <div class="dim-card__score-row">
          <span class="dim-card__score-num" style="color:${DIM_CORES[i]}">${fmt(d.media)}<small style="font-size:.6em;color:var(--gray-600)"> /5</small></span>
          ${nivel ? `<span class="dim-card__nivel" style="background:${nivel.bg};color:${nivel.cor}">${nivel.label}</span>` : '<span class="dim-card__nivel" style="background:var(--gray-100);color:var(--gray-600)">Sem dados</span>'}
        </div>
        <div class="dim-card__bar">
          <div class="dim-card__bar-fill" style="width:${pct}%;background:${DIM_CORES[i]}"></div>
        </div>
        <div class="dim-card__meta">${resp} de ${total} perguntas respondidas</div>
      </div>`;
  }).join('');
}

// ─── Insights ─────────────────────────────────────────────────────────────────

function renderInsights(dims) {
  const comMedia = dims.filter(d => d.media !== null)
    .sort((a, b) => (b.media ?? 0) - (a.media ?? 0));

  const fortes = comMedia.slice(0, 3);
  const fracos = [...comMedia].reverse().slice(0, 3);

  function itemHTML(d, rank) {
    const cor = d.cor;
    return `
      <div class="insight-item">
        <div class="insight-item__rank">${rank}</div>
        <div class="insight-item__name">${d.dim.titulo}</div>
        <div class="insight-item__score" style="color:${cor}">${fmt(d.media)}</div>
      </div>`;
  }

  document.getElementById('insightsWrap').innerHTML = `
    <div class="insight-box">
      <div class="insight-box__title" style="color:#16a34a">
        <span class="insight-box__icon">✦</span> Pontos fortes
      </div>
      ${fortes.map((d, i) => itemHTML(d, i + 1)).join('')}
      ${fortes.length === 0 ? '<p style="font-size:.85rem;color:var(--gray-600)">Responda mais perguntas para identificar pontos fortes.</p>' : ''}
    </div>
    <div class="insight-box">
      <div class="insight-box__title" style="color:#ea580c">
        <span class="insight-box__icon">↑</span> Oportunidades de melhoria
      </div>
      ${fracos.map((d, i) => itemHTML(d, i + 1)).join('')}
      ${fracos.length === 0 ? '<p style="font-size:.85rem;color:var(--gray-600)">Responda mais perguntas para identificar oportunidades.</p>' : ''}
    </div>`;
}

// ─── Detalhamento accordion ───────────────────────────────────────────────────

function renderDetalhamento(dims, respostas) {
  const wrap = document.getElementById('detalheWrap');
  wrap.innerHTML = '';

  dims.forEach((d, di) => {
    const nivel = d.media !== null ? getNivel(d.media) : null;
    const el = document.createElement('div');
    el.className = 'detalhe-dim';

    const indsHTML = d.indicadores.map(ind => {
      const pergsHTML = ind.perguntas.map(({ p, ansIdx }) => {
        if (ansIdx === undefined) {
          return `
            <div class="detalhe-pergunta">
              <div class="detalhe-pergunta__num">Pergunta ${p.id}</div>
              <div class="detalhe-pergunta__texto">${p.texto}</div>
              <div class="detalhe-nao-respondida">Não respondida</div>
            </div>`;
        }
        const letra  = REL_LETRAS[ansIdx];
        const texto  = p.opcoes[ansIdx];
        const score  = getScore(p, ansIdx);
        const scoreStr = score !== null ? ` <span style="font-size:.7rem;color:var(--blue);font-weight:700;">(${score}/5)</span>` : '';
        return `
          <div class="detalhe-pergunta">
            <div class="detalhe-pergunta__num">Pergunta ${p.id}${scoreStr}</div>
            <div class="detalhe-pergunta__texto">${p.texto}</div>
            <div class="detalhe-resposta">
              <div class="detalhe-resposta__letra">${letra}</div>
              <div class="detalhe-resposta__texto">${texto}</div>
            </div>
          </div>`;
      }).join('');

      return `
        <div class="detalhe-ind">
          <div class="detalhe-ind__name">${ind.ind.nome}</div>
          ${pergsHTML}
        </div>`;
    }).join('');

    el.innerHTML = `
      <div class="detalhe-dim__header">
        <div class="detalhe-dim__num">${d.dim.id}</div>
        <div class="detalhe-dim__name">${d.dim.titulo}</div>
        ${nivel
          ? `<span class="detalhe-dim__score-badge" style="background:${nivel.bg};color:${nivel.cor}">${fmt(d.media)} · ${nivel.label}</span>`
          : '<span class="detalhe-dim__score-badge" style="background:var(--gray-100);color:var(--gray-600)">Sem dados</span>'}
        <span class="detalhe-dim__arrow">▶</span>
      </div>
      <div class="detalhe-dim__body">${indsHTML}</div>`;

    el.querySelector('.detalhe-dim__header').addEventListener('click', () => {
      el.classList.toggle('open');
    });

    wrap.appendChild(el);
  });
}

// ─── Bootstrap ───────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  let respostas = {};

  // 1ª opção: dados na URL (passados pelo questionário via hash)
  const hash = window.location.hash.slice(1);
  if (hash && /^[0-4x]{35}$/.test(hash)) {
    for (let i = 0; i < 35; i++) {
      if (hash[i] !== 'x') respostas[i + 1] = Number(hash[i]);
    }
  }

  // 2ª opção: localStorage (sessão anterior)
  if (!Object.keys(respostas).length) {
    try {
      const salvo = localStorage.getItem(REL_KEY);
      if (salvo) respostas = JSON.parse(salvo);
    } catch (e) {}
  }

  if (!Object.keys(respostas).length) {
    document.getElementById('semDados').style.display  = 'flex';
    document.getElementById('relatorio').style.display = 'none';
    return;
  }

  document.getElementById('semDados').style.display  = 'none';
  document.getElementById('relatorio').style.display = 'block';
  renderRelatorio(respostas);
});
