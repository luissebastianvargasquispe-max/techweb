/* =========================================================
   MINUTO 90 PRO - JS COMPLETO (ESTILO ONEFOOTBALL + ESCUDOS)
   ========================================================= */

const STORAGE_KEYS = {
  USERS: 'm90_users',
  SESSION: 'm90_session',
  MATCHES: 'm90_matches',
  UPCOMING: 'm90_upcoming',
  TEAMS: 'm90_teams',
  LEAGUES: 'm90_leagues',
  NEWS: 'm90_news',
  UCL_STANDINGS: 'm90_ucl_standings',
  FAVORITE_TEAM: 'm90_favorite_team'
};

const DEFAULT_STADIUM_IMG = 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80';

// Catálogo de escudos vectoriales para clubes y selecciones
const TEAM_CRESTS = {
  'palmeiras': { primary: '#006437', secondary: '#FFFFFF', text: '#FFFFFF', code: 'SEP' },
  'se palmeiras': { primary: '#006437', secondary: '#FFFFFF', text: '#FFFFFF', code: 'SEP' },
  'estudiantes de la plata': { primary: '#C8102E', secondary: '#FFFFFF', text: '#FFFFFF', code: 'EDLP' },
  'real madrid': { primary: '#FFFFFF', secondary: '#C69C2B', text: '#111827', code: 'RMA' },
  'real madrid cf': { primary: '#FFFFFF', secondary: '#C69C2B', text: '#111827', code: 'RMA' },
  'psv eindhoven': { primary: '#ED1C24', secondary: '#FFFFFF', text: '#FFFFFF', code: 'PSV' },
  'arsenal': { primary: '#EF0107', secondary: '#FFFFFF', text: '#FFFFFF', code: 'ARS' },
  'arsenal fc': { primary: '#EF0107', secondary: '#FFFFFF', text: '#FFFFFF', code: 'ARS' },
  'borussia dortmund': { primary: '#FDE100', secondary: '#111827', text: '#111827', code: 'BVB' },
  'manchester city': { primary: '#6CABDD', secondary: '#1C2C5B', text: '#111827', code: 'MCI' },
  'napoli': { primary: '#0087DC', secondary: '#FFFFFF', text: '#FFFFFF', code: 'SSC' },
  'calcio como 1907': { primary: '#00539F', secondary: '#7CC4FA', text: '#FFFFFF', code: 'COM' },
  'aek atenas': { primary: '#F2B705', secondary: '#111827', text: '#111827', code: 'AEK' },
  'sabah': { primary: '#111827', secondary: '#D4AF37', text: '#FBBF24', code: 'SAB' },
  'fc barcelona': { primary: '#A50044', secondary: '#004D98', text: '#EDBB00', code: 'FCB' },
  'psg': { primary: '#004170', secondary: '#DA291C', text: '#FFFFFF', code: 'PSG' },
  'parís saint-germain': { primary: '#004170', secondary: '#DA291C', text: '#FFFFFF', code: 'PSG' },
  'roma': { primary: '#8E1F2F', secondary: '#F0B63A', text: '#F0B63A', code: 'ASR' },
  'sporting cp': { primary: '#008057', secondary: '#FFFFFF', text: '#FFFFFF', code: 'SCP' },
  'manchester united': { primary: '#DA291C', secondary: '#FBE122', text: '#FFFFFF', code: 'MUN' },
  'lille': { primary: '#E01E37', secondary: '#1D3557', text: '#FFFFFF', code: 'LOSC' },
  'losc lille': { primary: '#E01E37', secondary: '#1D3557', text: '#FFFFFF', code: 'LOSC' },
  'bayern de múnich': { primary: '#DC052D', secondary: '#0066B2', text: '#FFFFFF', code: 'FCB' },
  'club brujas': { primary: '#0054A6', secondary: '#111827', text: '#FFFFFF', code: 'CLU' },
  'liverpool': { primary: '#C8102E', secondary: '#00B2A9', text: '#FFFFFF', code: 'LFC' },
  'everton': { primary: '#003399', secondary: '#FFFFFF', text: '#FFFFFF', code: 'EVE' },
  'nottingham forest': { primary: '#DD0000', secondary: '#FFFFFF', text: '#FFFFFF', code: 'NFO' },
  'chelsea': { primary: '#034694', secondary: '#FFFFFF', text: '#FFFFFF', code: 'CFC' },
  'brentford': { primary: '#E30613', secondary: '#FFFFFF', text: '#FFFFFF', code: 'BRE' },
  'leeds united': { primary: '#FFFFFF', secondary: '#1D428A', text: '#1D428A', code: 'LEE' },
  'coventry city': { primary: '#75B2DD', secondary: '#111827', text: '#111827', code: 'COV' },
  'ipswich town': { primary: '#0033A0', secondary: '#FFFFFF', text: '#FFFFFF', code: 'IPS' },
  'aston villa': { primary: '#670E36', secondary: '#95BFE5', text: '#95BFE5', code: 'AVL' },
  'brighton & hove albion': { primary: '#0057B8', secondary: '#FFFFFF', text: '#FFFFFF', code: 'BHA' },
  'newcastle united': { primary: '#1F2937', secondary: '#FFFFFF', text: '#FFFFFF', code: 'NEW' },
  'fulham': { primary: '#FFFFFF', secondary: '#111827', text: '#111827', code: 'FUL' },
  'bournemouth': { primary: '#DA291C', secondary: '#111827', text: '#FFFFFF', code: 'BOU' },
  'sunderland': { primary: '#EB172B', secondary: '#FFFFFF', text: '#FFFFFF', code: 'SUN' },
  'tottenham hotspur': { primary: '#FFFFFF', secondary: '#132257', text: '#132257', code: 'THFC' },
  'crystal palace': { primary: '#1B458F', secondary: '#C4122E', text: '#FFFFFF', code: 'CRY' },
  'hull city': { primary: '#F5A623', secondary: '#111827', text: '#111827', code: 'HUL' },
  'real betis': { primary: '#00954C', secondary: '#FFFFFF', text: '#FFFFFF', code: 'BET' },
  'eslovenia': { primary: '#005DA4', secondary: '#ED1C24', text: '#FFFFFF', code: 'SVN' },
  'países bajos': { primary: '#F36C21', secondary: '#1D4ED8', text: '#FFFFFF', code: 'NED' },
  'finlandia': { primary: '#FFFFFF', secondary: '#003580', text: '#003580', code: 'FIN' },
  'italia': { primary: '#0064B0', secondary: '#FFFFFF', text: '#FFFFFF', code: 'ITA' },
  'ucrania': { primary: '#0057B7', secondary: '#FFD700', text: '#FFD700', code: 'UKR' },
  'inglaterra': { primary: '#FFFFFF', secondary: '#CF081F', text: '#CF081F', code: 'ENG' },
  'gales': { primary: '#D30731', secondary: '#00AB39', text: '#FFFFFF', code: 'WAL' },
  'noruega': { primary: '#BA0C2F', secondary: '#00205B', text: '#FFFFFF', code: 'NOR' }
};

function getCrestHTML(teamName, sizeClass = '') {
  const key = (teamName || '').toLowerCase().trim();
  const c = TEAM_CRESTS[key] || {
    primary: '#087BFF',
    secondary: '#00CFFF',
    text: '#FFFFFF',
    code: (teamName || 'FC').slice(0, 3).toUpperCase()
  };

  return `
    <span class="crest ${sizeClass}" title="${teamName}">
      <svg class="crest__svg" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 3 L41 9.5 V23.5 C41 34.8 33.8 42.2 24 45.5 C14.2 42.2 7 34.8 7 23.5 V9.5 Z"
              fill="${c.primary}" stroke="${c.secondary}" stroke-width="2.6"/>
        <text x="24" y="28.5" text-anchor="middle" fill="${c.text}"
              font-family="Montserrat, Inter, sans-serif" font-weight="900" font-size="${c.code.length > 3 ? '9.5' : '11.5'}">
          ${c.code}
        </text>
      </svg>
    </span>
  `;
}

function seedFreshFootballData(force = false) {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const defaultUsers = [
      { id: 1, name: 'Admin Minuto 90', email: 'admin@minuto90.com', password: '123', role: 'Administrador' }
    ];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
  }

  if (force || !localStorage.getItem(STORAGE_KEYS.MATCHES)) {
    const latestMatches = [
      { id: 201, league: 'CONMEBOL Libertadores • Final', home: 'Estudiantes de La Plata', away: 'Palmeiras', score: '0 - 1', status: 'FINALIZADO • 28 NOV • Montevideo (Gol: R. Sosa 52\')', image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80' },
      { id: 202, league: 'UEFA Champions League • J5', home: 'Real Madrid', away: 'PSV Eindhoven', score: '5 - 1', status: 'FINALIZADO • 24 NOV • Bernabéu', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { id: 203, league: 'UEFA Champions League • J5', home: 'Arsenal', away: 'Borussia Dortmund', score: '1 - 1', status: 'FINALIZADO • 24 NOV • Emirates Stadium', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 204, league: 'UEFA Champions League • J5', home: 'Manchester City', away: 'Napoli', score: '2 - 2', status: 'FINALIZADO • 24 NOV • Etihad Stadium', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' },
      { id: 205, league: 'UEFA Champions League • J5', home: 'Calcio Como 1907', away: 'AEK Atenas', score: '1 - 0', status: 'FINALIZADO • 24 NOV • Giuseppe Sinigaglia', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=900&q=80' },
      { id: 206, league: 'UEFA Champions League • J5', home: 'Sabah', away: 'FC Barcelona', score: '1 - 4', status: 'FINALIZADO • 25 NOV • Bakú', image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=900&q=80' },
      { id: 207, league: 'UEFA Champions League • J5', home: 'París Saint-Germain', away: 'Roma', score: '2 - 2', status: 'FINALIZADO • 25 NOV • Parque de los Príncipes', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { id: 208, league: 'UEFA Champions League • J5', home: 'Sporting CP', away: 'Manchester United', score: '2 - 2', status: 'FINALIZADO • 25 NOV • José Alvalade', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 209, league: 'UEFA Champions League • J5', home: 'Lille', away: 'Bayern de Múnich', score: '2 - 1', status: 'FINALIZADO • 25 NOV • Pierre-Mauroy', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' },
      { id: 210, league: 'UEFA Champions League • J5', home: 'Club Brujas', away: 'Liverpool', score: '0 - 3', status: 'FINALIZADO • 25 NOV • Jan Breydel', image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80' },
      { id: 211, league: 'Premier League • J12', home: 'Arsenal', away: 'Manchester City', score: '2 - 2', status: 'FINALIZADO • 29 NOV • Emirates Stadium', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 212, league: 'Premier League • J12', home: 'Everton', away: 'Liverpool', score: '1 - 1', status: 'FINALIZADO • 29 NOV • Hill Dickinson Stadium', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=900&q=80' },
      { id: 213, league: 'Premier League • J12', home: 'Nottingham Forest', away: 'Chelsea', score: '3 - 2', status: 'FINALIZADO • J12 • City Ground', image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=900&q=80' },
      { id: 214, league: 'Premier League • J12', home: 'Manchester United', away: 'Brentford', score: '0 - 4', status: 'FINALIZADO • J12 • Old Trafford', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { id: 215, league: 'Premier League • J12', home: 'Leeds United', away: 'Coventry City', score: '3 - 0', status: 'FINALIZADO • J12 • Elland Road', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' },
      { id: 216, league: 'Premier League • J12', home: 'Ipswich Town', away: 'Aston Villa', score: '2 - 2', status: 'FINALIZADO • J12 • Portman Road', image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80' },
      { id: 217, league: 'Premier League • J12', home: 'Brighton & Hove Albion', away: 'Newcastle United', score: '0 - 1', status: 'FINALIZADO • J12 • Brighton Stadium', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 218, league: 'Premier League • J12', home: 'Fulham', away: 'Bournemouth', score: '1 - 2', status: 'FINALIZADO • J12 • Craven Cottage', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=900&q=80' },
      { id: 219, league: 'Premier League • J12', home: 'Sunderland', away: 'Tottenham Hotspur', score: '0 - 2', status: 'FINALIZADO • J12 • Estadio de Luz', image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=900&q=80' },
      { id: 220, league: 'Premier League • J12', home: 'Crystal Palace', away: 'Hull City', score: '2 - 3', status: 'FINALIZADO • J12 • Selhurst Park', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' }
    ];
    localStorage.setItem(STORAGE_KEYS.MATCHES, JSON.stringify(latestMatches));
  }

  if (force || !localStorage.getItem(STORAGE_KEYS.UPCOMING)) {
    const upcomingMatches = [
      { id: 301, league: 'Premier League • J13', home: 'Coventry City', away: 'Ipswich Town', score: 'VS', status: 'MAR 1 DIC • 16:00 BOT', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 302, league: 'Premier League • J13', home: 'Manchester City', away: 'Leeds United', score: 'VS', status: 'MIÉ 2 DIC • 15:30 BOT', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { id: 303, league: 'Premier League • J13', home: 'Liverpool', away: 'Sunderland', score: 'VS', status: 'MIÉ 2 DIC • 15:30 BOT', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' },
      { id: 304, league: 'Premier League • J13', home: 'Chelsea', away: 'Crystal Palace', score: 'VS', status: 'MIÉ 2 DIC • 15:30 BOT', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=900&q=80' },
      { id: 305, league: 'Premier League • J13', home: 'Brentford', away: 'Arsenal', score: 'VS', status: 'MIÉ 2 DIC • 16:15 BOT', image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=900&q=80' },
      { id: 306, league: 'Clasificación Femenina UEFA', home: 'Eslovenia', away: 'Países Bajos', score: 'VS', status: 'MAR 1 DIC • 12:00 BOT', image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80' },
      { id: 307, league: 'Clasificación Femenina UEFA', home: 'Finlandia', away: 'Italia', score: 'VS', status: 'MAR 1 DIC • 12:30 BOT', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { id: 308, league: 'Clasificación Femenina UEFA', home: 'Ucrania', away: 'Inglaterra', score: 'VS', status: 'MAR 1 DIC • 13:00 BOT', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 309, league: 'Clasificación Femenina UEFA', home: 'Gales', away: 'Noruega', score: 'VS', status: 'MAR 1 DIC • 15:15 BOT', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' }
    ];
    localStorage.setItem(STORAGE_KEYS.UPCOMING, JSON.stringify(upcomingMatches));
  }

  if (force || !localStorage.getItem(STORAGE_KEYS.UCL_STANDINGS)) {
    const uclStandings = [
      { pos: 1, team: 'Real Madrid', pj: 5, pg: 5, pe: 0, pp: 0, gf: 18, gc: 8, pts: 15 },
      { pos: 2, team: 'PSG', pj: 5, pg: 4, pe: 1, pp: 0, gf: 22, gc: 7, pts: 13 },
      { pos: 3, team: 'Calcio Como 1907', pj: 5, pg: 4, pe: 0, pp: 1, gf: 20, gc: 6, pts: 12 },
      { pos: 4, team: 'FC Barcelona', pj: 5, pg: 4, pe: 0, pp: 1, gf: 18, gc: 7, pts: 12 },
      { pos: 5, team: 'Liverpool', pj: 5, pg: 4, pe: 0, pp: 1, gf: 17, gc: 10, pts: 12 },
      { pos: 6, team: 'Real Betis', pj: 5, pg: 4, pe: 0, pp: 1, gf: 10, gc: 6, pts: 12 },
      { pos: 7, team: 'Arsenal', pj: 5, pg: 3, pe: 2, pp: 0, gf: 9, gc: 4, pts: 11 },
      { pos: 8, team: 'Manchester City', pj: 5, pg: 3, pe: 1, pp: 1, gf: 14, gc: 9, pts: 10 }
    ];
    localStorage.setItem(STORAGE_KEYS.UCL_STANDINGS, JSON.stringify(uclStandings));
  }

  if (force || !localStorage.getItem(STORAGE_KEYS.TEAMS)) {
    const latestTeams = [
      { id: 'pal', name: 'Palmeiras', country: 'Brasil', titles: 'Campeón Copa Libertadores 2026 (1-0 a Estudiantes)', stadium: 'Allianz Parque', image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80' },
      { id: 'rm', name: 'Real Madrid', country: 'España', titles: '15 Champions • Líder UCL (15 pts • 5-1 a PSV)', stadium: 'Santiago Bernabéu', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { id: 'ars', name: 'Arsenal', country: 'Inglaterra', titles: 'Líder Premier League (29 pts • 2-2 vs City)', stadium: 'Emirates Stadium', image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { id: 'fcb', name: 'FC Barcelona', country: 'España', titles: '5 Champions • Victoria 1-4 ante Sabah en UCL', stadium: 'Spotify Camp Nou', image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' },
      { id: 'lille', name: 'Lille', country: 'Francia', titles: 'Triunfo 2-1 ante Bayern de Múnich en J5 UCL', stadium: 'Estadio Pierre-Mauroy', image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=900&q=80' },
      { id: 'como', name: 'Calcio Como 1907', country: 'Italia', titles: '1-0 a AEK Atenas • Revelación Top 3 en UCL', stadium: 'Giuseppe Sinigaglia', image: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=900&q=80' }
    ];
    localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(latestTeams));
  }

  if (force || !localStorage.getItem(STORAGE_KEYS.LEAGUES)) {
    const latestLeagues = [
      { name: 'CONMEBOL Libertadores', region: 'Sudamérica • Final 2026', leader: 'Palmeiras (Campeón 1-0)', teamsCount: 32, image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80' },
      { name: 'UEFA Champions League', region: 'Europa • Fase Liga (J5)', leader: 'Real Madrid (15 pts)', teamsCount: 36, image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80' },
      { name: 'Premier League', region: 'Inglaterra • Jornada 12', leader: 'Arsenal (29 pts)', teamsCount: 20, image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80' },
      { name: 'Clasificación Femenina UEFA', region: 'Europa • Ronda 2 Mundial 2027', leader: 'Arranca 1 de diciembre', teamsCount: 24, image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80' }
    ];
    localStorage.setItem(STORAGE_KEYS.LEAGUES, JSON.stringify(latestLeagues));
  }

  if (force || !localStorage.getItem(STORAGE_KEYS.NEWS)) {
    const latestNews = [
      {
        category: 'COPA LIBERTADORES',
        title: 'Palmeiras campeón en Montevideo: 1-0 a Estudiantes con gol de Ramón Sosa',
        date: '28 de noviembre de 2026 • Estadio Centenario',
        summary: 'Ramón Sosa anotó a los 52 minutos (tras revisión VAR) para darle el título continental a Palmeiras frente a Estudiantes de La Plata.',
        image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=900&q=80'
      },
      {
        category: 'CHAMPIONS LEAGUE • J5',
        title: 'Real Madrid golea 5-1 a PSV; Lille vence 2-1 al Bayern y PSG iguala 2-2 con Roma',
        date: '24 y 25 de noviembre de 2026',
        summary: 'También destacaron el 1-4 del FC Barcelona ante Sabah, el 0-3 del Liverpool en Brujas, el 2-2 entre City y Napoli, y el 2-2 de Sporting y United.',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=80'
      },
      {
        category: 'PREMIER LEAGUE • J12',
        title: 'Empate 2-2 entre Arsenal y Manchester City; Brentford sorprende 0-4 en Old Trafford',
        date: '27 al 29 de noviembre de 2026',
        summary: 'Everton y Liverpool empataron 1-1, Forest superó 3-2 a Chelsea y Tottenham ganó 0-2 en Sunderland. La Jornada 13 inicia el martes 1 de diciembre.',
        image: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=900&q=80'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.NEWS, JSON.stringify(latestNews));
  }
}

const getData = (key) => JSON.parse(localStorage.getItem(key)) || [];
const saveData = (key, data) => localStorage.setItem(key, JSON.stringify(data));

function updateHeaderAuth() {
  const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION));
  const authContainer = document.getElementById('header-auth');
  if (!authContainer) return;

  if (session) {
    authContainer.innerHTML = `
      <span class="header__user-badge">Hola, ${session.name.split(' ')[0]}</span>
      <a href="dashboard.html" class="header__btn">Panel</a>
      <button type="button" class="header__btn header__btn--logout" id="btn-logout">Salir</button>
    `;
    document.getElementById('btn-logout').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
      window.location.href = 'index.html';
    });
  } else {
    authContainer.innerHTML = `
      <a href="partidos.html" class="header__search-btn" aria-label="Buscar partidos">🔍</a>
      <a href="login.html" class="header__btn">👤 Ingresar</a>
    `;
  }
}

function initBurgerMenu() {
  const burgerBtn = document.getElementById('burger-btn');
  const navMenu = document.getElementById('main-nav');
  if (!burgerBtn || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove('header__nav--open');
    burgerBtn.classList.remove('header__burger--open');
    burgerBtn.setAttribute('aria-expanded', 'false');
    burgerBtn.textContent = '☰';
  };

  burgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('header__nav--open');
    burgerBtn.classList.toggle('header__burger--open', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
    burgerBtn.textContent = isOpen ? '✕' : '☰';
  });

  navMenu.querySelectorAll('.header__nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

function renderHomeNewsStrip() {
  const strip = document.getElementById('home-news-strip');
  if (!strip) return;

  const items = [
    {
      chip: 'Libertadores',
      title: 'Palmeiras campeón en Montevideo tras vencer 1-0 a Estudiantes',
      meta: 'Hace 1 día',
      img: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=700&q=80'
    },
    {
      chip: 'Champions League',
      title: 'Real Madrid golea 5-1 a PSV y lidera la fase liga con 15 puntos',
      meta: 'Hace 2 días',
      img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=700&q=80'
    },
    {
      chip: 'Premier League',
      title: 'Arsenal y Manchester City empatan 2-2 en un duelo vibrante',
      meta: 'Hace 1 día',
      img: 'https://images.unsplash.com/photo-1508098682722-ef99c436da85?auto=format&fit=crop&w=700&q=80'
    },
    {
      chip: 'Europa',
      title: 'Lille sorprende 2-1 al Bayern y Barcelona gana 1-4 en Bakú',
      meta: 'Hace 2 días',
      img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=700&q=80'
    }
  ];

  strip.innerHTML = items.map(n => `
    <article class="news-card">
      <div class="news-card__media">
        <img src="${n.img}" alt="${n.chip}" class="news-card__img">
        <span class="news-card__chip">${n.chip}</span>
      </div>
      <div class="news-card__body">
        <h3 class="news-card__headline">${n.title}</h3>
        <p class="news-card__meta">${n.meta}</p>
      </div>
    </article>
  `).join('');
}

function renderMatchCards(containerId, sourceKey, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let matches = getData(sourceKey);
  if (limit) matches = matches.slice(0, limit);

  container.innerHTML = matches.map(m => {
    const parts = (m.status || '').split('•').map(s => s.trim());
    const shortStatus = parts.slice(0, 2).join(' • ') || 'FINALIZADO';
    const extraDetail = parts.slice(2).join(' • ');

    return `
      <article class="card">
        <div class="card__bg" style="background-image: url('${m.image || DEFAULT_STADIUM_IMG}')"></div>
        <div class="card__overlay"></div>

        <div class="card__top">
          <span class="card__tag">${m.league}</span>
          <span class="card__status-pill">${shortStatus}</span>
        </div>

        <div class="match-box">
          <div class="match-box__side">
            ${getCrestHTML(m.home)}
            <span class="match-box__team">${m.home}</span>
          </div>

          <span class="match-box__score">${m.score}</span>

          <div class="match-box__side match-box__side--away">
            <span class="match-box__team">${m.away}</span>
            ${getCrestHTML(m.away)}
          </div>
        </div>

        ${extraDetail ? `<p class="card__meta">${extraDetail}</p>` : ''}
      </article>
    `;
  }).join('');
}

function renderUclStandings() {
  const tbody = document.getElementById('ucl-standings-body');
  if (!tbody) return;

  const standings = getData(STORAGE_KEYS.UCL_STANDINGS);
  tbody.innerHTML = standings.map(row => `
    <tr>
      <td><strong>#${row.pos}</strong></td>
      <td>
        <span class="table-team-cell">
          ${getCrestHTML(row.team, 'crest--sm')}
          <strong>${row.team}</strong>
        </span>
      </td>
      <td>${row.pj}</td>
      <td>${row.pg}</td>
      <td>${row.pe}</td>
      <td>${row.pp}</td>
      <td>${row.gf}:${row.gc}</td>
      <td><strong style="color: var(--color-cyan-tech);">${row.pts} pts</strong></td>
    </tr>
  `).join('');
}

function renderLeagues() {
  const container = document.getElementById('leagues-grid');
  if (!container) return;

  const leagues = getData(STORAGE_KEYS.LEAGUES);
  container.innerHTML = leagues.map(l => `
    <article class="card">
      <div class="card__bg" style="background-image: url('${l.image || DEFAULT_STADIUM_IMG}')"></div>
      <div class="card__overlay"></div>
      <div>
        <span class="card__tag">${l.region}</span>
        <h3 class="card__title">${l.name}</h3>
        <p class="card__meta">Equipos/selecciones: <strong>${l.teamsCount}</strong></p>
      </div>
      <div class="card__score">
        <span>Estado/Líder:</span>
        <span class="card__score-result">${l.leader}</span>
      </div>
    </article>
  `).join('');
}

function renderTeams(containerId, isFavoritePage = false) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const teams = getData(STORAGE_KEYS.TEAMS);
  const favId = localStorage.getItem(STORAGE_KEYS.FAVORITE_TEAM);

  container.innerHTML = teams.map(t => {
    const isFav = favId === t.id;
    return `
      <article class="card">
        <div class="card__bg" style="background-image: url('${t.image || DEFAULT_STADIUM_IMG}')"></div>
        <div class="card__overlay"></div>
        <div>
          <span class="card__tag">${t.country}</span>
          <div class="card__team-header">
            ${getCrestHTML(t.name, 'crest--lg')}
            <h3 class="card__title" style="margin-bottom: 0;">${t.name}</h3>
          </div>
          <p class="card__meta">Estadio: ${t.stadium}<br>${t.titles}</p>
        </div>
        <button type="button" class="card__btn ${isFav ? 'card__btn--active' : ''}" onclick="setFavoriteTeam('${t.id}')">
          ${isFav ? '★ Equipo Favorito Seleccionado' : '☆ Elegir como Favorito'}
        </button>
      </article>
    `;
  }).join('');

  if (isFavoritePage) {
    const banner = document.getElementById('favorite-banner');
    const selectedTeam = teams.find(t => t.id === favId);
    if (banner) {
      banner.innerHTML = selectedTeam
        ? `${getCrestHTML(selectedTeam.name, 'crest--sm')} Tu equipo favorito guardado es <strong>${selectedTeam.name}</strong> (${selectedTeam.stadium}).`
        : 'Aún no has seleccionado tu equipo favorito. Elige uno debajo para guardarlo en LocalStorage.';
    }
  }
}

window.setFavoriteTeam = function(teamId) {
  localStorage.setItem(STORAGE_KEYS.FAVORITE_TEAM, teamId);
  renderTeams('teams-grid', false);
  renderTeams('favorite-teams-grid', true);
};

function renderNews() {
  const container = document.getElementById('news-grid');
  if (!container) return;

  const news = getData(STORAGE_KEYS.NEWS);
  container.innerHTML = news.map(n => `
    <article class="card">
      <div class="card__bg" style="background-image: url('${n.image || DEFAULT_STADIUM_IMG}')"></div>
      <div class="card__overlay"></div>
      <div>
        <span class="card__tag">${n.category}</span>
        <h3 class="card__title">${n.title}</h3>
        <p class="card__meta">${n.date}</p>
        <p class="card__summary">${n.summary}</p>
      </div>
    </article>
  `).join('');
}

function initAuthForms() {
  const loginForm = document.getElementById('form-login');
  const registerForm = document.getElementById('form-register');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');

  if (!loginForm || !registerForm) return;

  tabLogin.addEventListener('click', () => {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    tabLogin.classList.add('auth-tabs__btn--active');
    tabRegister.classList.remove('auth-tabs__btn--active');
  });

  tabRegister.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    tabRegister.classList.add('auth-tabs__btn--active');
    tabLogin.classList.remove('auth-tabs__btn--active');
  });

  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value.trim();

    const users = getData(STORAGE_KEYS.USERS);
    if (users.some(u => u.email === email)) {
      alert('Este correo ya está registrado.');
      return;
    }

    const newUser = { id: Date.now(), name, email, password, role: 'Aficionado' };
    users.push(newUser);
    saveData(STORAGE_KEYS.USERS, users);
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(newUser));
    window.location.href = 'dashboard.html';
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value.trim();

    const users = getData(STORAGE_KEYS.USERS);
    const validUser = users.find(u => u.email === email && u.password === password);

    if (!validUser) {
      alert('Credenciales incorrectas. Usa admin@minuto90.com / 123 o regístrate.');
      return;
    }

    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(validUser));
    window.location.href = 'dashboard.html';
  });
}

function initDashboard() {
  const dashboardContainer = document.getElementById('dashboard-app');
  if (!dashboardContainer) return;

  const session = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION));
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  const updateStatsAndTables = () => {
    const matches = getData(STORAGE_KEYS.MATCHES);
    const users = getData(STORAGE_KEYS.USERS);
    const teams = getData(STORAGE_KEYS.TEAMS);

    document.getElementById('stat-matches').textContent = matches.length;
    document.getElementById('stat-users').textContent = users.length;
    document.getElementById('stat-teams').textContent = teams.length;

    const matchesTable = document.getElementById('dash-matches-body');
    matchesTable.innerHTML = matches.map(m => `
      <tr>
        <td>${m.league}</td>
        <td>
          <span class="table-team-cell">
            ${getCrestHTML(m.home, 'crest--sm')}
            <strong>${m.home} vs ${m.away}</strong>
            ${getCrestHTML(m.away, 'crest--sm')}
          </span>
        </td>
        <td>${m.score}</td>
        <td>${m.status}</td>
        <td><button class="btn-delete" onclick="deleteMatch(${m.id})">Eliminar</button></td>
      </tr>
    `).join('');

    const usersTable = document.getElementById('dash-users-body');
    usersTable.innerHTML = users.map(u => `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
      </tr>
    `).join('');
  };

  const formAddMatch = document.getElementById('form-add-match');
  formAddMatch.addEventListener('submit', (e) => {
    e.preventDefault();
    const matches = getData(STORAGE_KEYS.MATCHES);
    matches.unshift({
      id: Date.now(),
      league: document.getElementById('m-league').value.trim(),
      home: document.getElementById('m-home').value.trim(),
      away: document.getElementById('m-away').value.trim(),
      score: document.getElementById('m-score').value.trim(),
      status: 'REGISTRADO • NOV/DIC 2026',
      image: DEFAULT_STADIUM_IMG
    });
    saveData(STORAGE_KEYS.MATCHES, matches);
    formAddMatch.reset();
    updateStatsAndTables();
  });

  window.deleteMatch = function(id) {
    const filtered = getData(STORAGE_KEYS.MATCHES).filter(m => m.id !== id);
    saveData(STORAGE_KEYS.MATCHES, filtered);
    updateStatsAndTables();
  };

  updateStatsAndTables();
}

document.addEventListener('DOMContentLoaded', () => {
  seedFreshFootballData(false);
  updateHeaderAuth();
  initBurgerMenu();
  renderHomeNewsStrip();
  renderMatchCards('featured-matches-grid', STORAGE_KEYS.MATCHES, 3);
  renderMatchCards('all-matches-grid', STORAGE_KEYS.MATCHES);
  renderMatchCards('upcoming-matches-grid', STORAGE_KEYS.UPCOMING);
  renderUclStandings();
  renderLeagues();
  renderTeams('teams-grid', false);
  renderTeams('favorite-teams-grid', true);
  renderNews();
  initAuthForms();
  initDashboard();
});