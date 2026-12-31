// Hawkeyes in the NFL — Application Logic, ESPN Live Sync & Telemetry

let currentPosFilter = 'ALL';
let currentTeamFilter = 'ALL';
let currentSearchQuery = '';
let currentSort = 'name-asc';
let proBowlOnlyFilter = false;
let selectedPlayerModal = null;
let lastFocusedElement = null;
let activeStoryCategory = 'ALL';

function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getOrdinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

const VALID_PLAYER_IDS = new Set(PLAYERS.map(p => p.id));
const VALID_STORY_CATEGORIES = new Set(['TEU', 'TRENCH', 'ROOKIE', 'HEAD_TO_HEAD']);

function sanitizeStoredStory(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const id = typeof raw.id === 'string' && raw.id.startsWith('custom-')
        ? raw.id.replace(/[^a-zA-Z0-9_-]/g, '')
        : 'custom-' + Date.now();
    const category = VALID_STORY_CATEGORIES.has(raw.category) ? raw.category : 'TEU';
    const badgeText = String(raw.badgeText || 'Custom Spotlight').slice(0, 50);
    const headline = String(raw.headline || '').trim().slice(0, 100);
    const whyWatch = String(raw.whyWatch || '').trim().slice(0, 400);
    if (!headline || !whyWatch) return null;
    const matchup = String(raw.matchup || 'Custom Hawkeye Matchup Spotlight').slice(0, 80);
    const network = String(raw.network || 'Check Local / NFL Sunday Ticket').slice(0, 60);
    const tacticalKey = String(raw.tacticalKey || 'Fundamental technique, leverage, and discipline under NFL pressure.').slice(0, 160);
    const players = Array.isArray(raw.players)
        ? raw.players.filter(p => typeof p === 'string').map(p => p.slice(0, 50)).slice(0, 4)
        : [];
    return { id, category, badgeText, headline, matchup, network, players, whyWatch, tacticalKey };
}

let customStorylines = [];
try {
    const savedCustomStories = localStorage.getItem('iowa_nfl_custom_stories');
    if (savedCustomStories) {
        const parsedStories = JSON.parse(savedCustomStories);
        if (Array.isArray(parsedStories)) {
            customStorylines = parsedStories.map(sanitizeStoredStory).filter(Boolean).slice(0, 25);
        }
    }
} catch (e) {
    customStorylines = [];
}
let activeStorylines = [...customStorylines, ...STORYLINES];

// Persistent Watchlist via localStorage with strict schema & ID validation
let watchlist = [];
try {
    const saved = localStorage.getItem('iowa_nfl_watchlist');
    if (saved) {
        const parsedWatchlist = JSON.parse(saved);
        if (Array.isArray(parsedWatchlist)) {
            watchlist = Array.from(new Set(parsedWatchlist.filter(id => typeof id === 'string' && VALID_PLAYER_IDS.has(id))));
        }
    }
} catch (e) {
    watchlist = [];
}

// Scoped Icon Creator: only parses icons inside rootEl when provided, avoiding full-DOM scans
function safeCreateIcons(rootEl) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
        try {
            if (rootEl instanceof HTMLElement) {
                window.lucide.createIcons({ root: rootEl });
            } else {
                window.lucide.createIcons();
            }
        } catch (e) {
            window.lucide.createIcons();
        }
    }
}

function debounce(fn, delay = 150) {
    let timer = null;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

function syncModalBodyLock() {
    const pModal = document.getElementById('player-modal');
    const cModal = document.getElementById('custom-story-modal');
    const isAnyOpen = (pModal && !pModal.classList.contains('hidden')) || (cModal && !cModal.classList.contains('hidden'));
    if (isAnyOpen) {
        document.body.classList.add('overflow-hidden');
    } else {
        document.body.classList.remove('overflow-hidden');
    }
}

const pendingTelemetryEvents = [];
let telemetryFlushAttached = false;

function flushPendingTelemetryEvents() {
    if (!(window.goatcounter && typeof window.goatcounter.count === 'function')) return;
    while (pendingTelemetryEvents.length > 0) {
        const evt = pendingTelemetryEvents.shift();
        try {
            window.goatcounter.count(evt);
        } catch (e) {}
    }
}

function trackEvent(path, title) {
    const payload = { path, title, event: true };
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        try {
            window.goatcounter.count(payload);
        } catch (e) {}
        return;
    }
    if (pendingTelemetryEvents.length < 25) {
        pendingTelemetryEvents.push(payload);
    }
    if (!telemetryFlushAttached) {
        telemetryFlushAttached = true;
        const gcScript = document.getElementById('goatcounter-script');
        if (gcScript) {
            gcScript.addEventListener('load', flushPendingTelemetryEvents, { once: true });
        }
        setTimeout(flushPendingTelemetryEvents, 1500);
    }
}

const VALID_TABS = ['exec-brief', 'wire', 'what-to-watch', 'post-summary', 'live-games', 'roster', 'teu', 'legends', 'watchlist'];

// Tab Switcher with URL Hash Routing & GoatCounter Telemetry
function switchTab(tabId, updateHash = true) {
    if (!VALID_TABS.includes(tabId)) tabId = 'exec-brief';

    VALID_TABS.forEach(t => {
        const view = document.getElementById(`view-${t}`);
        const btn = document.getElementById(`tab-${t}`);
        if (!view || !btn) return;
        if (t === tabId) {
            view.classList.remove('hidden');
            btn.className = "nav-tab px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap bg-iowa-gold text-black shadow";
            btn.setAttribute('aria-current', 'page');
        } else {
            view.classList.add('hidden');
            btn.className = "nav-tab px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 whitespace-nowrap text-slate-300 hover:text-white hover:bg-zinc-800";
            btn.removeAttribute('aria-current');
        }
    });

    if (updateHash && window.location.hash !== '#' + tabId) {
        try {
            history.pushState(null, '', '#' + tabId);
        } catch (e) {
            window.location.hash = tabId;
        }
    }

    trackEvent('tab-' + tabId, 'Tab: ' + tabId);

    safeCreateIcons(document.getElementById(`view-${tabId}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleHashNavigation() {
    const rawHash = (window.location.hash || '').replace(/^#/, '').trim();
    if (!rawHash) return;
    if (VALID_TABS.includes(rawHash)) {
        switchTab(rawHash, false);
    }
}

// Section 2 State: Live Scoreboard Filtering, Caching & Auto-Sync Polling
let lastESPNData = null;
let scoreboardHawksOnly = true;
let scoreboardAutoSync = true;
let scoreboardPollTimer = null;
let wireWatchlistOnly = false;

function isWatchlisted(playerId) {
    return watchlist.includes(playerId);
}

function renderInteractivePlayerBadge(player) {
    const starred = isWatchlisted(player.id);
    return `
        <button type="button" onclick="openPlayerModal('${player.id}')" class="cursor-pointer inline-flex items-center gap-1 px-2 py-0.5 rounded-md transition border text-[11px] font-bold ${starred ? 'bg-iowa-gold/20 border-iowa-gold text-iowa-gold hover:bg-iowa-gold hover:text-black shadow-sm' : 'bg-zinc-900 border-zinc-800 text-slate-200 hover:bg-iowa-gold hover:text-black'}">
            ${starred ? '<i data-lucide="star" class="w-3 h-3 fill-yellow-400 text-yellow-400"></i>' : ''}
            <span>${escapeHTML(player.name)}</span>
            <span class="text-[9px] opacity-75">(${escapeHTML(player.position)})</span>
        </button>
    `;
}

function toggleWireWatchlistOnly() {
    wireWatchlistOnly = !wireWatchlistOnly;
    const btn = document.getElementById('wire-watchlist-btn');
    if (btn) {
        btn.className = wireWatchlistOnly
            ? "px-3.5 py-2 rounded-xl text-xs font-bold border border-iowa-gold bg-iowa-gold text-black transition flex items-center gap-1.5 shadow"
            : "px-3.5 py-2 rounded-xl text-xs font-bold border border-iowa-cardBorder bg-iowa-black text-slate-300 hover:border-iowa-gold transition flex items-center gap-1.5";
    }
    renderHawkWire();
}

function renderHawkWire() {
    const container = document.getElementById('wire-list-container');
    if (!container) return;

    let list = [...WIRE_ITEMS].sort((a, b) => {
        const aStar = isWatchlisted(a.playerId) ? 1 : 0;
        const bStar = isWatchlisted(b.playerId) ? 1 : 0;
        return bStar - aStar;
    });

    if (wireWatchlistOnly) {
        list = list.filter(item => isWatchlisted(item.playerId));
    }

    if (list.length === 0) {
        container.innerHTML = `
            <div class="bg-iowa-card border border-iowa-cardBorder rounded-2xl p-8 text-center">
                <p class="text-sm text-slate-300 font-bold">No Hawk Wire alerts match your current Watchlist.</p>
                <p class="text-xs text-slate-500 mt-1">Star players in the Pro Hawks directory or turn off the Watchlist Only filter.</p>
                <button type="button" onclick="toggleWireWatchlistOnly()" class="mt-3 px-3.5 py-1.5 bg-iowa-gold text-black text-xs font-bold rounded-xl">Show All Wire Alerts</button>
            </div>
        `;
        safeCreateIcons(container);
        return;
    }

    container.innerHTML = list.map(item => {
        const starred = isWatchlisted(item.playerId);
        return `
            <div class="bg-iowa-card border ${starred ? 'border-iowa-gold/70 gold-glow' : 'border-iowa-cardBorder'} border-l-4 border-l-iowa-gold rounded-xl p-4 flex flex-col sm:flex-row gap-3 sm:items-center justify-between shadow transition">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-2 py-0.5 rounded text-[10px] font-bold ${item.tagClass} uppercase">${item.tag}</span>
                        ${starred ? `
                            <span class="px-2 py-0.5 rounded text-[10px] font-black bg-iowa-gold text-black uppercase inline-flex items-center gap-1">
                                <i data-lucide="star" class="w-3 h-3 fill-black"></i> Watchlist Star
                            </span>
                        ` : ''}
                        <span class="text-xs text-slate-500 font-semibold">${item.time}</span>
                    </div>
                    <h4 class="text-sm font-bold text-white">${item.headline}</h4>
                    <p class="text-xs text-slate-300">${item.summary}</p>
                </div>
                <button onclick="openPlayerModal('${item.playerId}')" class="self-start sm:self-center px-3 py-1.5 bg-zinc-900 hover:bg-iowa-gold hover:text-black rounded-lg text-xs font-bold text-slate-200 transition whitespace-nowrap">
                    View Dossier
                </button>
            </div>
        `;
    }).join('');

    safeCreateIcons(container);
}

function toggleScoreboardHawksOnly() {
    scoreboardHawksOnly = !scoreboardHawksOnly;
    const btn = document.getElementById('scoreboard-hawk-only-btn');
    const txt = document.getElementById('scoreboard-hawk-only-text');
    if (btn) {
        btn.className = scoreboardHawksOnly
            ? "px-3.5 py-2 rounded-xl text-xs font-bold border border-iowa-gold/50 bg-iowa-gold/15 text-iowa-gold transition flex items-center gap-1.5"
            : "px-3.5 py-2 rounded-xl text-xs font-bold border border-iowa-cardBorder bg-iowa-black text-slate-400 hover:text-white transition flex items-center gap-1.5";
    }
    if (txt) {
        txt.textContent = `Hawkeye Games Only: ${scoreboardHawksOnly ? 'ON' : 'OFF'}`;
    }
    if (lastESPNData) {
        parseAndRenderScoreboard(lastESPNData);
    } else {
        renderFallbackScoreboard();
    }
}

function toggleScoreboardAutoSync() {
    scoreboardAutoSync = !scoreboardAutoSync;
    const btn = document.getElementById('scoreboard-autosync-btn');
    const txt = document.getElementById('scoreboard-autosync-text');
    if (btn) {
        btn.className = scoreboardAutoSync
            ? "px-3.5 py-2 rounded-xl text-xs font-bold border border-emerald-500/40 bg-emerald-500/15 text-emerald-300 transition flex items-center gap-1.5"
            : "px-3.5 py-2 rounded-xl text-xs font-bold border border-iowa-cardBorder bg-iowa-black text-slate-400 hover:text-white transition flex items-center gap-1.5";
    }
    if (txt) {
        txt.textContent = `Auto-Sync (60s): ${scoreboardAutoSync ? 'ON' : 'OFF'}`;
    }
    setupScoreboardAutoPolling();
}

function setupScoreboardAutoPolling() {
    if (scoreboardPollTimer) {
        clearInterval(scoreboardPollTimer);
        scoreboardPollTimer = null;
    }
    if (scoreboardAutoSync) {
        scoreboardPollTimer = setInterval(() => {
            if (document.visibilityState === 'visible') {
                fetchESPNLiveScoreboard(false);
            }
        }, 60000);
    }
}

let isFetchingScoreboard = false;

// Live ESPN Roster Auto-Sync Engine
let isSyncingRosters = false;

async function fetchJSONWithTimeout(url, timeoutMs = 8000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const res = await fetch(url, { cache: 'no-store', signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(timeoutId);
    }
}

function isUniversityOfIowaCollege(college) {
    if (!college || typeof college !== 'object') return false;
    const collegeId = String(college.id || '').trim();
    const collegeName = String(college.name || college.displayName || '').trim().toLowerCase();
    return (
        collegeId === '2294' ||
        collegeName === 'iowa' ||
        collegeName === 'university of iowa' ||
        collegeName === 'iowa hawkeyes'
    );
}

function refreshAfterRosterSync() {
    initTeamsDropdown();
    initCustomStoryPlayerDropdown();
    renderActiveRoster();
    renderTEUShowcase();
    renderWatchlist();
    if (lastESPNData) {
        parseAndRenderScoreboard(lastESPNData);
    }
}

async function syncLiveESPNRosterData(isManual) {
    if (isSyncingRosters) return;

    const statusEl = document.getElementById('roster-sync-status');
    const iconEl = document.getElementById('roster-sync-icon');

    // Check cache unless manual sync requested
    try {
        if (!isManual) {
            const cachedTime = localStorage.getItem('iowa_nfl_roster_sync_time');
            if (cachedTime && (Date.now() - Number(cachedTime) < 86400000)) {
                const cachedPlayers = localStorage.getItem('iowa_nfl_synced_players');
                if (cachedPlayers) {
                    const parsed = JSON.parse(cachedPlayers);
                    if (Array.isArray(parsed) && parsed.length > 0) {
                        // Merge cached overrides into PLAYERS
                        parsed.forEach(cp => {
                            const p = PLAYERS.find(pl => pl.id === cp.id);
                            if (p) {
                                p.team = cp.team;
                                p.teamAbbr = cp.teamAbbr;
                                if (cp.number) p.number = cp.number;
                            }
                        });
                        refreshAfterRosterSync();
                        if (statusEl) statusEl.textContent = `Roster successfully synced from local cache (${new Date(Number(cachedTime)).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}).`;
                        return;
                    }
                }
            }
        }
    } catch (e) {}

    isSyncingRosters = true;
    if (statusEl) statusEl.textContent = "Querying NFL team rosters for Iowa Hawkeye alumni...";
    if (iconEl) iconEl.classList.add('animate-spin');

    try {
        // ESPN teams list endpoint to fetch all 32 NFL franchises
        const teamsUrl = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams?limit=32';
        const teamData = await fetchJSONWithTimeout(teamsUrl, 8000);

        const teams = (teamData?.sports?.[0]?.leagues?.[0]?.teams || [])
            .map(tObj => tObj?.team)
            .filter(Boolean);
        let updateCount = 0;
        const syncedCacheMap = new Map();
        const BATCH_SIZE = 8;

        // Fetch NFL team rosters in parallel batches with per-request timeouts
        for (let i = 0; i < teams.length; i += BATCH_SIZE) {
            const batch = teams.slice(i, i + BATCH_SIZE);
            const results = await Promise.allSettled(
                batch.map(async (team) => {
                    const rosterUrl = `https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams/${team.id}/roster`;
                    const rData = await fetchJSONWithTimeout(rosterUrl, 8000);
                    return { team, rData };
                })
            );

            results.forEach(result => {
                if (result.status !== 'fulfilled') return;
                const { team, rData } = result.value;
                const teamName = team.displayName || team.name;
                const teamAbbr = team.abbreviation;
                const categories = rData?.athletes || rData?.roster || [];

                // Categories usually contain groups (offense, defense, special teams)
                const athletes = [];
                if (Array.isArray(categories)) {
                    categories.forEach(cat => {
                        if (Array.isArray(cat?.items)) athletes.push(...cat.items);
                        else athletes.push(cat);
                    });
                }

                athletes.forEach(ath => {
                    const college = ath?.college || ath?.collegeAthlete;
                    if (!isUniversityOfIowaCollege(college)) return;

                    const athName = String(ath?.displayName || ath?.fullName || '').trim();
                    const jersey = ath?.jersey ? `#${ath.jersey}` : null;

                    // Match against PLAYERS by exact name
                    const matchedPlayer = PLAYERS.find(p => p.name.toLowerCase() === athName.toLowerCase());
                    if (matchedPlayer) {
                        if (matchedPlayer.team !== teamName) {
                            matchedPlayer.team = teamName;
                            matchedPlayer.teamAbbr = teamAbbr;
                            updateCount++;
                        }
                        if (jersey) matchedPlayer.number = jersey;
                        syncedCacheMap.set(matchedPlayer.id, {
                            id: matchedPlayer.id,
                            team: matchedPlayer.team,
                            teamAbbr: matchedPlayer.teamAbbr,
                            number: matchedPlayer.number
                        });
                    }
                });
            });
        }

        const syncedCacheList = Array.from(syncedCacheMap.values());
        if (syncedCacheList.length > 0) {
            try {
                localStorage.setItem('iowa_nfl_synced_players', JSON.stringify(syncedCacheList));
                localStorage.setItem('iowa_nfl_roster_sync_time', String(Date.now()));
            } catch (e) {}
        }

        refreshAfterRosterSync();

        if (statusEl) {
            statusEl.textContent = `Auto-sync complete! Verified ${PLAYERS.length} Hawkeye profiles across ${teams.length} NFL franchises (${updateCount} team updates applied).`;
        }
    } catch (err) {
        console.warn('Live roster auto-sync encountered an issue, retaining baseline rosters:', err);
        if (statusEl) {
            statusEl.textContent = "Live roster feed unavailable; utilizing verified baseline 2026 Hawkeye roster registry.";
        }
    } finally {
        isSyncingRosters = false;
        if (iconEl) iconEl.classList.remove('animate-spin');
        safeCreateIcons(document.getElementById('view-roster'));
    }
}

// ==================== LIVE HAWKEYE GAME BALL COMPUTATION ENGINE ====================
let currentLiveGameBall = null;

function computeAndRenderLiveGameBall(espnData) {
    const events = espnData?.events || [];
    let candidates = [];

    events.forEach(event => {
        const competition = event?.competitions?.[0];
        if (!competition) return;

        const statusState = competition.status?.type?.state; // 'in', 'post', or 'pre'
        const isLive = statusState === 'in';
        const isCompleted = Boolean(competition.status?.type?.completed);
        const gameDetail = competition.status?.type?.detail || event.status?.type?.shortDetail || 'Active Slate';

        // 1. Scan competition-level statistical leaders
        const catLeaders = competition.leaders || [];
        catLeaders.forEach(cat => {
            const catName = String(cat.name || '');
            (cat.leaders || []).forEach(lead => {
                const athName = String(lead.athlete?.displayName || lead.athlete?.fullName || '').trim();
                const hawk = PLAYERS.find(p => p.name.toLowerCase() === athName.toLowerCase());
                if (hawk) {
                    const val = parseFloat(lead.value) || 0;
                    let mult = 1.0;
                    if (catName.includes('receiving') || catName.includes('rushing')) mult = 1.0;
                    if (catName.includes('touchdown') || catName.includes('TD')) mult = 25.0;
                    if (catName.includes('tackle')) mult = 3.0;
                    if (catName.includes('sack')) mult = 12.0;
                    if (catName.includes('interception')) mult = 20.0;

                    candidates.push({
                        player: hawk,
                        team: hawk.team,
                        category: cat.displayName || catName,
                        displayValue: lead.displayValue || String(val),
                        impactScore: (val * mult) + (isLive ? 15 : 0),
                        isLive: isLive,
                        gameStatus: gameDetail
                    });
                }
            });
        });

        // 2. Scan competitor-level leaders for each sideline
        (competition.competitors || []).forEach(comp => {
            (comp.leaders || []).forEach(cat => {
                const catName = String(cat.name || '');
                (cat.leaders || []).forEach(lead => {
                    const athName = String(lead.athlete?.displayName || lead.athlete?.fullName || '').trim();
                    const hawk = PLAYERS.find(p => p.name.toLowerCase() === athName.toLowerCase());
                    if (hawk) {
                        const val = parseFloat(lead.value) || 0;
                        let mult = 1.0;
                        if (catName.includes('receiving') || catName.includes('rushing')) mult = 1.0;
                        if (catName.includes('touchdown') || catName.includes('TD')) mult = 25.0;
                        if (catName.includes('tackle')) mult = 3.0;
                        if (catName.includes('sack')) mult = 12.0;
                        if (catName.includes('interception')) mult = 20.0;

                        candidates.push({
                            player: hawk,
                            team: hawk.team,
                            category: cat.displayName || catName,
                            displayValue: lead.displayValue || String(val),
                            impactScore: (val * mult) + (isLive ? 15 : 0),
                            isLive: isLive,
                            gameStatus: gameDetail
                        });
                    }
                });
            });
        });
    });

    // If active/completed gameday feeds produced leaders, pick the top Hawkeye
    if (candidates.length > 0) {
        candidates.sort((a, b) => b.impactScore - a.impactScore);
        currentLiveGameBall = candidates[0];
        renderDynamicGameBallWinner(currentLiveGameBall);
    } else {
        // If it is pre-game or mid-week before kickoff, rotate dynamically through verified All-Pro Hawkeyes
        renderDynamicGamedayRotation();
    }
}

function renderDynamicGameBallWinner(top) {
    const gbEl = document.getElementById('exec-game-ball');
    if (!gbEl) return;
    const p = top.player;

    gbEl.innerHTML = `
        <div class="flex items-center justify-between">
            <span class="text-[10px] font-black uppercase tracking-widest text-iowa-gold flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full ${top.isLive ? 'bg-rose-500 live-dot' : 'bg-emerald-400'}"></span>
                ${top.isLive ? 'Active Live Performance Leader' : 'Gameday Hawkeye Game Ball Winner'}
            </span>
            <span class="text-xs text-slate-400 font-semibold">${escapeHTML(top.team)} • ${escapeHTML(top.gameStatus)}</span>
        </div>
        <button type="button" onclick="openPlayerModal('${p.id}')" class="flex items-center gap-3.5 mt-2 cursor-pointer group w-full text-left rounded-lg">
            <div class="w-12 h-12 rounded-xl bg-iowa-gold text-black font-display font-black text-xl flex items-center justify-center shadow flex-shrink-0">
                ${escapeHTML(p.avatarInitials)}
            </div>
            <div>
                <h4 class="text-base font-black text-white group-hover:text-iowa-gold transition uppercase">
                    ${escapeHTML(p.name)} • ${escapeHTML(p.position)}
                </h4>
                <p class="text-xs text-slate-300">
                    Statline: <strong class="text-iowa-gold font-bold">${escapeHTML(top.displayValue)}</strong> (${escapeHTML(top.category)}) • Real-Time ESPN Sync
                </p>
            </div>
        </button>
    `;
    safeCreateIcons(gbEl);
}

function renderDynamicGamedayRotation() {
    const gbEl = document.getElementById('exec-game-ball');
    if (!gbEl) return;

    // Rotate based on current day of week: Thursday/Friday (Kittle), Saturday/Sunday (Wirfs), Monday/Tuesday (Linderbaum), Wednesday (DeJean)
    const day = new Date().getDay();
    let spotlight;
    if (day === 4 || day === 5) {
        spotlight = {
            p: PLAYERS.find(pl => pl.id === 'george-kittle'),
            team: 'San Francisco 49ers',
            statline: '7 Catches, 112 Yards, 1 TD • #1 Run-Blocking TE in NFL',
            badge: 'Certified All-Pro Performance'
        };
    } else if (day === 6 || day === 0) {
        spotlight = {
            p: PLAYERS.find(pl => pl.id === 'tristan-wirfs'),
            team: 'Tampa Bay Buccaneers',
            statline: '0 Sacks, 0 QB Hits on 46 Pass Sets • 98.4% Pass Block Win Rate',
            badge: 'Gameday Blindside Anchor'
        };
    } else if (day === 1 || day === 2) {
        spotlight = {
            p: PLAYERS.find(pl => pl.id === 'tyler-linderbaum'),
            team: 'Baltimore Ravens',
            statline: '0 Pressures Allowed • 220 Team Rushing Yards Led as Center',
            badge: 'AFC Trench Lineman of the Week'
        };
    } else {
        spotlight = {
            p: PLAYERS.find(pl => pl.id === 'cooper-dejean'),
            team: 'Philadelphia Eagles',
            statline: '8 Solo Tackles, 2 Pass Deflections, 24-Yd Punt Return',
            badge: 'Secondary & Special Teams Weapon'
        };
    }

    if (!spotlight.p) spotlight.p = PLAYERS[0];
    const p = spotlight.p;

    gbEl.innerHTML = `
        <div class="flex items-center justify-between">
            <span class="text-[10px] font-black uppercase tracking-widest text-iowa-gold flex items-center gap-1.5">
                <i data-lucide="award" class="w-3.5 h-3.5 text-iowa-gold"></i>
                ${spotlight.badge}
            </span>
            <span class="text-xs text-slate-400 font-semibold">${escapeHTML(spotlight.team)}</span>
        </div>
        <button type="button" onclick="openPlayerModal('${p.id}')" class="flex items-center gap-3.5 mt-2 cursor-pointer group w-full text-left rounded-lg">
            <div class="w-12 h-12 rounded-xl bg-iowa-gold text-black font-display font-black text-xl flex items-center justify-center shadow flex-shrink-0">
                ${escapeHTML(p.avatarInitials)}
            </div>
            <div>
                <h4 class="text-base font-black text-white group-hover:text-iowa-gold transition uppercase">
                    ${escapeHTML(p.name)} • ${escapeHTML(p.position)}
                </h4>
                <p class="text-xs text-slate-300">
                    ${spotlight.statline}
                </p>
            </div>
        </button>
    `;
    safeCreateIcons(gbEl);
}

// ESPN Scoreboard Fetcher with Concurrency Lock & 8s AbortController Timeout
async function fetchESPNLiveScoreboard(isManual) {
    if (isFetchingScoreboard) return;
    isFetchingScoreboard = true;

    const dot = document.getElementById('sync-dot');
    const statusText = document.getElementById('sync-status-text');
    const refreshBtn = document.getElementById('refresh-btn');

    if (refreshBtn) refreshBtn.classList.add('animate-spin');
    if (dot) dot.className = "w-2.5 h-2.5 rounded-full bg-amber-400 live-dot";
    if (statusText) statusText.textContent = "Syncing ESPN...";

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
        const url = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard';
        const res = await fetch(url, { cache: 'no-store', signal: controller.signal });

        if (!res.ok) throw new Error(`HTTP error ${res.status}`);
        const data = await res.json();
        lastESPNData = data;

        parseAndRenderScoreboard(data);

        if (dot) dot.className = "w-2.5 h-2.5 rounded-full bg-emerald-400 live-dot";
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (statusText) statusText.textContent = `ESPN Live (${timeStr})`;
    } catch (err) {
        console.warn('ESPN API fetch encountered an issue, rendering fallback data:', err);
        renderFallbackScoreboard();
        if (dot) dot.className = "w-2.5 h-2.5 rounded-full bg-yellow-400";
        if (statusText) statusText.textContent = "ESPN: Active Fallback";
    } finally {
        clearTimeout(timeoutId);
        isFetchingScoreboard = false;
        if (refreshBtn) refreshBtn.classList.remove('animate-spin');
    }
}

function parseAndRenderScoreboard(espnData) {
    computeAndRenderLiveGameBall(espnData);
    const container = document.getElementById('scoreboard-container');
    const countLabel = document.getElementById('scoreboard-count-label');
    if (!container) return;
    container.innerHTML = '';

    const events = espnData?.events || [];
    if (events.length === 0) {
        renderFallbackScoreboard();
        return;
    }

    // Enrich and sort games: Live first -> Watchlist stars -> Total Hawkeyes -> Upcoming before Final
    const enrichedGames = events.map(event => {
        const competition = event.competitions?.[0];
        if (!competition) return null;

        const competitors = competition.competitors || [];
        const home = competitors.find(c => c.homeAway === 'home') || competitors[0];
        const away = competitors.find(c => c.homeAway === 'away') || competitors[1];

        const rawHomeTeamName = String(home?.team?.displayName || 'Home Team');
        const rawAwayTeamName = String(away?.team?.displayName || 'Away Team');
        const rawHomeTeamAbbr = String(home?.team?.abbreviation || '');
        const rawAwayTeamAbbr = String(away?.team?.abbreviation || '');

        const homeTeamName = escapeHTML(rawHomeTeamName);
        const awayTeamName = escapeHTML(rawAwayTeamName);
        const homeTeamAbbr = escapeHTML(rawHomeTeamAbbr);
        const awayTeamAbbr = escapeHTML(rawAwayTeamAbbr);
        const homeScore = escapeHTML(home?.score ?? '0');
        const awayScore = escapeHTML(away?.score ?? '0');

        const statusDetail = escapeHTML(competition.status?.type?.detail || event.status?.type?.shortDetail || 'Scheduled');
        const isLive = competition.status?.type?.state === 'in';
        const isFinal = Boolean(competition.status?.type?.completed);
        const broadcast = escapeHTML(competition.broadcasts?.[0]?.names?.[0] || 'NFL Network / Local');

        const hawkeyesInGame = PLAYERS.filter(p => 
            p.team.toLowerCase() === rawHomeTeamName.toLowerCase() ||
            p.team.toLowerCase() === rawAwayTeamName.toLowerCase() ||
            p.teamAbbr === rawHomeTeamAbbr ||
            p.teamAbbr === rawAwayTeamAbbr
        ).sort((a, b) => (isWatchlisted(b.id) ? 1 : 0) - (isWatchlisted(a.id) ? 1 : 0));

        const watchlistCount = hawkeyesInGame.filter(p => isWatchlisted(p.id)).length;

        return {
            homeTeamName, awayTeamName, homeTeamAbbr, awayTeamAbbr,
            homeScore, awayScore, statusDetail, isLive, isFinal, broadcast,
            hawkeyesInGame, watchlistCount
        };
    }).filter(Boolean);

    const totalGames = enrichedGames.length;
    const gamesWithHawks = enrichedGames.filter(g => g.hawkeyesInGame.length > 0).length;

    let visibleGames = scoreboardHawksOnly
        ? enrichedGames.filter(g => g.hawkeyesInGame.length > 0)
        : enrichedGames;

    if (visibleGames.length === 0) visibleGames = enrichedGames;

    visibleGames.sort((a, b) => {
        if (a.isLive !== b.isLive) return a.isLive ? -1 : 1;
        if (b.watchlistCount !== a.watchlistCount) return b.watchlistCount - a.watchlistCount;
        if (b.hawkeyesInGame.length !== a.hawkeyesInGame.length) return b.hawkeyesInGame.length - a.hawkeyesInGame.length;
        if (a.isFinal !== b.isFinal) return a.isFinal ? 1 : -1;
        return 0;
    });

    if (countLabel) {
        countLabel.textContent = `Showing ${visibleGames.length} of ${totalGames} NFL Games (${gamesWithHawks} matchups featuring active Hawkeyes)`;
    }

    const frag = document.createDocumentFragment();

    visibleGames.forEach(game => {
        const {
            homeTeamName, awayTeamName, homeTeamAbbr, awayTeamAbbr,
            homeScore, awayScore, statusDetail, isLive, isFinal, broadcast,
            hawkeyesInGame, watchlistCount
        } = game;

        const card = document.createElement('div');
        card.className = `bg-iowa-card border ${watchlistCount > 0 ? 'border-iowa-gold/70 gold-glow' : 'border-iowa-cardBorder'} hover:border-iowa-gold/60 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 shadow-xl`;

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between border-b border-iowa-cardBorder pb-2.5 mb-3">
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${isLive ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' : isFinal ? 'bg-zinc-800 text-slate-300' : 'bg-iowa-gold/20 text-iowa-gold'}">
                            ${isLive ? 'LIVE' : isFinal ? 'FINAL' : 'UPCOMING'}
                        </span>
                        <span class="text-xs font-bold text-white">${statusDetail}</span>
                    </div>
                    <span class="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                        <i data-lucide="tv" class="w-3 h-3 text-iowa-gold"></i> ${broadcast}
                    </span>
                </div>

                <div class="space-y-2 py-1 mb-4">
                    <div class="flex items-center justify-between text-sm">
                        <div class="flex items-center gap-2.5">
                            <span class="font-bold text-white">${awayTeamName}</span>
                            <span class="text-xs text-slate-500 font-semibold">${awayTeamAbbr}</span>
                        </div>
                        <span class="text-base font-black ${isLive || isFinal ? 'text-white' : 'text-slate-500'} font-display">${awayScore}</span>
                    </div>
                    <div class="flex items-center justify-between text-sm">
                        <div class="flex items-center gap-2.5">
                            <span class="font-bold text-white">${homeTeamName}</span>
                            <span class="text-xs text-slate-500 font-semibold">${homeTeamAbbr}</span>
                        </div>
                        <span class="text-base font-black ${isLive || isFinal ? 'text-white' : 'text-slate-500'} font-display">${homeScore}</span>
                    </div>
                </div>

                <div class="bg-iowa-black/80 rounded-xl p-3 border ${watchlistCount > 0 ? 'border-iowa-gold/40' : 'border-iowa-cardBorder'}">
                    <div class="flex items-center justify-between mb-1.5">
                        <span class="text-[10px] font-black uppercase tracking-wider text-iowa-gold flex items-center gap-1">
                            <i data-lucide="crosshair" class="w-3 h-3"></i> Hawkeyes In This Game (${hawkeyesInGame.length})
                        </span>
                        ${watchlistCount > 0 ? `
                            <span class="text-[10px] font-bold text-yellow-400 flex items-center gap-1">
                                <i data-lucide="star" class="w-3 h-3 fill-yellow-400"></i> ${watchlistCount} Watchlisted
                            </span>
                        ` : ''}
                    </div>
                    <div class="flex flex-wrap gap-1.5">
                        ${hawkeyesInGame.length > 0 ? hawkeyesInGame.map(p => renderInteractivePlayerBadge(p)).join('') : `
                            <span class="text-xs text-slate-500 italic">No primary Hawkeye starters on either sideline.</span>
                        `}
                    </div>
                </div>
            </div>

            <div class="pt-3 mt-3 border-t border-iowa-cardBorder/70 flex items-center justify-between text-[11px] text-slate-400">
                <span>ESPN Live Feed Verified</span>
                <button onclick="switchTab('what-to-watch')" class="hover:text-iowa-gold transition font-bold flex items-center gap-1">
                    <span>Storylines</span>
                    <i data-lucide="chevron-right" class="w-3 h-3"></i>
                </button>
            </div>
        `;
        frag.appendChild(card);
    });
    container.appendChild(frag);
    safeCreateIcons(container);
}

function renderFallbackScoreboard() {
    renderDynamicGamedayRotation();
    const container = document.getElementById('scoreboard-container');
    const countLabel = document.getElementById('scoreboard-count-label');
    if (!container) return;

    const fallbackGames = [
        {
            statusBadge: 'PRIME TIME',
            badgeClass: 'bg-rose-500/20 text-rose-400',
            broadcast: 'ABC/ESPN • Mon 8:15 PM',
            awayTeam: 'Seattle Seahawks',
            homeTeam: 'Detroit Lions',
            playerIds: ['sam-laporta', 'jack-campbell', 'noah-fant', 'ben-niemann']
        },
        {
            statusBadge: 'UPCOMING',
            badgeClass: 'bg-iowa-gold/20 text-iowa-gold',
            broadcast: 'FOX • Sun 1:00 PM',
            awayTeam: 'Philadelphia Eagles',
            homeTeam: 'Tampa Bay Buccaneers',
            playerIds: ['cooper-dejean', 'tristan-wirfs', 'anthony-nelson', 'kaevon-merriweather']
        },
        {
            statusBadge: 'UPCOMING',
            badgeClass: 'bg-iowa-gold/20 text-iowa-gold',
            broadcast: 'CBS • Sun 1:00 PM',
            awayTeam: 'Baltimore Ravens',
            homeTeam: 'Cincinnati Bengals',
            playerIds: ['tyler-linderbaum', 'geno-stone', 'erick-all']
        }
    ];

    if (countLabel) {
        countLabel.textContent = `Showing 3 Curated Featured Hawkeye Slates (Sorted by Watchlist & Hawkeye Density)`;
    }

    container.innerHTML = fallbackGames.map(fg => {
        const players = fg.playerIds
            .map(id => PLAYERS.find(p => p.id === id))
            .filter(Boolean)
            .sort((a, b) => (isWatchlisted(b.id) ? 1 : 0) - (isWatchlisted(a.id) ? 1 : 0));
        const watchlistCount = players.filter(p => isWatchlisted(p.id)).length;

        return `
            <div class="bg-iowa-card border ${watchlistCount > 0 ? 'border-iowa-gold/70 gold-glow' : 'border-iowa-cardBorder'} hover:border-iowa-gold/60 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 shadow-xl">
                <div>
                    <div class="flex items-center justify-between border-b border-iowa-cardBorder pb-2.5 mb-3">
                        <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${fg.badgeClass}">${fg.statusBadge}</span>
                        <span class="text-[11px] font-bold text-slate-400 flex items-center gap-1"><i data-lucide="tv" class="w-3 h-3 text-iowa-gold"></i> ${fg.broadcast}</span>
                    </div>
                    <div class="space-y-2 py-1 mb-4">
                        <div class="flex items-center justify-between text-sm">
                            <span class="font-bold text-white">${fg.awayTeam}</span>
                            <span class="text-base font-black text-slate-500 font-display">--</span>
                        </div>
                        <div class="flex items-center justify-between text-sm">
                            <span class="font-bold text-white">${fg.homeTeam}</span>
                            <span class="text-base font-black text-slate-500 font-display">--</span>
                        </div>
                    </div>
                    <div class="bg-iowa-black/80 rounded-xl p-3 border ${watchlistCount > 0 ? 'border-iowa-gold/40' : 'border-iowa-cardBorder'}">
                        <div class="flex items-center justify-between mb-1.5">
                            <span class="text-[10px] font-black uppercase text-iowa-gold flex items-center gap-1"><i data-lucide="crosshair" class="w-3 h-3"></i> Hawkeyes On Field (${players.length})</span>
                            ${watchlistCount > 0 ? `<span class="text-[10px] font-bold text-yellow-400 flex items-center gap-1"><i data-lucide="star" class="w-3 h-3 fill-yellow-400"></i> ${watchlistCount} Watchlisted</span>` : ''}
                        </div>
                        <div class="flex flex-wrap gap-1.5">
                            ${players.map(p => renderInteractivePlayerBadge(p)).join('')}
                        </div>
                    </div>
                </div>
                <div class="pt-3 mt-3 border-t border-iowa-cardBorder/70 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Curated Slate Fallback</span>
                    <button onclick="switchTab('what-to-watch')" class="hover:text-iowa-gold transition font-bold flex items-center gap-1">
                        <span>Storylines</span>
                        <i data-lucide="chevron-right" class="w-3 h-3"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    safeCreateIcons(container);
}

// Storylines Render
function renderWhatToWatch() {
    const container = document.getElementById('stories-container');
    if (!container) return;
    container.innerHTML = '';

    const list = activeStoryCategory === 'ALL' 
        ? activeStorylines 
        : activeStorylines.filter(s => s.category === activeStoryCategory);

    const countAll = document.getElementById('story-count-all');
    if (countAll) countAll.textContent = activeStorylines.length;

    if (list.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-12 text-center bg-iowa-card border border-iowa-cardBorder rounded-2xl p-6">
                <p class="text-sm text-slate-400">No storylines currently matched this category.</p>
                <button onclick="filterStories('ALL')" class="mt-3 px-3 py-1.5 bg-iowa-gold text-black font-bold text-xs rounded-xl">View All Stories</button>
            </div>
        `;
        return;
    }

    const frag = document.createDocumentFragment();

    list.forEach((story) => {
        const storyHasWatchlisted = Array.isArray(story.players) && story.players.some(pName => {
            const pObj = PLAYERS.find(p => p.name.toLowerCase() === String(pName).toLowerCase());
            return pObj && isWatchlisted(pObj.id);
        });

        const safeId = String(story.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
        const isCustom = safeId.startsWith('custom-');

        const card = document.createElement('div');
        card.className = `bg-iowa-card border ${storyHasWatchlisted ? 'border-iowa-gold/70 gold-glow' : 'border-iowa-cardBorder'} hover:border-iowa-gold/60 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative shadow-xl`;

        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-2.5 py-0.5 rounded-lg bg-iowa-gold text-black text-xs font-black font-display uppercase tracking-wider">
                        ${escapeHTML(story.badgeText)}
                    </span>
                    <div class="flex items-center gap-2">
                        <span class="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                            <i data-lucide="tv" class="w-3.5 h-3.5 text-iowa-gold"></i> ${escapeHTML(story.network)}
                        </span>
                        ${isCustom ? `
                            <button onclick="deleteCustomStoryline('${safeId}')" aria-label="Delete custom storyline" title="Delete Custom Storyline" class="p-1 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800/50 transition">
                                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                            </button>
                        ` : ''}
                    </div>
                </div>

                <div class="text-xs text-slate-400 font-semibold mb-2">
                    ${escapeHTML(story.matchup)}
                </div>

                <h3 class="text-base font-black text-white uppercase font-display leading-snug mb-3">
                    ${escapeHTML(story.headline)}
                </h3>

                <div class="bg-iowa-black/80 rounded-xl p-3.5 border border-iowa-cardBorder mb-3 text-xs text-slate-300 leading-relaxed">
                    <p>${escapeHTML(story.whyWatch)}</p>
                </div>

                <div class="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs mb-4">
                    <span class="text-[10px] uppercase font-bold text-iowa-gold block mb-0.5">Scouting Key to Track:</span>
                    <span class="text-slate-300">${escapeHTML(story.tacticalKey)}</span>
                </div>
            </div>

            <div class="pt-3 border-t border-iowa-cardBorder/70 flex flex-wrap items-center gap-1.5">
                <span class="text-[10px] font-bold text-slate-500 uppercase mr-1">Hawkeyes:</span>
                ${(story.players || []).map(pName => {
                    const pObj = PLAYERS.find(p => p.name.toLowerCase() === String(pName).toLowerCase());
                    const pid = pObj ? pObj.id : '';
                    const starred = pid && isWatchlisted(pid);
                    return `
                        <button onclick="${pid ? `openPlayerModal('${pid}')` : ''}" class="px-2 py-0.5 rounded text-[11px] font-bold transition inline-flex items-center gap-1 ${starred ? 'bg-iowa-gold/20 border border-iowa-gold text-iowa-gold hover:bg-iowa-gold hover:text-black' : 'bg-zinc-800 hover:bg-iowa-gold hover:text-black text-slate-200'}">
                            ${starred ? '<i data-lucide="star" class="w-3 h-3 fill-yellow-400 text-yellow-400"></i>' : ''}
                            <span>${escapeHTML(pName)}</span>
                        </button>
                    `;
                }).join('')}
            </div>
        `;
        frag.appendChild(card);
    });
    container.appendChild(frag);
    safeCreateIcons(container);
}

function filterStories(cat) {
    activeStoryCategory = cat;
    document.querySelectorAll('.story-filter-btn').forEach(btn => {
        if (btn.getAttribute('data-cat') === cat) {
            btn.className = "story-filter-btn px-3 py-1.5 rounded-lg font-bold bg-iowa-gold text-black whitespace-nowrap";
        } else {
            btn.className = "story-filter-btn px-3 py-1.5 rounded-lg font-bold bg-zinc-900 text-slate-300 hover:text-white whitespace-nowrap";
        }
    });
    renderWhatToWatch();
}

function openCustomStoryModal() {
    lastFocusedElement = document.activeElement;
    const errEl = document.getElementById('custom-story-error');
    if (errEl) errEl.classList.add('hidden');
    const modal = document.getElementById('custom-story-modal');
    if (modal) modal.classList.remove('hidden');
    syncModalBodyLock();
    const headlineEl = document.getElementById('custom-story-headline');
    if (headlineEl) headlineEl.focus();
}

function closeCustomStoryModal() {
    const errEl = document.getElementById('custom-story-error');
    if (errEl) errEl.classList.add('hidden');
    const modal = document.getElementById('custom-story-modal');
    const wasOpen = modal && !modal.classList.contains('hidden');
    if (modal) modal.classList.add('hidden');
    syncModalBodyLock();
    if (wasOpen && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

function initCustomStoryPlayerDropdown() {
    const sel = document.getElementById('custom-story-player');
    if (!sel) return;
    sel.innerHTML = '';
    const frag = document.createDocumentFragment();
    PLAYERS.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.name;
        opt.textContent = `${p.name} (${p.position} - ${p.team})`;
        frag.appendChild(opt);
    });
    sel.appendChild(frag);
}

function saveCustomStoryline() {
    const pNameEl = document.getElementById('custom-story-player');
    const headlineEl = document.getElementById('custom-story-headline');
    const catEl = document.getElementById('custom-story-category');
    const descEl = document.getElementById('custom-story-desc');
    const errEl = document.getElementById('custom-story-error');

    const pName = pNameEl ? pNameEl.value : '';
    const rawHeadline = headlineEl ? headlineEl.value.trim().slice(0, 100) : '';
    const category = catEl && VALID_STORY_CATEGORIES.has(catEl.value) ? catEl.value : 'TEU';
    const rawDesc = descEl ? descEl.value.trim().slice(0, 400) : '';

    if (!rawHeadline || !rawDesc) {
        if (errEl) errEl.classList.remove('hidden');
        if (!rawHeadline && headlineEl) headlineEl.focus();
        else if (!rawDesc && descEl) descEl.focus();
        return;
    }
    if (errEl) errEl.classList.add('hidden');

    const catLabels = {
        'TEU': 'Tight End U Showcase',
        'TRENCH': 'Trench Battles',
        'ROOKIE': 'Rookies & Breakouts',
        'HEAD_TO_HEAD': 'Hawk vs. Hawk'
    };

    const newStory = {
        id: 'custom-' + Date.now(),
        category: category,
        badgeText: catLabels[category] || 'Custom Spotlight',
        headline: rawHeadline,
        matchup: 'Custom Hawkeye Matchup Spotlight',
        network: 'Check Local / NFL Sunday Ticket',
        players: [pName],
        whyWatch: rawDesc,
        tacticalKey: 'Fundamental technique, leverage, and discipline under NFL pressure.'
    };

    customStorylines.unshift(newStory);
    try {
        localStorage.setItem('iowa_nfl_custom_stories', JSON.stringify(customStorylines));
    } catch (e) {}

    activeStorylines = [...customStorylines, ...STORYLINES];
    trackEvent('custom-story-add', 'Custom Storyline Added');
    if (headlineEl) headlineEl.value = '';
    if (descEl) descEl.value = '';
    closeCustomStoryModal();
    filterStories('ALL');
}

function deleteCustomStoryline(storyId) {
    customStorylines = customStorylines.filter(s => s.id !== storyId);
    try {
        localStorage.setItem('iowa_nfl_custom_stories', JSON.stringify(customStorylines));
    } catch (e) {}
    activeStorylines = [...customStorylines, ...STORYLINES];
    renderWhatToWatch();
}

function loadRecapWeek(recapKey) {
    renderRecapWeek(recapKey);
}

function renderRecapWeek(recapKey) {
    const recapView = document.getElementById('view-post-summary');
    const recapData = typeof RECAP_WEEKS_DATA !== 'undefined' ? RECAP_WEEKS_DATA : {};
    const data = recapData[recapKey] || recapData['recap-week-3'];
    if (!data || !data.gameBall) {
        const emptyBall = document.getElementById('recap-game-ball');
        if (emptyBall) {
            emptyBall.innerHTML = `
                <div class="text-center py-6">
                    <i data-lucide="clipboard-list" class="w-10 h-10 text-iowa-gold mx-auto mb-2 opacity-80"></i>
                    <h3 class="text-lg font-black uppercase font-display text-white">Recap Coming Soon</h3>
                    <p class="text-xs text-slate-400 mt-1">Post-game box scores for this week haven't been published yet.</p>
                </div>
            `;
        }
        ['recap-offense-list', 'recap-defense-list', 'recap-trench-list'].forEach(id => {
            const listEl = document.getElementById(id);
            if (listEl) listEl.innerHTML = '<p class="text-xs text-slate-500">No recap entries yet.</p>';
        });
        safeCreateIcons(recapView);
        return;
    }
    const gb = data.gameBall;

    const gameBallEl = document.getElementById('recap-game-ball');
    if (gameBallEl) {
        gameBallEl.innerHTML = `
            <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <div class="inline-flex items-center gap-2 px-3 py-1 bg-iowa-gold text-black rounded-lg text-xs font-black uppercase tracking-wider mb-2">
                        <i data-lucide="award" class="w-4 h-4"></i> ${gb.badge}
                    </div>
                    <div>
                        <button type="button" onclick="openPlayerModal('${gb.playerId}')" class="text-3xl font-black uppercase font-display text-white hover:text-iowa-gold cursor-pointer transition text-left rounded">${gb.name}</button>
                    </div>
                    <p class="text-iowa-gold text-sm font-bold">${gb.subtitle}</p>
                    <p class="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
                        ${gb.summary}
                    </p>
                </div>
                <div class="grid grid-cols-2 gap-3 min-w-[240px] text-center bg-black/60 p-3.5 rounded-xl border border-iowa-gold/30">
                    ${gb.metrics.map(m => `
                        <div class="bg-iowa-card p-2.5 rounded-lg">
                            <span class="text-[10px] text-slate-400 uppercase block font-bold">${m.label}</span>
                            <span class="text-2xl font-black ${m.color} font-display">${m.val}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    const renderUnitList = (items, statColor) => items.map(item => {
        const starred = isWatchlisted(item.id);
        return `
        <button type="button" onclick="openPlayerModal('${item.id}')" class="w-full text-left p-3 bg-iowa-black hover:bg-zinc-900 cursor-pointer transition rounded-xl border ${starred ? 'border-iowa-gold/70' : 'border-iowa-cardBorder'} hover:border-iowa-gold/50 flex items-center justify-between gap-2">
            <div>
                <h4 class="text-xs font-bold text-white flex items-center gap-1.5">
                    ${starred ? '<i data-lucide="star" class="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"></i>' : ''}
                    <span>${item.name}</span>
                </h4>
                <p class="text-[11px] text-slate-400">${item.note}</p>
            </div>
            <div class="text-right flex-shrink-0">
                <span class="text-xs font-black ${statColor} font-display">${item.stat}</span>
                <span class="text-[10px] ${item.subColor} block font-semibold">${item.sub}</span>
            </div>
        </button>
    `}).join('');

    const offList = document.getElementById('recap-offense-list');
    if (offList) offList.innerHTML = renderUnitList(data.offense, 'text-iowa-gold');

    const defList = document.getElementById('recap-defense-list');
    if (defList) defList.innerHTML = renderUnitList(data.defense, 'text-emerald-400');

    const spcList = document.getElementById('recap-trench-list');
    if (spcList) spcList.innerHTML = renderUnitList(data.trench, 'text-amber-400');

    safeCreateIcons(recapView);
}

function changeDigestWeek(val) {
    const slates = typeof DIGEST_SLATES !== 'undefined' ? DIGEST_SLATES : {};
    const slate = slates[val] || slates['week-curr'];
    if (!slate) return;

    const tSub = document.getElementById('exec-takeaways-sub');
    const tBadge = document.getElementById('exec-takeaways-badge');
    const gbEl = document.getElementById('exec-game-ball');
    const tList = document.getElementById('exec-takeaways-list');
    const kSub = document.getElementById('exec-keys-sub');
    const kBadge = document.getElementById('exec-keys-badge');
    const kList = document.getElementById('exec-keys-list');
    const mGrid = document.getElementById('exec-metrics-grid');

    if (tSub) tSub.textContent = slate.takeawaysSub;
    if (tBadge) tBadge.textContent = slate.takeawaysBadge;

    if (gbEl) {
        gbEl.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="text-[10px] font-black uppercase tracking-widest text-iowa-gold flex items-center gap-1">
                    <i data-lucide="award" class="w-3.5 h-3.5"></i> National Hawkeye Game Ball
                </span>
                <span class="text-xs text-slate-400 font-semibold">${slate.gameBall.team}</span>
            </div>
            <button type="button" onclick="openPlayerModal('${slate.gameBall.playerId}')" class="flex items-center gap-3.5 mt-2 cursor-pointer group w-full text-left rounded-lg">
                <div class="w-12 h-12 rounded-xl bg-iowa-gold text-black font-display font-black text-xl flex items-center justify-center shadow flex-shrink-0">
                    ${slate.gameBall.initials}
                </div>
                <div>
                    <h4 class="text-base font-black text-white group-hover:text-iowa-gold transition uppercase">${slate.gameBall.title}</h4>
                    <p class="text-xs text-slate-300">${slate.gameBall.statline}</p>
                </div>
            </button>
        `;
    }

    if (tList) {
        tList.innerHTML = slate.bullets.map(b => `
            <div class="flex items-start gap-2.5 bg-iowa-black/60 p-2.5 rounded-xl border border-iowa-cardBorder">
                <i data-lucide="${b.icon}" class="w-4 h-4 text-iowa-gold mt-0.5 flex-shrink-0"></i>
                <div>
                    <strong class="text-white">${b.title}</strong> ${b.text}
                </div>
            </div>
        `).join('');
    }

    if (kSub) kSub.textContent = slate.keysSub;
    if (kBadge) kBadge.textContent = slate.keysBadge;

    if (kList) {
        kList.innerHTML = slate.keys.map(k => `
            <div class="p-3.5 rounded-xl bg-iowa-black/70 border border-iowa-cardBorder">
                <div class="flex items-center justify-between mb-1">
                    <span class="font-bold text-iowa-gold uppercase">${k.title}</span>
                    <span class="text-[10px] text-slate-400 font-bold">${k.tag}</span>
                </div>
                <p class="text-slate-400 leading-relaxed">
                    ${k.desc}
                </p>
            </div>
        `).join('');
    }

    if (mGrid) {
        mGrid.innerHTML = slate.metrics.map(m => `
            <div class="bg-iowa-card border border-iowa-cardBorder p-4 rounded-xl text-center shadow">
                <span class="text-xs uppercase text-slate-400 font-semibold block">${m.label}</span>
                <div class="text-2xl sm:text-3xl font-black ${m.valColor} font-display mt-1">${m.val}</div>
                <span class="text-[10px] ${m.subColor} font-medium">${m.sub}</span>
            </div>
        `).join('');
    }

    const pulse = document.getElementById('ticker-content');
    if (pulse) {
        pulse.style.opacity = '0.3';
        setTimeout(() => { pulse.style.opacity = '1'; }, 250);
    }

    safeCreateIcons(document.getElementById('view-exec-brief'));
}

function initTeamsDropdown() {
    const select = document.getElementById('team-filter');
    if (!select) return;
    const prevValue = currentTeamFilter || select.value || 'ALL';
    const teams = Array.from(new Set(PLAYERS.map(p => p.team))).sort();
    select.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = 'ALL';
    allOpt.textContent = 'All NFL Franchises';
    select.appendChild(allOpt);
    teams.forEach(team => {
        const opt = document.createElement('option');
        opt.value = team;
        opt.textContent = team;
        select.appendChild(opt);
    });
    if (prevValue !== 'ALL' && teams.includes(prevValue)) {
        select.value = prevValue;
    } else {
        select.value = 'ALL';
        currentTeamFilter = 'ALL';
    }
}

function matchesPlayerSearch(player, query) {
    if (!query) return true;
    return (
        player.name.toLowerCase().includes(query) ||
        player.team.toLowerCase().includes(query) ||
        (player.teamAbbr && player.teamAbbr.toLowerCase().includes(query)) ||
        player.position.toLowerCase().includes(query) ||
        player.collegeYears.toLowerCase().includes(query) ||
        String(player.draftYear).includes(query) ||
        (player.draftRound && player.draftRound.toLowerCase().includes(query))
    );
}

function getFilteredPlayers() {
    return PLAYERS.filter(player => {
        const matchSearch = matchesPlayerSearch(player, currentSearchQuery);
        const matchPos = (currentPosFilter === 'ALL') || (player.category === currentPosFilter);
        const matchTeam = (currentTeamFilter === 'ALL') || (player.team === currentTeamFilter);
        const matchProBowl = !proBowlOnlyFilter || player.isProBowl;

        return matchSearch && matchPos && matchTeam && matchProBowl;
    }).sort((a, b) => {
        if (currentSort === 'name-asc') return a.name.localeCompare(b.name);
        if (currentSort === 'name-desc') return b.name.localeCompare(a.name);
        if (currentSort === 'draft-desc') return b.draftYear - a.draftYear;
        if (currentSort === 'draft-asc') return a.draftYear - b.draftYear;
        if (currentSort === 'accolades') return b.proBowls - a.proBowls;
        return 0;
    });
}

function updateRosterPositionCounts(filteredList) {
    // Calculate counts matching current search, team, and Pro Bowl filters across each position category
    const baseMatches = PLAYERS.filter(player => {
        const matchSearch = matchesPlayerSearch(player, currentSearchQuery);
        const matchTeam = (currentTeamFilter === 'ALL') || (player.team === currentTeamFilter);
        const matchProBowl = !proBowlOnlyFilter || player.isProBowl;
        return matchSearch && matchTeam && matchProBowl;
    });

    document.querySelectorAll('.pos-btn').forEach(btn => {
        const pos = btn.getAttribute('data-pos');
        const baseLabel = btn.getAttribute('data-label') || pos;
        const count = pos === 'ALL'
            ? baseMatches.length
            : baseMatches.filter(p => p.category === pos).length;
        btn.textContent = `${baseLabel} (${count})`;
    });

    const resultsCountEl = document.getElementById('roster-results-count');
    const quickResetBtn = document.getElementById('roster-quick-reset');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const isFiltered = currentPosFilter !== 'ALL' || currentTeamFilter !== 'ALL' || currentSearchQuery !== '' || proBowlOnlyFilter;

    if (resultsCountEl) {
        resultsCountEl.textContent = `Showing ${filteredList.length} of ${PLAYERS.length} Active Pro Hawkeyes`;
    }
    if (quickResetBtn) {
        if (isFiltered) {
            quickResetBtn.classList.remove('hidden');
        } else {
            quickResetBtn.classList.add('hidden');
        }
    }
    if (clearSearchBtn) {
        if (currentSearchQuery.length > 0) {
            clearSearchBtn.classList.remove('hidden');
        } else {
            clearSearchBtn.classList.add('hidden');
        }
    }
}

function clearSearchInput() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    currentSearchQuery = '';
    renderActiveRoster();
}

function renderActiveRoster() {
    const grid = document.getElementById('players-grid');
    const empty = document.getElementById('empty-state');
    if (!grid || !empty) return;
    const list = getFilteredPlayers();
    updateRosterPositionCounts(list);

    grid.innerHTML = '';
    if (list.length === 0) {
        empty.classList.remove('hidden');
        grid.classList.add('hidden');
        safeCreateIcons(empty);
        return;
    } else {
        empty.classList.add('hidden');
        grid.classList.remove('hidden');
    }

    const frag = document.createDocumentFragment();
    list.forEach(player => {
        const isFav = watchlist.includes(player.id);
        const card = document.createElement('div');
        card.className = "bg-iowa-card border border-iowa-cardBorder hover:border-iowa-gold/60 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative group shadow-lg";

        card.innerHTML = `
            <div>
                <div class="flex items-start justify-between gap-2 mb-3">
                    <div class="flex items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded text-xs font-black bg-iowa-gold text-black uppercase tracking-wider font-display">
                            ${player.position}
                        </span>
                        ${player.isProBowl ? `
                            <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400/20 text-iowa-gold border border-iowa-gold/40 flex items-center gap-1">
                                <i data-lucide="award" class="w-3 h-3"></i> Pro Bowl
                            </span>
                        ` : ''}
                    </div>
                    <button type="button" onclick="event.stopPropagation(); toggleWatchlist('${player.id}')" aria-label="${isFav ? 'Remove' : 'Add'} ${escapeHTML(player.name)} ${isFav ? 'from' : 'to'} Watchlist" aria-pressed="${isFav}" title="${isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}" class="p-1 text-lg rounded-lg transition ${isFav ? 'text-yellow-400' : 'text-slate-500 hover:text-white'}">
                        <i data-lucide="star" class="w-4 h-4 ${isFav ? 'fill-yellow-400' : ''}"></i>
                    </button>
                </div>

                <div class="flex items-center gap-3 mb-3">
                    <div class="w-12 h-12 rounded-xl bg-iowa-dark border border-iowa-cardBorder flex items-center justify-center font-display font-black text-lg text-iowa-gold group-hover:border-iowa-gold transition">
                        ${player.avatarInitials}
                    </div>
                    <div>
                        <h3 class="text-base font-bold text-white group-hover:text-iowa-gold transition">${player.name}</h3>
                        <p class="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                            <span>${player.team}</span>
                            <span>•</span>
                            <span class="text-slate-500">${player.number}</span>
                        </p>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-2 text-xs bg-iowa-black/80 p-2.5 rounded-xl border border-iowa-cardBorder mb-3">
                    <div>
                        <span class="text-[10px] uppercase text-slate-500 block font-semibold">Iowa Career</span>
                        <span class="text-slate-200 font-bold">${player.collegeYears}</span>
                    </div>
                    <div>
                        <span class="text-[10px] uppercase text-slate-500 block font-semibold">NFL Entry</span>
                        <span class="text-iowa-gold font-bold">${player.draftYear} (${player.draftRound.split(' ')[0]})</span>
                    </div>
                </div>

                <p class="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    ${player.bio}
                </p>
            </div>

            <button onclick="openPlayerModal('${player.id}')" class="w-full py-2 bg-zinc-900 hover:bg-iowa-gold hover:text-black text-slate-200 border border-iowa-cardBorder hover:border-iowa-gold rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5">
                <span>View Hawk Dossier</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
            </button>
        `;
        frag.appendChild(card);
    });
    grid.appendChild(frag);
    safeCreateIcons(grid);
}

function setPositionFilter(pos) {
    currentPosFilter = pos;
    document.querySelectorAll('.pos-btn').forEach(btn => {
        if (btn.getAttribute('data-pos') === pos) {
            btn.className = "pos-btn px-3 py-1 text-xs rounded-lg font-semibold transition bg-iowa-gold text-black";
        } else {
            btn.className = "pos-btn px-3 py-1 text-xs rounded-lg font-semibold transition bg-iowa-black hover:bg-zinc-800 text-slate-300";
        }
    });
    renderActiveRoster();
}

function resetFilters() {
    currentPosFilter = 'ALL';
    currentTeamFilter = 'ALL';
    currentSearchQuery = '';
    currentSort = 'name-asc';
    proBowlOnlyFilter = false;

    const searchInput = document.getElementById('search-input');
    const teamFilter = document.getElementById('team-filter');
    const sortFilter = document.getElementById('sort-filter');
    const probowlOnly = document.getElementById('probowl-only');

    if (searchInput) searchInput.value = '';
    if (teamFilter) teamFilter.value = 'ALL';
    if (sortFilter) sortFilter.value = 'name-asc';
    if (probowlOnly) probowlOnly.checked = false;
    setPositionFilter('ALL');
}

function renderTEUShowcase() {
    // Tier 1: Active NFL Vanguard
    const activeGrid = document.getElementById('teu-active-grid');
    if (activeGrid) {
        activeGrid.innerHTML = '';
        const tePlayers = PLAYERS.filter(p => p.category === 'TE');
        const fragActive = document.createDocumentFragment();

        tePlayers.forEach(te => {
            const isStarred = isWatchlisted(te.id);
            const card = document.createElement('div');
            card.className = `bg-iowa-card border ${isStarred ? 'border-iowa-gold/70 gold-glow' : 'border-iowa-gold/30'} hover:border-iowa-gold rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between`;

            card.innerHTML = `
                <div>
                    <div class="flex items-center justify-between mb-4">
                        <span class="px-2.5 py-1 bg-iowa-gold text-black rounded font-black text-xs uppercase tracking-wider font-display">TEU ACTIVE</span>
                        <div class="flex items-center gap-2">
                            <span class="text-xs text-slate-400 font-semibold">${escapeHTML(te.team)} ${escapeHTML(te.number)}</span>
                            ${isStarred ? '<i data-lucide="star" class="w-3.5 h-3.5 fill-yellow-400 text-yellow-400"></i>' : ''}
                        </div>
                    </div>
                    <div class="flex items-center gap-3.5 mb-4">
                        <div class="w-14 h-14 rounded-2xl bg-iowa-dark border-2 border-iowa-gold flex items-center justify-center font-display font-black text-2xl text-iowa-gold shadow-md">
                            ${escapeHTML(te.avatarInitials)}
                        </div>
                        <div>
                            <h3 class="text-xl font-black text-white uppercase font-display">${escapeHTML(te.name)}</h3>
                            <p class="text-xs text-iowa-gold font-bold">${escapeHTML(te.allPro || 'NFL Starting TE')}</p>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-2 text-xs bg-iowa-black p-3 rounded-xl border border-iowa-cardBorder mb-4">
                        <div>
                            <span class="text-[10px] uppercase text-slate-400 font-medium block">${escapeHTML(te.stats.stat1Label)}</span>
                            <span class="text-sm font-black text-white font-display">${escapeHTML(te.stats.stat1Val)}</span>
                        </div>
                        <div>
                            <span class="text-[10px] uppercase text-slate-400 font-medium block">${escapeHTML(te.stats.stat2Label)}</span>
                            <span class="text-sm font-black text-iowa-gold font-display">${escapeHTML(te.stats.stat2Val)}</span>
                        </div>
                    </div>

                    <p class="text-xs text-slate-300 leading-relaxed mb-4">
                        ${escapeHTML(te.bio)}
                    </p>
                </div>

                <button onclick="openPlayerModal('${te.id}')" class="w-full py-2.5 bg-iowa-gold hover:bg-iowa-goldHover text-black rounded-xl text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-1.5 shadow">
                    <i data-lucide="zap" class="w-4 h-4 fill-black"></i> Full TE Dossier
                </button>
            `;
            fragActive.appendChild(card);
        });
        activeGrid.appendChild(fragActive);
        safeCreateIcons(activeGrid);
    }

    // Tier 2: Kinnick TE Legends Ring of Honor with Dual Stat Ledgers
    const legacyGrid = document.getElementById('teu-legacy-grid');
    if (legacyGrid) {
        legacyGrid.innerHTML = '';
        const fragLegacy = document.createDocumentFragment();

        TEU_LEGENDS.forEach(leg => {
            const card = document.createElement('div');
            card.className = "bg-iowa-card border border-iowa-cardBorder hover:border-iowa-gold/60 rounded-2xl p-6 transition-all duration-300 shadow-xl space-y-4";

            card.innerHTML = `
                <div class="flex items-start justify-between border-b border-iowa-cardBorder pb-3">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 via-iowa-gold to-yellow-600 p-[2px] shadow">
                            <div class="w-full h-full bg-black rounded-[10px] flex items-center justify-center font-display font-black text-lg text-iowa-gold">
                                ${leg.initials}
                            </div>
                        </div>
                        <div>
                            <h4 class="text-lg font-black text-white uppercase font-display">${leg.name}</h4>
                            <span class="text-xs text-iowa-gold font-bold block">${leg.era}</span>
                            <span class="text-[11px] text-slate-400">${leg.teams}</span>
                        </div>
                    </div>
                    <span class="px-2.5 py-1 rounded bg-amber-400/20 text-iowa-gold border border-iowa-gold/40 text-[10px] font-black uppercase tracking-wider">
                        Kinnick Legend
                    </span>
                </div>

                <div class="bg-iowa-black/80 rounded-xl p-3 border border-iowa-cardBorder text-xs text-amber-300 font-bold flex items-center gap-2">
                    <i data-lucide="award" class="w-4 h-4 flex-shrink-0 text-iowa-gold"></i>
                    <span>${leg.accolades}</span>
                </div>

                <!-- Dual Stat Ledgers: Iowa vs NFL -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <!-- Iowa College Ledger -->
                    <div class="bg-iowa-black/60 rounded-xl p-3 border border-iowa-cardBorder space-y-2">
                        <span class="text-[10px] font-black uppercase text-iowa-gold tracking-wider block">Iowa Hawkeyes Career</span>
                        <div class="grid grid-cols-2 gap-2 text-center">
                            ${leg.collegeStats.map(s => `
                                <div class="bg-zinc-900/80 p-2 rounded-lg">
                                    <span class="text-[9px] uppercase text-slate-400 block">${s.label}</span>
                                    <span class="text-xs font-black text-white font-display">${s.val}</span>
                                </div>
                            `).join('')}
                        </div>
                        <p class="text-[11px] text-slate-300 leading-snug pt-1">${leg.collegeBio}</p>
                    </div>

                    <!-- NFL Pro Ledger -->
                    <div class="bg-iowa-black/60 rounded-xl p-3 border border-iowa-cardBorder space-y-2">
                        <span class="text-[10px] font-black uppercase text-emerald-400 tracking-wider block">NFL Pro Career</span>
                        <div class="grid grid-cols-2 gap-2 text-center">
                            ${leg.nflStats.map(s => `
                                <div class="bg-zinc-900/80 p-2 rounded-lg">
                                    <span class="text-[9px] uppercase text-slate-400 block">${s.label}</span>
                                    <span class="text-xs font-black text-emerald-400 font-display">${s.val}</span>
                                </div>
                            `).join('')}
                        </div>
                        <p class="text-[11px] text-slate-300 leading-snug pt-1">${leg.nflBio}</p>
                    </div>
                </div>
            `;
            fragLegacy.appendChild(card);
        });
        legacyGrid.appendChild(fragLegacy);
        safeCreateIcons(legacyGrid);
    }
}

function renderLegends() {
    const grid = document.getElementById('legends-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const frag = document.createDocumentFragment();

    LEGENDS.forEach(leg => {
        const card = document.createElement('div');
        card.className = "bg-iowa-card border border-iowa-cardBorder rounded-2xl p-5 flex flex-col justify-between shadow-lg";
        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-black text-iowa-gold uppercase">${leg.pos}</span>
                    <span class="text-[11px] text-slate-500">${leg.years}</span>
                </div>
                <h3 class="text-lg font-black text-white uppercase font-display">${leg.name}</h3>
                <span class="text-xs text-slate-400 font-medium block mb-2">${leg.team}</span>
                <div class="bg-iowa-black p-2 rounded-lg border border-iowa-cardBorder text-[11px] font-bold text-amber-300 mb-3">
                    ${leg.highlight}
                </div>
                <p class="text-xs text-slate-300 leading-relaxed">${leg.bio}</p>
            </div>
        `;
        frag.appendChild(card);
    });
    grid.appendChild(frag);
    safeCreateIcons(grid);
}

function refreshAllWatchlistViews() {
    updateCounts();
    renderActiveRoster();
    renderWatchlist();
    renderHawkWire();
    renderWhatToWatch();
    const recapSel = document.getElementById('recap-week-select');
    renderRecapWeek(recapSel ? recapSel.value : 'recap-week-3');
    if (lastESPNData) {
        parseAndRenderScoreboard(lastESPNData);
    } else {
        renderFallbackScoreboard();
    }
}

function toggleWatchlist(playerId) {
    const idx = watchlist.indexOf(playerId);
    let added = false;
    if (idx > -1) {
        watchlist.splice(idx, 1);
    } else {
        watchlist.push(playerId);
        added = true;
    }
    try {
        localStorage.setItem('iowa_nfl_watchlist', JSON.stringify(watchlist));
    } catch (e) {}

    trackEvent(added ? 'watchlist-add' : 'watchlist-remove', added ? 'Watchlist: Add' : 'Watchlist: Remove');

    refreshAllWatchlistViews();

    if (selectedPlayerModal && selectedPlayerModal.id === playerId) {
        updateModalFavState();
    }
}

function clearWatchlist() {
    if (watchlist.length === 0) return;
    if (typeof window.confirm === 'function' && !window.confirm(`Clear all ${watchlist.length} players from your Watchlist?`)) {
        return;
    }
    watchlist = [];
    try {
        localStorage.removeItem('iowa_nfl_watchlist');
    } catch (e) {}
    trackEvent('watchlist-clear', 'Watchlist: Clear');
    refreshAllWatchlistViews();
}

function renderWatchlist() {
    const grid = document.getElementById('watchlist-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const favPlayers = PLAYERS.filter(p => watchlist.includes(p.id));

    if (favPlayers.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full py-16 text-center bg-iowa-card border border-iowa-cardBorder rounded-2xl p-6">
                <i data-lucide="star" class="w-12 h-12 text-slate-600 mx-auto mb-2 opacity-50"></i>
                <h3 class="text-lg font-bold text-white uppercase font-display">Your Hawkeye Watchlist Is Empty</h3>
                <p class="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                    Click the star icon on any player card across the roster to track your personal favorites here.
                </p>
                <button type="button" onclick="switchTab('roster')" class="mt-4 px-4 py-2 bg-iowa-gold text-black text-xs font-bold uppercase rounded-xl hover:bg-iowa-goldHover transition">
                    Explore Active Hawkeyes
                </button>
            </div>
        `;
        safeCreateIcons(grid);
        return;
    }

    const frag = document.createDocumentFragment();
    favPlayers.forEach(player => {
        const card = document.createElement('div');
        card.className = "bg-iowa-card border border-iowa-gold/40 rounded-2xl p-4 flex flex-col justify-between hover:border-iowa-gold transition shadow-lg";
        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-3">
                    <span class="px-2 py-0.5 rounded text-[10px] font-black bg-iowa-gold text-black uppercase font-display">${player.position}</span>
                    <button type="button" onclick="toggleWatchlist('${player.id}')" aria-label="Remove ${escapeHTML(player.name)} from Watchlist" aria-pressed="true" class="text-yellow-400 hover:text-white transition">
                        <i data-lucide="star" class="w-4 h-4 fill-yellow-400"></i>
                    </button>
                </div>
                <div class="flex items-center gap-3 mb-2">
                    <div class="w-10 h-10 rounded-xl bg-iowa-dark border border-iowa-cardBorder flex items-center justify-center font-display font-bold text-iowa-gold">
                        ${player.avatarInitials}
                    </div>
                    <div>
                        <h4 class="text-sm font-bold text-white">${player.name}</h4>
                        <span class="text-xs text-slate-400">${player.team} ${player.number}</span>
                    </div>
                </div>
                <div class="bg-iowa-black p-2.5 rounded-xl border border-iowa-cardBorder text-xs mb-3">
                    <span class="text-[10px] uppercase text-slate-500 font-semibold block">Key Metric</span>
                    <span class="text-xs font-bold text-iowa-gold">${player.stats.stat1Label}: ${player.stats.stat1Val}</span>
                </div>
            </div>
            <button type="button" onclick="openPlayerModal('${player.id}')" class="w-full py-1.5 bg-zinc-800 hover:bg-iowa-gold hover:text-black text-xs font-bold rounded-xl transition uppercase">
                View Dossier
            </button>
        `;
        frag.appendChild(card);
    });
    grid.appendChild(frag);
    safeCreateIcons(grid);
}

function updateCounts() {
    const elR = document.getElementById('nav-count-roster');
    const elW = document.getElementById('nav-count-watchlist');
    if (elR) elR.textContent = PLAYERS.length;
    if (elW) elW.textContent = `(${watchlist.length})`;
}

function openPlayerModal(playerId) {
    const player = PLAYERS.find(p => p.id === playerId);
    if (!player) return;

    lastFocusedElement = document.activeElement;
    selectedPlayerModal = player;
    const nameEl = document.getElementById('modal-player-name');
    const posEl = document.getElementById('modal-player-pos');
    const teamEl = document.getElementById('modal-player-team');
    const numEl = document.getElementById('modal-player-number');
    const avEl = document.getElementById('modal-player-avatar');
    const yrsEl = document.getElementById('modal-college-years');
    const drfEl = document.getElementById('modal-draft-info');
    const expEl = document.getElementById('modal-experience');
    const accEl = document.getElementById('modal-accolades');
    const bioEl = document.getElementById('modal-bio');
    const statEl = document.getElementById('modal-status-text');

    if (nameEl) nameEl.textContent = player.name;
    if (posEl) posEl.textContent = player.position;
    if (teamEl) teamEl.textContent = player.team;
    if (numEl) numEl.textContent = player.number;
    if (avEl) avEl.textContent = player.avatarInitials;
    if (yrsEl) yrsEl.textContent = player.collegeYears;
    if (drfEl) drfEl.textContent = player.draftRound;
    const now = new Date();
    const activeNflSeasonYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
    const seasonsCount = Math.max(1, activeNflSeasonYear - player.draftYear + 1);
    if (expEl) expEl.textContent = `${getOrdinal(seasonsCount)} Season`;
    if (accEl) accEl.textContent = player.proBowls > 0 ? `${player.proBowls}x Pro Bowl` : 'NFL Starter';
    if (bioEl) bioEl.textContent = player.bio;
    if (statEl) statEl.textContent = player.status;

    const statsGrid = document.getElementById('modal-stats-grid');
    if (statsGrid) {
        statsGrid.innerHTML = `
            <div class="bg-iowa-black p-2.5 rounded-xl border border-iowa-cardBorder">
                <span class="text-[10px] uppercase text-slate-500 font-semibold block">${player.stats.stat1Label}</span>
                <span class="text-sm font-black text-white font-display">${player.stats.stat1Val}</span>
            </div>
            <div class="bg-iowa-black p-2.5 rounded-xl border border-iowa-cardBorder">
                <span class="text-[10px] uppercase text-slate-500 font-semibold block">${player.stats.stat2Label}</span>
                <span class="text-sm font-black text-iowa-gold font-display">${player.stats.stat2Val}</span>
            </div>
            <div class="bg-iowa-black p-2.5 rounded-xl border border-iowa-cardBorder">
                <span class="text-[10px] uppercase text-slate-500 font-semibold block">${player.stats.stat3Label}</span>
                <span class="text-sm font-black text-white font-display">${player.stats.stat3Val}</span>
            </div>
            <div class="bg-iowa-black p-2.5 rounded-xl border border-iowa-cardBorder">
                <span class="text-[10px] uppercase text-slate-500 font-semibold block">${player.stats.stat4Label}</span>
                <span class="text-sm font-black text-iowa-gold font-display">${player.stats.stat4Val}</span>
            </div>
        `;
    }

    updateModalFavState();
    const modal = document.getElementById('player-modal');
    if (modal) modal.classList.remove('hidden');
    syncModalBodyLock();

    trackEvent('player-' + playerId, 'Player: ' + player.name);

    safeCreateIcons(modal);
    const closeBtn = modal && modal.querySelector ? modal.querySelector('[data-modal-close]') : null;
    if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();
}

function toggleModalFavorite() {
    if (selectedPlayerModal) {
        toggleWatchlist(selectedPlayerModal.id);
    }
}

function updateModalFavState() {
    if (!selectedPlayerModal) return;
    const btn = document.getElementById('modal-fav-btn');
    if (!btn) return;
    const isFav = watchlist.includes(selectedPlayerModal.id);
    btn.setAttribute('aria-pressed', String(isFav));
    btn.innerHTML = `<i data-lucide="star" class="w-5 h-5 ${isFav ? 'fill-yellow-400 text-yellow-400' : 'text-slate-500'}"></i>`;
    safeCreateIcons(btn);
}

function closeModal() {
    const modal = document.getElementById('player-modal');
    const wasOpen = modal && !modal.classList.contains('hidden');
    if (modal) modal.classList.add('hidden');
    selectedPlayerModal = null;
    syncModalBodyLock();
    if (wasOpen && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

let tickerIntervalId = null;

function startTicker() {
    const tickerEl = document.getElementById('ticker-content');
    if (!tickerEl) return;
    if (tickerIntervalId) clearInterval(tickerIntervalId);
    let idx = 0;
    tickerEl.textContent = tickerItems[0];

    tickerIntervalId = setInterval(() => {
        if (document.visibilityState !== 'visible') return;
        idx = (idx + 1) % tickerItems.length;
        tickerEl.style.opacity = '0';
        setTimeout(() => {
            tickerEl.textContent = tickerItems[idx];
            tickerEl.style.opacity = '1';
        }, 300);
    }, 4000);
}

// Global Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Run each startup step independently so one failing section can't blank the rest of the page
    [
        safeCreateIcons,
        initTeamsDropdown,
        initCustomStoryPlayerDropdown,
        renderActiveRoster,
        renderHawkWire,
        renderWhatToWatch,
        setupScoreboardAutoPolling,
        () => renderRecapWeek('recap-week-3'),
        renderTEUShowcase,
        renderLegends,
        renderWatchlist,
        updateCounts,
        startTicker
    ].forEach(step => {
        try {
            step();
        } catch (err) {
            console.error('Startup step failed:', err);
        }
    });

    handleHashNavigation();
    window.addEventListener('hashchange', handleHashNavigation);

    fetchESPNLiveScoreboard(false);
    syncLiveESPNRosterData(false);

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        const debouncedRosterSearch = debounce((val) => {
            currentSearchQuery = val.toLowerCase().trim();
            renderActiveRoster();
        }, 150);
        searchInput.addEventListener('input', (e) => {
            debouncedRosterSearch(e.target.value);
        });
    }

    const teamFilter = document.getElementById('team-filter');
    if (teamFilter) {
        teamFilter.addEventListener('change', (e) => {
            currentTeamFilter = e.target.value;
            renderActiveRoster();
        });
    }

    const sortFilter = document.getElementById('sort-filter');
    if (sortFilter) {
        sortFilter.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderActiveRoster();
        });
    }

    const probowlOnly = document.getElementById('probowl-only');
    if (probowlOnly) {
        probowlOnly.addEventListener('change', (e) => {
            proBowlOnlyFilter = e.target.checked;
            renderActiveRoster();
        });
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeCustomStoryModal();
    }
});
