import { createClient } from '@supabase/supabase-js'
import './style.css'

type Grupo = {
  id: number
  letra: string
  nombre: string
}

type Partido = {
  id: number
  grupo_id: number
  jornada: number
  equipo_local: string
  equipo_visitante: string
  fecha_hora: string
}

type EquipoFila = {
  nombre: string
  pj: number
  g: number
  e: number
  p: number
  gf: number
  gc: number
  dg: number
  pts: number
}

type Cruce = {
  codigo: string
  fecha: string
  hora: string
  local: string
  visitante: string
}

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ?? 'https://ddoatgooozfzowuiwyxs.supabase.co'
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkb2F0Z29vb3pmem93dWl3eXhzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NDExNDAsImV4cCI6MjA5MzAxNzE0MH0.VrldRwTi96qoUdBew1yFwxU96IfuLe9VpWwjMzE-Rfc'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('No se encontró #app')

app.innerHTML = `
  <main class="mobile-shell">
    <nav class="top-menu glass">
      <button id="menu-grupos" class="menu-item is-active" type="button">Grupos</button>
      <button id="menu-eliminatorias" class="menu-item" type="button">Eliminatorias</button>
    </nav>
    <section id="content" class="content"></section>
  </main>
`

const content = document.querySelector<HTMLDivElement>('#content')
if (!content) throw new Error('No se encontró #content')
const contentEl = content
const menuGrupos = document.querySelector<HTMLButtonElement>('#menu-grupos')
if (!menuGrupos) throw new Error('No se encontró #menu-grupos')
const menuEliminatorias = document.querySelector<HTMLButtonElement>('#menu-eliminatorias')
if (!menuEliminatorias) throw new Error('No se encontró #menu-eliminatorias')
const menuGruposEl = menuGrupos
const menuEliminatoriasEl = menuEliminatorias

function renderEstado(mensaje: string): void {
  contentEl.innerHTML = `<div class="glass status">${mensaje}</div>`
}

function banderaPorEquipo(equipo: string): string {
  const flags: Record<string, string> = {
    México: 'mx',
    Sudáfrica: 'za',
    'Corea del Sur': 'kr',
    'República de Corea': 'kr',
    'República Checa': 'cz',
    Chequia: 'cz',
    Canadá: 'ca',
    'Bosnia Herzegovina': 'ba',
    Qatar: 'qa',
    Suiza: 'ch',
    Brasil: 'br',
    Marruecos: 'ma',
    Haití: 'ht',
    Escocia:
      'https://upload.wikimedia.org/wikipedia/commons/1/10/Flag_of_Scotland.svg',
    'Estados Unidos': 'us',
    Paraguay: 'py',
    Australia: 'au',
    Turquía: 'tr',
    Alemania: 'de',
    Curaçao: 'cw',
    'Costa de Marfil': 'ci',
    Ecuador: 'ec',
    'Países Bajos': 'nl',
    Japón: 'jp',
    Suecia: 'se',
    Túnez: 'tn',
    Bélgica: 'be',
    Egipto: 'eg',
    Irán: 'ir',
    'Nueva Zelanda': 'nz',
    'Arabia Saudí': 'sa',
    Uruguay: 'uy',
    España: 'es',
    'Cabo Verde': 'cv',
    Francia: 'fr',
    Senegal: 'sn',
    Iraq: 'iq',
    Noruega: 'no',
    Argentina: 'ar',
    Argelia: 'dz',
    Austria: 'at',
    Jordania: 'jo',
    Portugal: 'pt',
    Congo: 'cg',
    Uzbekistán: 'uz',
    Colombia: 'co',
    Inglaterra:
      'https://upload.wikimedia.org/wikipedia/en/b/be/Flag_of_England.svg',
    Croacia: 'hr',
    Ghana: 'gh',
    Panamá: 'pa',
  }
  const flagValue = flags[equipo]
  if (!flagValue) return '🏳️'
  if (flagValue.startsWith('http')) {
    return `<img class="flag-img" src="${flagValue}" alt="Bandera de ${equipo}" loading="lazy" />`
  }
  return `<img class="flag-img" src="https://flagcdn.com/w20/${flagValue}.png" alt="Bandera de ${equipo}" loading="lazy" />`
}

function construirClasificacion(partidos: Partido[]): EquipoFila[] {
  const equipos = new Map<string, EquipoFila>()

  for (const p of partidos) {
    if (!equipos.has(p.equipo_local)) {
      equipos.set(p.equipo_local, {
        nombre: p.equipo_local,
        pj: 0,
        g: 0,
        e: 0,
        p: 0,
        gf: 0,
        gc: 0,
        dg: 0,
        pts: 0,
      })
    }
    if (!equipos.has(p.equipo_visitante)) {
      equipos.set(p.equipo_visitante, {
        nombre: p.equipo_visitante,
        pj: 0,
        g: 0,
        e: 0,
        p: 0,
        gf: 0,
        gc: 0,
        dg: 0,
        pts: 0,
      })
    }
  }

  return [...equipos.values()].sort((a, b) => a.nombre.localeCompare(b.nombre))
}

function setActiveMenu(tab: 'grupos' | 'eliminatorias'): void {
  menuGruposEl.classList.toggle('is-active', tab === 'grupos')
  menuEliminatoriasEl.classList.toggle('is-active', tab === 'eliminatorias')
}

function renderEliminatorias(): void {
  const dieciseisavosIzq: Cruce[] = [
    { codigo: 'P74', fecha: '29/06/2026', hora: '22:30', local: '1E', visitante: '3ABCDF' },
    { codigo: 'P77', fecha: '30/06/2026', hora: '23:00', local: '1I', visitante: '3CDFGH' },
    { codigo: 'P73', fecha: '28/06/2026', hora: '21:00', local: '2A', visitante: '2B' },
    { codigo: 'P75', fecha: '30/06/2026', hora: '03:00', local: '1F', visitante: '2C' },
    { codigo: 'P83', fecha: '03/07/2026', hora: '01:00', local: '2K', visitante: '2L' },
    { codigo: 'P84', fecha: '02/07/2026', hora: '21:00', local: '1H', visitante: '2J' },
    { codigo: 'P81', fecha: '02/07/2026', hora: '02:00', local: '1D', visitante: '3BEFIJ' },
    { codigo: 'P82', fecha: '01/07/2026', hora: '22:00', local: '1G', visitante: '3AEHIJ' },
  ]

  const octavosIzq: Cruce[] = [
    { codigo: 'P89', fecha: '04/07/2026', hora: '23:00', local: 'W74', visitante: 'W77' },
    { codigo: 'P90', fecha: '04/07/2026', hora: '19:00', local: 'W73', visitante: 'W75' },
    { codigo: 'P93', fecha: '06/07/2026', hora: '21:00', local: 'W83', visitante: 'W84' },
    { codigo: 'P94', fecha: '07/07/2026', hora: '02:00', local: 'W81', visitante: 'W82' },
  ]

  const cuartosIzq: Cruce[] = [
    { codigo: 'P97', fecha: '09/07/2026', hora: '22:00', local: 'W89', visitante: 'W90' },
    { codigo: 'P98', fecha: '10/07/2026', hora: '21:00', local: 'W93', visitante: 'W94' },
  ]

  const dieciseisavosDer: Cruce[] = [
    { codigo: 'P76', fecha: '29/06/2026', hora: '19:00', local: '1C', visitante: '2F' },
    { codigo: 'P78', fecha: '30/06/2026', hora: '19:00', local: '2E', visitante: '2I' },
    { codigo: 'P79', fecha: '01/07/2026', hora: '03:00', local: '1A', visitante: '3CEFHI' },
    { codigo: 'P80', fecha: '01/07/2026', hora: '18:00', local: '1L', visitante: '3EHIJK' },
    { codigo: 'P86', fecha: '04/07/2026', hora: '00:00', local: '1J', visitante: '2H' },
    { codigo: 'P88', fecha: '03/07/2026', hora: '20:00', local: '2D', visitante: '2G' },
    { codigo: 'P85', fecha: '03/07/2026', hora: '05:00', local: '1B', visitante: '3EFGIJ' },
    { codigo: 'P87', fecha: '04/07/2026', hora: '03:30', local: '1K', visitante: '3DEIJL' },
  ]

  const octavosDer: Cruce[] = [
    { codigo: 'P91', fecha: '05/07/2026', hora: '22:00', local: 'W76', visitante: 'W78' },
    { codigo: 'P92', fecha: '06/07/2026', hora: '02:00', local: 'W79', visitante: 'W80' },
    { codigo: 'P95', fecha: '07/07/2026', hora: '18:00', local: 'W86', visitante: 'W88' },
    { codigo: 'P96', fecha: '07/07/2026', hora: '22:00', local: 'W85', visitante: 'W87' },
  ]

  const cuartosDer: Cruce[] = [
    { codigo: 'P99', fecha: '11/07/2026', hora: '23:00', local: 'W91', visitante: 'W92' },
    { codigo: 'P100', fecha: '12/07/2026', hora: '03:00', local: 'W95', visitante: 'W96' },
  ]

  const leftSemi: Cruce = { codigo: 'P101', fecha: '14/07/2026', hora: '21:00', local: 'W97', visitante: 'W98' }
  const rightSemi: Cruce = { codigo: 'P102', fecha: '15/07/2026', hora: '21:00', local: 'W99', visitante: 'W100' }
  const finalMatch: Cruce = { codigo: 'P104', fecha: '19/07/2026', hora: '21:00', local: 'W101', visitante: 'W102' }
  const thirdMatch: Cruce = { codigo: 'P103', fecha: '18/07/2026', hora: '23:00', local: 'RU101', visitante: 'RU102' }

  type Placed = Cruce & { x: number; y: number; side: 'left' | 'right' | 'center' }
  const boxW = 130
  const boxH = 50
  const colX = { r32L: 40, r16L: 220, qfL: 400, sfL: 580, ctr: 760, sfR: 940, qfR: 1120, r16R: 1300, r32R: 1480 }
  const y32 = [80, 170, 260, 350, 440, 530, 620, 710]
  const y16 = [125, 305, 485, 665]
  const y8 = [215, 575]

  const placed: Placed[] = [
    ...dieciseisavosIzq.map((m, i) => ({ ...m, x: colX.r32L, y: y32[i], side: 'left' as const })),
    ...octavosIzq.map((m, i) => ({ ...m, x: colX.r16L, y: y16[i], side: 'left' as const })),
    ...cuartosIzq.map((m, i) => ({ ...m, x: colX.qfL, y: y8[i], side: 'left' as const })),
    { ...leftSemi, x: colX.sfL, y: 395, side: 'left' as const },
    { ...finalMatch, x: colX.ctr, y: 395, side: 'center' as const },
    { ...thirdMatch, x: colX.ctr, y: 545, side: 'center' as const },
    { ...rightSemi, x: colX.sfR, y: 395, side: 'right' as const },
    ...cuartosDer.map((m, i) => ({ ...m, x: colX.qfR, y: y8[i], side: 'right' as const })),
    ...octavosDer.map((m, i) => ({ ...m, x: colX.r16R, y: y16[i], side: 'right' as const })),
    ...dieciseisavosDer.map((m, i) => ({ ...m, x: colX.r32R, y: y32[i], side: 'right' as const })),
  ]

  const byCode = new Map(placed.map((m) => [m.codigo, m]))
  const lane = (a: string, b: string, t: string, dir: 'ltr' | 'rtl'): string => {
    const m1 = byCode.get(a)
    const m2 = byCode.get(b)
    const mt = byCode.get(t)
    if (!m1 || !m2 || !mt) return ''
    const s1x = dir === 'ltr' ? m1.x + boxW : m1.x
    const s2x = dir === 'ltr' ? m2.x + boxW : m2.x
    const tx = dir === 'ltr' ? mt.x : mt.x + boxW
    const s1y = m1.y + boxH / 2
    const s2y = m2.y + boxH / 2
    const ty = mt.y + boxH / 2
    const mx = dir === 'ltr' ? Math.min(tx - 22, s1x + 36) : Math.max(tx + 22, s1x - 36)
    return `M ${s1x} ${s1y} L ${mx} ${s1y} M ${s2x} ${s2y} L ${mx} ${s2y} M ${mx} ${s1y} L ${mx} ${s2y} M ${mx} ${(s1y + s2y) / 2} L ${mx} ${ty} L ${tx} ${ty}`
  }

  const connectors = [
    lane('P74', 'P77', 'P89', 'ltr'),
    lane('P73', 'P75', 'P90', 'ltr'),
    lane('P83', 'P84', 'P93', 'ltr'),
    lane('P81', 'P82', 'P94', 'ltr'),
    lane('P89', 'P90', 'P97', 'ltr'),
    lane('P93', 'P94', 'P98', 'ltr'),
    lane('P97', 'P98', 'P101', 'ltr'),
    lane('P76', 'P78', 'P91', 'rtl'),
    lane('P79', 'P80', 'P92', 'rtl'),
    lane('P86', 'P88', 'P95', 'rtl'),
    lane('P85', 'P87', 'P96', 'rtl'),
    lane('P91', 'P92', 'P99', 'rtl'),
    lane('P95', 'P96', 'P100', 'rtl'),
    lane('P99', 'P100', 'P102', 'rtl'),
    lane('P101', 'P102', 'P104', 'ltr'),
    lane('P101', 'P102', 'P103', 'ltr'),
  ].join(' ')

  const esc = (v: string) =>
    v.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
  const roundTitle = (text: string, x: number) => `<text class="svg-round" x="${x}" y="28">${text}</text>`
  const draw = (m: Placed) => {
    const codeX = m.side === 'right' ? m.x + boxW + 12 : m.x - 38
    const codeY = m.y + boxH / 2 + 3
    const codeW = Math.max(22, m.codigo.length * 7 + 6)
    const codeRectX = m.side === 'right' ? codeX - 2 : codeX - 2
    const codeRectY = codeY - 9
    return `
      <rect class="svg-code-bg" x="${codeRectX}" y="${codeRectY}" width="${codeW}" height="12" rx="2" />
      <text class="svg-code" x="${codeX}" y="${codeY}">${esc(m.codigo)}</text>
      <text class="svg-date" x="${m.x}" y="${m.y - 6}">${esc(m.fecha)}   ${esc(m.hora)}</text>
      <rect class="svg-match" x="${m.x}" y="${m.y}" width="${boxW}" height="${boxH}" rx="5" />
      <line class="svg-divider" x1="${m.x}" y1="${m.y + boxH / 2}" x2="${m.x + boxW}" y2="${m.y + boxH / 2}" />
      <text class="svg-team" x="${m.x + 8}" y="${m.y + 17}">${esc(m.local)}</text>
      <text class="svg-team" x="${m.x + 8}" y="${m.y + 40}">${esc(m.visitante)}</text>
    `
  }

  const svg = `
  <svg class="svg-bracket" viewBox="0 0 1650 800" role="img" aria-label="Cuadro de eliminatorias Mundial 2026">
    <rect x="0" y="0" width="1650" height="800" fill="#ededed" rx="8"></rect>
    ${roundTitle('Dieciseisavos', 85)}
    ${roundTitle('Octavos', 260)}
    ${roundTitle('Cuartos', 440)}
    ${roundTitle('Semifinal', 618)}
    ${roundTitle('Semifinal', 978)}
    ${roundTitle('Cuartos', 1158)}
    ${roundTitle('Octavos', 1338)}
    ${roundTitle('Dieciseisavos', 1518)}
    <text class="svg-center-label" x="${colX.ctr + boxW / 2}" y="374">FINAL</text>
    <text class="svg-center-label" x="${colX.ctr + boxW / 2}" y="524">TERCER PUESTO</text>
    <path class="svg-connector" d="${connectors}"></path>
    ${placed.map(draw).join('')}
  </svg>
  `

  contentEl.innerHTML = `<div class="svg-bracket-wrap">${svg}</div>`
}

function renderGrupos(grupos: Grupo[], partidos: Partido[]): void {
  const partidosPorGrupo = new Map<number, Partido[]>()
  for (const partido of partidos) {
    const lista = partidosPorGrupo.get(partido.grupo_id) ?? []
    lista.push(partido)
    partidosPorGrupo.set(partido.grupo_id, lista)
  }

  const html = grupos
    .map((grupo) => {
      const lista = (partidosPorGrupo.get(grupo.id) ?? []).sort((a, b) => {
        if (a.jornada !== b.jornada) return a.jornada - b.jornada
        return a.fecha_hora.localeCompare(b.fecha_hora)
      })
      const clasificacion = construirClasificacion(lista)

      const filasClasificacion = clasificacion
        .map(
          (equipo, idx) => `
            <tr>
              <td class="pos">${idx + 1}</td>
              <td class="team">
                <span class="flag">${banderaPorEquipo(equipo.nombre)}</span>
                <span>${equipo.nombre}</span>
              </td>
              <td>${equipo.pj}</td>
              <td>${equipo.g}</td>
              <td>${equipo.e}</td>
              <td>${equipo.p}</td>
              <td>${equipo.gf}</td>
              <td>${equipo.gc}</td>
              <td>${equipo.dg}</td>
              <td><strong>${equipo.pts}</strong></td>
            </tr>
          `,
        )
        .join('')

      const partidosHtml = lista
        .map(
          (p) => `
            <li class="match-row">
              <div class="match-teams">
                <span>${banderaPorEquipo(p.equipo_local)} ${p.equipo_local}</span>
                <strong>vs</strong>
                <span>${banderaPorEquipo(p.equipo_visitante)} ${p.equipo_visitante}</span>
              </div>
              <div class="meta">
                <span>J${p.jornada}</span>
                <span>${p.fecha_hora}</span>
              </div>
            </li>
          `,
        )
        .join('')

      return `
        <section class="group-panel">
          <button class="group-title" type="button" aria-expanded="false">
            <span>Grupo ${grupo.letra}</span>
            <span class="chevron">▼</span>
          </button>
          <div class="table-wrap">
            <table class="group-table">
              <thead>
                <tr>
                  <th></th>
                  <th></th>
                  <th>PJ</th>
                  <th>G</th>
                  <th>E</th>
                  <th>P</th>
                  <th>GF</th>
                  <th>GC</th>
                  <th>DG</th>
                  <th>Pts</th>
                </tr>
              </thead>
              <tbody>
                ${filasClasificacion}
              </tbody>
            </table>
          </div>
          <div class="matches-box is-collapsed">
            <h3>Partidos</h3>
            <ul class="matches">${partidosHtml || '<li class="status">Sin partidos</li>'}</ul>
          </div>
        </section>
      `
    })
    .join('')

  contentEl.innerHTML = html

  const botones = contentEl.querySelectorAll<HTMLButtonElement>('.group-title')
  for (const boton of botones) {
    boton.addEventListener('click', () => {
      const panel = boton.closest('.group-panel')
      if (!panel) return
      const box = panel.querySelector<HTMLDivElement>('.matches-box')
      if (!box) return
      const colapsado = box.classList.toggle('is-collapsed')
      boton.setAttribute('aria-expanded', String(!colapsado))
    })
  }
}

async function cargarDatos(): Promise<void> {
  setActiveMenu('grupos')
  renderEstado('Cargando grupos...')

  const { data: grupos, error: gruposError } = await supabase
    .from('mundial_grupos')
    .select('id, letra, nombre')
    .order('letra', { ascending: true })

  if (gruposError) {
    renderEstado(`Error cargando grupos: ${gruposError.message}`)
    return
  }

  const { data: partidos, error: partidosError } = await supabase
    .from('mundial_partidos')
    .select('id, grupo_id, jornada, equipo_local, equipo_visitante, fecha_hora')

  if (partidosError) {
    renderEstado(`Error cargando partidos: ${partidosError.message}`)
    return
  }

  renderGrupos(grupos ?? [], partidos ?? [])
}

menuGruposEl.addEventListener('click', () => {
  void cargarDatos()
})

menuEliminatoriasEl.addEventListener('click', () => {
  setActiveMenu('eliminatorias')
  renderEliminatorias()
})

void cargarDatos()
