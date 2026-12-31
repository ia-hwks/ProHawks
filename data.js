// Hawkeyes in the NFL — Static Roster, Legends, Storylines & Weekly Recaps Data
// Update weekly content, rosters, and storylines here without modifying app logic.

// Complete Active Hawkeyes Dataset (33 Players)
const PLAYERS = [
    {
        id: 'george-kittle',
        name: 'George Kittle',
        position: 'TE',
        category: 'TE',
        team: 'San Francisco 49ers',
        teamAbbr: 'SF',
        number: '#85',
        draftYear: 2017,
        draftRound: '5th Round (Pick 146)',
        collegeYears: '2013–2016',
        proBowls: 5,
        allPro: '2x First-Team All-Pro',
        avatarInitials: 'GK',
        isProBowl: true,
        stats: {
            stat1Label: 'Career Rec Yds', stat1Val: '6,274+',
            stat2Label: 'Career TDs', stat2Val: '37',
            stat3Label: 'YAC Average', stat3Val: '7.8 yds',
            stat4Label: 'Pro Bowls', stat4Val: '5x'
        },
        bio: 'One of the most versatile and dominant run-blocking and pass-catching tight ends in NFL history. Set the NFL single-season receiving yardage record for a tight end (1,377 yds). Co-founder of NFL Tight End University.',
        status: 'Primary receiving weapon and tone-setter in Kyle Shanahan’s run & play-action scheme.'
    },
    {
        id: 'sam-laporta',
        name: 'Sam LaPorta',
        position: 'TE',
        category: 'TE',
        team: 'Detroit Lions',
        teamAbbr: 'DET',
        number: '#87',
        draftYear: 2023,
        draftRound: '2nd Round (Pick 34)',
        collegeYears: '2019–2022',
        proBowls: 1,
        allPro: 'Second-Team All-Pro',
        avatarInitials: 'SL',
        isProBowl: true,
        stats: {
            stat1Label: 'Rookie Catches', stat1Val: '86 (NFL Record)',
            stat2Label: 'Rookie Rec Yds', stat2Val: '889',
            stat3Label: 'Rookie TDs', stat3Val: '10',
            stat4Label: 'Pro Bowls', stat4Val: '1x'
        },
        bio: 'Set the NFL all-time rookie tight end reception record with 86 catches and 10 touchdowns in Detroit. Former Big Ten Tight End of the Year at Iowa.',
        status: 'Centerpiece target across intermediate seams and red-zone packages.'
    },
    {
        id: 'tj-hockenson',
        name: 'T.J. Hockenson',
        position: 'TE',
        category: 'TE',
        team: 'Minnesota Vikings',
        teamAbbr: 'MIN',
        number: '#87',
        draftYear: 2019,
        draftRound: '1st Round (Pick 8)',
        collegeYears: '2017–2018',
        proBowls: 2,
        allPro: '2x Pro Bowler',
        avatarInitials: 'TH',
        isProBowl: true,
        stats: {
            stat1Label: 'Career Catches', stat1Val: '341+',
            stat2Label: 'Career Rec Yds', stat2Val: '3,547',
            stat3Label: 'Mackey Award', stat3Val: '2018 Winner',
            stat4Label: 'Pro Bowls', stat4Val: '2x'
        },
        bio: '2018 John Mackey Award winner at Iowa alongside Noah Fant. Selected 8th overall in the 2019 Draft. Middle-of-the-field chain-mover for Minnesota.',
        status: 'Primary 3rd-down option commanding heavy target volume.'
    },
    {
        id: 'tristan-wirfs',
        name: 'Tristan Wirfs',
        position: 'OT',
        category: 'OL',
        team: 'Tampa Bay Buccaneers',
        teamAbbr: 'TB',
        number: '#78',
        draftYear: 2020,
        draftRound: '1st Round (Pick 13)',
        collegeYears: '2017–2019',
        proBowls: 3,
        allPro: '1x First-Team All-Pro',
        avatarInitials: 'TW',
        isProBowl: true,
        stats: {
            stat1Label: 'Super Bowl Ring', stat1Val: '1 (LV)',
            stat2Label: 'Pro Bowls', stat2Val: '3x',
            stat3Label: 'Pressures Allowed', stat3Val: '< 2.4%',
            stat4Label: 'Contract Status', stat4Val: 'Top-Paid OT'
        },
        bio: 'Super Bowl LV Champion who seamlessly transitioned from dominant Right Tackle to premier Left Tackle. Renowned weight-room legend at Iowa.',
        status: 'Starting Left Tackle anchoring Tampa Bay’s blindside pass protection.'
    },
    {
        id: 'tyler-linderbaum',
        name: 'Tyler Linderbaum',
        position: 'C',
        category: 'OL',
        team: 'Baltimore Ravens',
        teamAbbr: 'BAL',
        number: '#64',
        draftYear: 2022,
        draftRound: '1st Round (Pick 25)',
        collegeYears: '2018–2021',
        proBowls: 1,
        allPro: 'Pro Bowl Center',
        avatarInitials: 'TL',
        isProBowl: true,
        stats: {
            stat1Label: 'Rimington Trophy', stat1Val: '2021',
            stat2Label: 'Sacks Allowed (23)', stat2Val: '0',
            stat3Label: 'Pro Bowls', stat3Val: '1x',
            stat4Label: 'Run Block Win Rate', stat4Val: '93.1%'
        },
        bio: 'Consensus First-Team All-American and Rimington Trophy winner. Widely praised as the most agile reach-blocking and pulling center in football.',
        status: 'Starting Center commanding Baltimore’s ground attack.'
    },
    {
        id: 'cooper-dejean',
        name: 'Cooper DeJean',
        position: 'DB',
        category: 'DB',
        team: 'Philadelphia Eagles',
        teamAbbr: 'PHI',
        number: '#33',
        draftYear: 2024,
        draftRound: '2nd Round (Pick 40)',
        collegeYears: '2021–2023',
        proBowls: 0,
        allPro: 'Unanimous College All-American',
        avatarInitials: 'CD',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa Pick-Sixes', stat1Val: '3 TDs',
            stat2Label: 'Punt Ret Avg', stat2Val: '11.5 yds',
            stat3Label: 'Draft Selection', stat3Val: 'Rd 2, #40',
            stat4Label: 'Versatility', stat4Val: 'Nickel / CB / PR'
        },
        bio: 'Unanimous First-Team All-American and Tatum-Woodson DB of the Year. Dynamic playmaker in coverage and explosive return man on special teams.',
        status: 'Starting slot/nickel cornerback and primary punt returner for Philadelphia.'
    },
    {
        id: 'tory-taylor',
        name: 'Tory Taylor',
        position: 'P',
        category: 'ST',
        team: 'Chicago Bears',
        teamAbbr: 'CHI',
        number: '#19',
        draftYear: 2024,
        draftRound: '4th Round (Pick 122)',
        collegeYears: '2020–2023',
        proBowls: 0,
        allPro: 'Ray Guy Award Winner',
        avatarInitials: 'TT',
        isProBowl: false,
        stats: {
            stat1Label: 'NCAA Punt Record', stat1Val: '4,479 yds',
            stat2Label: 'Ray Guy Award', stat2Val: '2023',
            stat3Label: 'Inside 20 Rate', stat3Val: '49.1%',
            stat4Label: 'Draft Round', stat4Val: '4th'
        },
        bio: 'Australian punting icon who set the all-time single-season NCAA punting yardage record. Selected in the 4th round to flip field position on Sundays.',
        status: 'Starting punter pinning opponents deep.'
    },
    {
        id: 'jack-campbell',
        name: 'Jack Campbell',
        position: 'LB',
        category: 'LB',
        team: 'Detroit Lions',
        teamAbbr: 'DET',
        number: '#46',
        draftYear: 2023,
        draftRound: '1st Round (Pick 18)',
        collegeYears: '2019–2022',
        proBowls: 0,
        allPro: 'Butkus Award Winner',
        avatarInitials: 'JC',
        isProBowl: false,
        stats: {
            stat1Label: 'Rookie Tackles', stat1Val: '95',
            stat2Label: 'Butkus Award', stat2Val: '2022 Winner',
            stat3Label: 'Campbell Trophy', stat3Val: 'Winner',
            stat4Label: 'Draft Pick', stat4Val: '1st Rd (#18)'
        },
        bio: '2022 Butkus Award winner as the nation’s top linebacker. 6’5" inside linebacker commanding Detroit’s physical downhill run defense.',
        status: 'Starting inside linebacker and defensive signal caller.'
    },
    {
        id: 'lukas-van-ness',
        name: 'Lukas Van Ness',
        position: 'DE',
        category: 'DL',
        team: 'Green Bay Packers',
        teamAbbr: 'GB',
        number: '#90',
        draftYear: 2023,
        draftRound: '1st Round (Pick 13)',
        collegeYears: '2020–2022',
        proBowls: 0,
        allPro: 'NFL 1st Round Pick',
        avatarInitials: 'LV',
        isProBowl: false,
        stats: {
            stat1Label: 'Rookie Sacks', stat1Val: '4.0',
            stat2Label: 'Iowa Nickname', stat2Val: '"Hercules"',
            stat3Label: 'Blocked Kicks', stat3Val: '2 in 1 Game',
            stat4Label: '40-Yard Dash', stat4Val: '4.58s'
        },
        bio: 'Nicknamed "Hercules" for his brute power and acceleration. Selected 13th overall to provide interior power and perimeter edge rush in Green Bay.',
        status: 'Key edge rusher in Green Bay’s front four rotation.'
    },
    {
        id: 'riley-moss',
        name: 'Riley Moss',
        position: 'CB',
        category: 'DB',
        team: 'Denver Broncos',
        teamAbbr: 'DEN',
        number: '#21',
        draftYear: 2023,
        draftRound: '3rd Round (Pick 102)',
        collegeYears: '2018–2022',
        proBowls: 0,
        allPro: 'Big Ten DB of the Year',
        avatarInitials: 'RM',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa INTs', stat1Val: '11 picks',
            stat2Label: 'Iowa Pick-Sixes', stat2Val: '3 TDs',
            stat3Label: '40-Yard Dash', stat3Val: '4.45s',
            stat4Label: 'Role', stat4Val: 'Starting CB'
        },
        bio: 'Ankeny, Iowa native who captured Big Ten Defensive Back of the Year honors under Phil Parker. Starting outside boundary corner for Denver.',
        status: 'Starting boundary cornerback opposite Patrick Surtain II.'
    },
    {
        id: 'noah-fant',
        name: 'Noah Fant',
        position: 'TE',
        category: 'TE',
        team: 'Seattle Seahawks',
        teamAbbr: 'SEA',
        number: '#87',
        draftYear: 2019,
        draftRound: '1st Round (Pick 20)',
        collegeYears: '2016–2018',
        proBowls: 0,
        allPro: '1st Round Pick',
        avatarInitials: 'NF',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Catches', stat1Val: '252+',
            stat2Label: 'Career Rec Yds', stat2Val: '2,805',
            stat3Label: 'Iowa TDs', stat3Val: '19',
            stat4Label: 'Combine 40', stat4Val: '4.50s'
        },
        bio: 'Dynamic tight end with wide receiver speed and vertical jumping metrics. Starting TE1 in Seattle’s intermediate passing attack.',
        status: 'Starting tight end commanding seam and play-action routes.'
    },
    {
        id: 'josey-jewell',
        name: 'Josey Jewell',
        position: 'LB',
        category: 'LB',
        team: 'Carolina Panthers',
        teamAbbr: 'CAR',
        number: '#47',
        draftYear: 2018,
        draftRound: '4th Round (Pick 106)',
        collegeYears: '2014–2017',
        proBowls: 0,
        allPro: 'Consensus All-American',
        avatarInitials: 'JJ',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Tackles', stat1Val: '453+',
            stat2Label: 'Iowa Tackles', stat2Val: '437 (4th All-Time)',
            stat3Label: 'NFL Seasons', stat3Val: '7th',
            stat4Label: 'Role', stat4Val: 'Starting MLB'
        },
        bio: 'Decorah, Iowa native who became a consensus First-Team All-American. Veteran linebacker captaining Carolina’s defense.',
        status: 'Starting inside linebacker and defensive signal caller.'
    },
    {
        id: 'aj-epenesa',
        name: 'A.J. Epenesa',
        position: 'DE',
        category: 'DL',
        team: 'Buffalo Bills',
        teamAbbr: 'BUF',
        number: '#57',
        draftYear: 2020,
        draftRound: '2nd Round (Pick 54)',
        collegeYears: '2017–2019',
        proBowls: 0,
        allPro: '2x First-Team All-Big Ten',
        avatarInitials: 'AE',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Sacks', stat1Val: '15.5',
            stat2Label: 'Career INTs', stat2Val: '2 (1 Pick-Six)',
            stat3Label: 'Pass Deflections', stat3Val: '14',
            stat4Label: 'Role', stat4Val: 'Edge Rusher'
        },
        bio: 'Explosive edge rusher for Buffalo. Known for swatting passes at the line of scrimmage, strip sacks, and disciplined edge-setting against the run.',
        status: 'Primary edge rotation rusher and third-down pass rusher in Buffalo.'
    },
    {
        id: 'geno-stone',
        name: 'Geno Stone',
        position: 'S',
        category: 'DB',
        team: 'Cincinnati Bengals',
        teamAbbr: 'CIN',
        number: '#22',
        draftYear: 2020,
        draftRound: '7th Round (Pick 219)',
        collegeYears: '2017–2019',
        proBowls: 0,
        allPro: 'NFL Interception Leader (2nd in 2023)',
        avatarInitials: 'GS',
        isProBowl: false,
        stats: {
            stat1Label: '2023 INTs', stat1Val: '7 (2nd in NFL)',
            stat2Label: 'Career INTs', stat2Val: '11',
            stat3Label: 'Pass Deflections', stat3Val: '16',
            stat4Label: 'Role', stat4Val: 'Starting Free Safety'
        },
        bio: 'Instinctive deep-third centerfielder who starred under Phil Parker. Broke out with 7 interceptions in 2023 before signing a major free-agent deal in Cincinnati.',
        status: 'Starting free safety commanding Cincinnati’s deep coverage shell.'
    },
    {
        id: 'alaric-jackson',
        name: 'Alaric Jackson',
        position: 'OT',
        category: 'OL',
        team: 'Los Angeles Rams',
        teamAbbr: 'LAR',
        number: '#77',
        draftYear: 2021,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2017–2020',
        proBowls: 0,
        allPro: 'Super Bowl LVI Champion',
        avatarInitials: 'AJ',
        isProBowl: false,
        stats: {
            stat1Label: 'Super Bowl Ring', stat1Val: '1 (LVI)',
            stat2Label: 'Pass Pro Grade', stat2Val: '80.4 PFF',
            stat3Label: 'NFL Starts', stat3Val: '25+',
            stat4Label: 'Role', stat4Val: 'Starting Left Tackle'
        },
        bio: 'Four-year starter at Iowa alongside Tristan Wirfs. Overcame undrafted status to win Super Bowl LVI and become the Rams’ full-time blindside starting left tackle.',
        status: 'Starting left tackle protecting Matthew Stafford’s blind side.'
    },
    {
        id: 'anthony-nelson',
        name: 'Anthony Nelson',
        position: 'DE',
        category: 'DL',
        team: 'Tampa Bay Buccaneers',
        teamAbbr: 'TB',
        number: '#98',
        draftYear: 2019,
        draftRound: '4th Round (Pick 107)',
        collegeYears: '2015–2018',
        proBowls: 0,
        allPro: 'Super Bowl LV Champion',
        avatarInitials: 'AN',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Sacks', stat1Val: '14.5',
            stat2Label: 'Forced Fumbles', stat2Val: '4',
            stat3Label: 'Super Bowl Ring', stat3Val: '1 (LV)',
            stat4Label: 'Role', stat4Val: 'Edge Defender'
        },
        bio: 'Long, 6’7" outside linebacker and edge defender. Key pass rush contributor in Todd Bowles’ defense and Super Bowl LV champion with the Buccaneers.',
        status: 'Key edge rusher and outside run stopper in Tampa Bay’s front seven.'
    },
    {
        id: 'amani-hooker',
        name: 'Amani Hooker',
        position: 'S',
        category: 'DB',
        team: 'Tennessee Titans',
        teamAbbr: 'TEN',
        number: '#37',
        draftYear: 2019,
        draftRound: '4th Round (Pick 116)',
        collegeYears: '2016–2018',
        proBowls: 0,
        allPro: 'Big Ten Tatum-Woodson Winner',
        avatarInitials: 'AH',
        isProBowl: false,
        stats: {
            stat1Label: 'Career INTs', stat1Val: '8 picks',
            stat2Label: 'Career Tackles', stat2Val: '280+',
            stat3Label: 'Forced Fumbles', stat3Val: '5',
            stat4Label: 'Role', stat4Val: 'Starting Strong Safety'
        },
        bio: 'Big Ten Tatum-Woodson Defensive Back of the Year who developed under Phil Parker. Starting safety and defensive enforcer in Tennessee.',
        status: 'Starting safety directing pass coverages.'
    },
    {
        id: 'james-daniels',
        name: 'James Daniels',
        position: 'OG',
        category: 'OL',
        team: 'Pittsburgh Steelers',
        teamAbbr: 'PIT',
        number: '#78',
        draftYear: 2018,
        draftRound: '2nd Round (Pick 39)',
        collegeYears: '2015–2017',
        proBowls: 0,
        allPro: 'NFL 7th-Year Veteran',
        avatarInitials: 'JD',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Starts', stat1Val: '90+',
            stat2Label: 'Penalties Allowed', stat2Val: '< 1 per season',
            stat3Label: 'Pass Pro Win Rate', stat3Val: '97.6%',
            stat4Label: 'Role', stat4Val: 'Starting Right Guard'
        },
        bio: 'Technically sound Hawkeye interior lineman who started as a true freshman for Kirk Ferentz. Steady veteran in Pittsburgh.',
        status: 'Starting interior guard anchoring run blocking.'
    },
    {
        id: 'chauncey-golston',
        name: 'Chauncey Golston',
        position: 'DE',
        category: 'DL',
        team: 'Dallas Cowboys',
        teamAbbr: 'DAL',
        number: '#99',
        draftYear: 2021,
        draftRound: '3rd Round (Pick 84)',
        collegeYears: '2017–2020',
        proBowls: 0,
        allPro: 'First-Team All-Big Ten',
        avatarInitials: 'CG',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Tackles', stat1Val: '85+',
            stat2Label: 'Career Sacks', stat2Val: '5.5',
            stat3Label: 'Defensive Stops', stat3Val: '42',
            stat4Label: 'Alignment', stat4Val: 'Edge / 3-Tech Flex'
        },
        bio: 'High-motor trench defender capable of setting the edge or sliding inside to 3-technique tackle in passing situations.',
        status: 'Rotational pass rusher and short-yardage run stopper.'
    },
    {
        id: 'dane-belton',
        name: 'Dane Belton',
        position: 'S',
        category: 'DB',
        team: 'New York Giants',
        teamAbbr: 'NYG',
        number: '#24',
        draftYear: 2022,
        draftRound: '4th Round (Pick 114)',
        collegeYears: '2019–2021',
        proBowls: 0,
        allPro: 'First-Team All-Big Ten',
        avatarInitials: 'DB',
        isProBowl: false,
        stats: {
            stat1Label: 'Career INTs', stat1Val: '4',
            stat2Label: 'Fumble Recoveries', stat2Val: '3',
            stat3Label: 'Iowa INTs', stat3Val: '5 in 2021',
            stat4Label: 'Role', stat4Val: 'Safety / Box DB'
        },
        bio: 'Former Iowa "Cash" position standout who led the Big Ten in interceptions. Ball-hawking hybrid safety for the Giants.',
        status: 'Rotational safety and core special teams contributor.'
    },
    {
        id: 'casey-kreiter',
        name: 'Casey Kreiter',
        position: 'LS',
        category: 'ST',
        team: 'New York Giants',
        teamAbbr: 'NYG',
        number: '#58',
        draftYear: 2014,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2010–2013',
        proBowls: 1,
        allPro: 'Pro Bowl Long Snapper',
        avatarInitials: 'CK',
        isProBowl: true,
        stats: {
            stat1Label: 'NFL Seasons', stat1Val: '10th Season',
            stat2Label: 'Pro Bowls', stat2Val: '1x (2018)',
            stat3Label: 'Clean Snaps', stat3Val: '99.9%',
            stat4Label: 'Role', stat4Val: 'Starting Long Snapper'
        },
        bio: 'Former science teacher who developed into one of the NFL’s most consistent long snappers over a decade in Denver and New York.',
        status: 'Starting long snapper commanding Giants special teams units.'
    },
    {
        id: 'nick-niemann',
        name: 'Nick Niemann',
        position: 'LB',
        category: 'LB',
        team: 'Los Angeles Chargers',
        teamAbbr: 'LAC',
        number: '#31',
        draftYear: 2021,
        draftRound: '6th Round (Pick 185)',
        collegeYears: '2016–2020',
        proBowls: 0,
        allPro: 'Special Teams Captain',
        avatarInitials: 'NN',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Tackles', stat1Val: '65+',
            stat2Label: 'ST Tackles', stat2Val: '34',
            stat3Label: '40-Yard Dash', stat3Val: '4.45s',
            stat4Label: 'Role', stat4Val: 'Inside LB / ST Ace'
        },
        bio: 'Athletic linebacker with 4.45 speed. Part of the legendary Niemann Hawkeye linebacker family. Key special teams leader.',
        status: 'Rotational inside linebacker and special teams ace.'
    },
    {
        id: 'ben-niemann',
        name: 'Ben Niemann',
        position: 'LB',
        category: 'LB',
        team: 'Detroit Lions',
        teamAbbr: 'DET',
        number: '#50',
        draftYear: 2018,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2014–2017',
        proBowls: 0,
        allPro: 'Super Bowl LIV Champion',
        avatarInitials: 'BN',
        isProBowl: false,
        stats: {
            stat1Label: 'Super Bowl Ring', stat1Val: '1 (LIV)',
            stat2Label: 'Career Tackles', stat2Val: '240+',
            stat3Label: 'Fumble Return TD', stat3Val: '1',
            stat4Label: 'Role', stat4Val: 'Veteran Linebacker'
        },
        bio: 'Super Bowl LIV Champion with Kansas City. High-IQ second-level linebacker with over 240 career tackles across seven NFL campaigns.',
        status: 'Veteran inside linebacker depth and defensive signal caller in Detroit.'
    },
    {
        id: 'kristian-welch',
        name: 'Kristian Welch',
        position: 'LB',
        category: 'LB',
        team: 'Denver Broncos',
        teamAbbr: 'DEN',
        number: '#54',
        draftYear: 2020,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2016–2019',
        proBowls: 0,
        allPro: 'Core Special Teams Ace',
        avatarInitials: 'KW',
        isProBowl: false,
        stats: {
            stat1Label: 'Career Tackles', stat1Val: '50+',
            stat2Label: 'ST Snaps', stat2Val: '900+',
            stat3Label: 'Fumble Recoveries', stat3Val: '2',
            stat4Label: 'Role', stat4Val: 'Linebacker / Special Teams'
        },
        bio: 'Relentless motor linebacker who emerged from Wisconsin to anchor Hawkeye units. Has built a durable 5-year NFL career on special teams.',
        status: 'Core special teams enforcer and reserve inside linebacker.'
    },
    {
        id: 'tyler-goodson',
        name: 'Tyler Goodson',
        position: 'RB',
        category: 'OFF',
        team: 'Indianapolis Colts',
        teamAbbr: 'IND',
        number: '#31',
        draftYear: 2022,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2019–2021',
        proBowls: 0,
        allPro: 'First-Team All-Big Ten',
        avatarInitials: 'TG',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa Rec/Rush', stat1Val: '3,091 Yds',
            stat2Label: 'NFL Touchdowns', stat2Val: '2 TDs',
            stat3Label: 'Yards Per Carry', stat3Val: '4.7 ypc',
            stat4Label: 'Role', stat4Val: 'Change of Pace RB'
        },
        bio: 'Dynamic running back who led Iowa in rushing for three straight seasons. Explosive change-of-pace weapon and third-down receiver for Indianapolis.',
        status: 'Change-of-pace running back and kick return contributor.'
    },
    {
        id: 'ihmir-smith-marsette',
        name: 'Ihmir Smith-Marsette',
        position: 'WR',
        category: 'OFF',
        team: 'New York Giants',
        teamAbbr: 'NYG',
        number: '#15',
        draftYear: 2021,
        draftRound: '5th Round (Pick 157)',
        collegeYears: '2017–2020',
        proBowls: 0,
        allPro: 'Super Bowl LVII Champion',
        avatarInitials: 'IS',
        isProBowl: false,
        stats: {
            stat1Label: 'Punt Return TD', stat1Val: '79-Yd TD',
            stat2Label: 'Super Bowl Ring', stat2Val: '1 (LVII)',
            stat3Label: 'Iowa Return TDs', stat3Val: '2 Kickoff TDs',
            stat4Label: 'Role', stat4Val: 'Returner / Slot WR'
        },
        bio: 'Big Ten Rodgers-Dwight Return Specialist of the Year. Super Bowl LVII champion who provides electric return ability and deep slot speed.',
        status: 'Primary return specialist and dynamic gadget receiver.'
    },
    {
        id: 'kaevon-merriweather',
        name: 'Kaevon Merriweather',
        position: 'S',
        category: 'DB',
        team: 'Tampa Bay Buccaneers',
        teamAbbr: 'TB',
        number: '#26',
        draftYear: 2023,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2018–2022',
        proBowls: 0,
        allPro: 'First-Team All-American',
        avatarInitials: 'KM',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa INTs', stat1Val: '3 in 2022',
            stat2Label: 'Defensive TDs', stat2Val: 'Fumble Return TD',
            stat3Label: 'NFL Tackles', stat3Val: '25+',
            stat4Label: 'Role', stat4Val: 'Safety / Core Teams'
        },
        bio: 'First-Team All-American safety who quarterbacked Iowa’s secondary in 2022. Physical downhill alley runner in Tampa Bay’s secondary.',
        status: 'Safety depth and physical special teams gunner.'
    },
    {
        id: 'cj-beathard',
        name: 'C.J. Beathard',
        position: 'QB',
        category: 'OFF',
        team: 'Jacksonville Jaguars',
        teamAbbr: 'JAX',
        number: '#3',
        draftYear: 2017,
        draftRound: '3rd Round (Pick 104)',
        collegeYears: '2013–2016',
        proBowls: 0,
        allPro: 'Rose Bowl QB (12-0 Regular Season)',
        avatarInitials: 'CB',
        isProBowl: false,
        stats: {
            stat1Label: 'NFL Pass Yds', stat1Val: '3,886',
            stat2Label: 'NFL Pass TDs', stat2Val: '19',
            stat3Label: 'Iowa Record', stat3Val: '21-6 as Starter',
            stat4Label: 'Role', stat4Val: 'Veteran Backup QB'
        },
        bio: 'Led Iowa to an undefeated 12-0 regular season and 2016 Rose Bowl berth. Revered in NFL locker rooms for toughness, leadership, and veteran preparation.',
        status: 'Key veteran backup quarterback in the AFC.'
    },
    {
        id: 'daviyon-nixon',
        name: 'Daviyon Nixon',
        position: 'DT',
        category: 'DL',
        team: 'Miami Dolphins',
        teamAbbr: 'MIA',
        number: '#94',
        draftYear: 2021,
        draftRound: '5th Round (Pick 158)',
        collegeYears: '2018–2020',
        proBowls: 0,
        allPro: 'Unanimous Consensus All-American',
        avatarInitials: 'DN',
        isProBowl: false,
        stats: {
            stat1Label: 'Big Ten DPOY', stat1Val: '2020 Winner',
            stat2Label: 'Nagurski Finalist', stat2Val: '2020',
            stat3Label: '71-Yd Pick Six', stat3Val: 'Iconic vs PSU',
            stat4Label: 'Role', stat4Val: 'Interior DL'
        },
        bio: '2020 Big Ten Defensive Player of the Year and Nagurski Trophy finalist. Powerful interior penetrator capable of collapsing pockets from the 3-technique.',
        status: 'Interior defensive tackle rotation and run stopper.'
    },
    {
        id: 'jack-heflin',
        name: 'Jack Heflin',
        position: 'DT',
        category: 'DL',
        team: 'New Orleans Saints',
        teamAbbr: 'NO',
        number: '#95',
        draftYear: 2021,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2020',
        proBowls: 0,
        allPro: 'Honorable Mention All-Big Ten',
        avatarInitials: 'JH',
        isProBowl: false,
        stats: {
            stat1Label: 'Tackles for Loss', stat1Val: '17.5 College',
            stat2Label: 'Run Stops', stat2Val: 'Dominant 1-Tech',
            stat3Label: 'Weight', stat3Val: '318 lbs',
            stat4Label: 'Role', stat4Val: 'Nose Tackle'
        },
        bio: 'True throwback nose tackle who transferred to Iowa to anchor the interior trenches. Strong two-gapping defender who eats double teams.',
        status: 'Interior nose tackle and goal-line run defender.'
    },
    {
        id: 'matt-hankins',
        name: 'Matt Hankins',
        position: 'CB',
        category: 'DB',
        team: 'Los Angeles Chargers',
        teamAbbr: 'LAC',
        number: '#36',
        draftYear: 2022,
        draftRound: 'Undrafted Free Agent',
        collegeYears: '2017–2021',
        proBowls: 0,
        allPro: 'Second-Team All-American',
        avatarInitials: 'MH',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa INTs', stat1Val: '6 picks',
            stat2Label: 'Pass Breakups', stat2Val: '21',
            stat3Label: 'College Starts', stat3Val: '37 Games',
            stat4Label: 'Role', stat4Val: 'Cornerback'
        },
        bio: 'Veteran five-year starter in Phil Parker’s defense who earned Second-Team All-American honors in 2021. Disciplined boundary and off-man cornerback.',
        status: 'Cornerback depth and secondary coverage contributor.'
    },
    {
        id: 'logan-lee',
        name: 'Logan Lee',
        position: 'DT',
        category: 'DL',
        team: 'Pittsburgh Steelers',
        teamAbbr: 'PIT',
        number: '#91',
        draftYear: 2024,
        draftRound: '6th Round (Pick 178)',
        collegeYears: '2020–2023',
        proBowls: 0,
        allPro: 'Honorable Mention All-Big Ten',
        avatarInitials: 'LL',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa Sacks', stat1Val: '9.0',
            stat2Label: 'Tackles for Loss', stat2Val: '18.5',
            stat3Label: 'Draft Round', stat3Val: '6th (Pick 178)',
            stat4Label: 'Alignment', stat4Val: 'Interior DL'
        },
        bio: 'Tough, high-effort interior defensive tackle who was an anchor on Iowa’s top-ranked defensive front.',
        status: 'Interior defensive line depth and wedge buster.'
    },
    {
        id: 'erick-all',
        name: 'Erick All',
        position: 'TE',
        category: 'TE',
        team: 'Cincinnati Bengals',
        teamAbbr: 'CIN',
        number: '#83',
        draftYear: 2024,
        draftRound: '4th Round (Pick 115)',
        collegeYears: '2023',
        proBowls: 0,
        allPro: '4th Round Selection',
        avatarInitials: 'EA',
        isProBowl: false,
        stats: {
            stat1Label: 'Iowa Rec Yds', stat1Val: '299 (7 gms)',
            stat2Label: 'Iowa TDs', stat2Val: '3',
            stat3Label: 'Combine Size', stat3Val: '6-4, 252 lbs',
            stat4Label: 'Target Share', stat4Val: 'High Red Zone'
        },
        bio: 'Athletic tight end weapon drafted into Joe Burrow’s Cincinnati Bengals passing attack.',
        status: 'Ascending red-zone target in multiple-tight-end packages.'
    }
];

// Dedicated Kinnick TE Legends with Dual College vs. NFL Lifetime Stat Ledgers
const TEU_LEGENDS = [
    {
        id: 'dallas-clark',
        name: 'Dallas Clark',
        initials: 'DC',
        era: '2000–2002 Iowa • 2003–2013 NFL',
        teams: 'Colts, Buccaneers, Ravens (1st Round, Pick 24)',
        accolades: 'Super Bowl XLI Champion • 1st-Team All-Pro • 2002 Mackey Award',
        collegeBio: 'Former walk-on linebacker who transformed into a consensus First-Team All-American and Iowa’s first John Mackey Award winner. Scored the legendary 95-yard touchdown reception vs. Purdue in 2002.',
        collegeStats: [
            { label: 'Receptions', val: '81 Rec' },
            { label: 'Receiving Yds', val: '1,281 Yds' },
            { label: 'Touchdowns', val: '8 TDs' },
            { label: 'Yards Per Catch', val: '15.8 YPC' }
        ],
        nflBio: 'Revolutionized the modern "F-tight end" flex position alongside Peyton Manning in Indianapolis. Became the first tight end in NFL history to record 100 receptions in a single season (2009).',
        nflStats: [
            { label: 'NFL Catches', val: '505 Rec' },
            { label: 'NFL Rec Yds', val: '5,665 Yds' },
            { label: 'NFL Touchdowns', val: '53 TDs' },
            { label: 'Postseason TDs', val: '4 Playoff TDs' }
        ]
    },
    {
        id: 'marv-cook',
        name: 'Marv Cook',
        initials: 'MC',
        era: '1985–1988 Iowa • 1989–1995 NFL',
        teams: 'Patriots, Bears, Rams (3rd Round, Pick 63)',
        accolades: '2x NFL Pro Bowl • 1991 First-Team All-Pro • Consensus All-American',
        collegeBio: 'Consensus First-Team All-American for Hayden Fry. Led the Big Ten in receptions by a tight end and caught the memorable game-winning 4th-down touchdown pass against Ohio State.',
        collegeStats: [
            { label: 'Receptions', val: '126 Rec' },
            { label: 'Receiving Yds', val: '1,825 Yds' },
            { label: 'Touchdowns', val: '6 TDs' },
            { label: 'Career Starts', val: '38 Starts' }
        ],
        nflBio: 'Selected to consecutive Pro Bowls in New England. Led all NFL tight ends in receptions in 1991 with 82 catches for 808 yards.',
        nflStats: [
            { label: 'NFL Catches', val: '257 Rec' },
            { label: 'NFL Rec Yds', val: '2,190 Yds' },
            { label: 'NFL Touchdowns', val: '13 TDs' },
            { label: 'All-Pro Seasons', val: '1x 1st-Team' }
        ]
    },
    {
        id: 'tony-moeaki',
        name: 'Tony Moeaki',
        initials: 'TM',
        era: '2005–2009 Iowa • 2010–2015 NFL',
        teams: 'Chiefs, Bills, Falcons (3rd Round, Pick 93)',
        accolades: '2010 Orange Bowl Champion • PFWA NFL All-Rookie Team',
        collegeBio: 'First-Team All-Big Ten weapon renowned for legendary acrobatic catches, including his viral one-handed touchdown grab vs. Syracuse and a 2-touchdown Orange Bowl campaign.',
        collegeStats: [
            { label: 'Receptions', val: '76 Rec' },
            { label: 'Receiving Yds', val: '953 Yds' },
            { label: 'Touchdowns', val: '11 TDs' },
            { label: 'Bowl Victories', val: 'Orange & Outback' }
        ],
        nflBio: 'Immediate impact starter for Kansas City, capturing PFWA All-Rookie honors with 47 receptions for 556 yards and 3 touchdowns in his debut campaign.',
        nflStats: [
            { label: 'NFL Catches', val: '91 Rec' },
            { label: 'NFL Rec Yds', val: '1,201 Yds' },
            { label: 'NFL Touchdowns', val: '6 TDs' },
            { label: 'NFL Seasons', val: '6 Campaigns' }
        ]
    },
    {
        id: 'scott-chandler',
        name: 'Scott Chandler',
        initials: 'SC',
        era: '2003–2006 Iowa • 2007–2015 NFL',
        teams: 'Bills, Patriots, Chargers (4th Round, Pick 129)',
        accolades: '9 NFL Campaigns • 21 NFL Touchdowns • Capital One Bowl Champion',
        collegeBio: '6’7" red-zone mismatch for Kirk Ferentz who paced Hawkeye passing attacks for three seasons and anchored Iowa’s 2004 Big Ten Championship squad.',
        collegeStats: [
            { label: 'Receptions', val: '117 Rec' },
            { label: 'Receiving Yds', val: '1,467 Yds' },
            { label: 'Touchdowns', val: '10 TDs' },
            { label: 'Big Ten Rings', val: '2004 Champion' }
        ],
        nflBio: 'Durable 9-year NFL veteran who served as the Buffalo Bills’ top touchdown target before joining Tom Brady in New England’s tight-split offense.',
        nflStats: [
            { label: 'NFL Catches', val: '205 Rec' },
            { label: 'NFL Rec Yds', val: '2,379 Yds' },
            { label: 'NFL Touchdowns', val: '21 TDs' },
            { label: 'Postseason Games', val: '4 Games' }
        ]
    }
];

// Legends Ring of Honor
const LEGENDS = [
    {
        name: 'Bob Sanders',
        pos: 'S',
        team: 'Indianapolis Colts',
        years: '2004–2011',
        highlight: '2007 NFL Defensive Player of the Year',
        bio: 'The human missile. Transformed the Colts defense, leading them to a Super Bowl XLI championship. One of only a few safeties in NFL history to win NFL DPOY.'
    },
    {
        name: 'Dallas Clark',
        pos: 'TE',
        team: 'Indianapolis Colts',
        years: '2003–2013',
        highlight: '1x First-Team All-Pro • 100 Catches in 2009',
        bio: 'Mackey Award winner who revolutionized the hybrid tight end position alongside Peyton Manning. Caught 100 passes for 1,106 yards in 2009.'
    },
    {
        name: 'Marshal Yanda',
        pos: 'OG',
        team: 'Baltimore Ravens',
        years: '2007–2019',
        highlight: '8x Pro Bowl • 2x 1st-Team All-Pro • SB XLVII',
        bio: 'Widely considered one of the greatest offensive guards in NFL history. Future Hall of Famer who set the benchmark for interior line play.'
    },
    {
        name: 'Paul Krause',
        pos: 'S',
        team: 'Vikings / Redskins',
        years: '1964–1979',
        highlight: 'NFL All-Time Interceptions Leader (81 INTs)',
        bio: 'Pro Football Hall of Famer (Class of 1998). Holds the all-time NFL record with 81 career interceptions—standing for over 45 years.'
    }
];

// What to Watch Storylines
const STORYLINES = [
    {
        id: 'story-1',
        category: 'ROOKIE',
        badgeText: 'Rookies & Breakouts',
        headline: 'Cooper DeJean Matching Up on Dynamic Slot Weapons',
        matchup: 'Philadelphia Eagles @ Tampa Bay Buccaneers',
        network: 'FOX • 1:00 PM ET',
        players: ['Cooper DeJean', 'Tristan Wirfs'],
        whyWatch: 'Cooper DeJean has cemented himself as Philadelphia’s primary nickel defender while handling punt return duties. This week he faces Chris Godwin and Mike Evans inside the numbers.',
        tacticalKey: 'Keep an eye on DeJean’s open-field tackling in space and how Philadelphia schemes his robber zone assignments.'
    },
    {
        id: 'story-2',
        category: 'TEU',
        badgeText: 'Tight End U Showcase',
        headline: 'Sam LaPorta in Prime Time Red-Zone Showcase',
        matchup: 'Seattle Seahawks @ Detroit Lions',
        network: 'Monday Night Football • 8:15 PM ET (ABC/ESPN)',
        players: ['Sam LaPorta', 'Noah Fant'],
        whyWatch: 'Under the Ford Field bright lights, Ben Johnson schemes LaPorta on delayed wheel routes and play-action seams against second-level linebackers.',
        tacticalKey: 'Watch for LaPorta on 3rd-and-short bootlegs where his run-blocking disguise creates wide-open flats.'
    },
    {
        id: 'story-3',
        category: 'TRENCH',
        badgeText: 'Trench Battles',
        headline: 'Tristan Wirfs vs. Fierce Edge Rushing Speed',
        matchup: 'Tampa Bay Buccaneers vs. Philadelphia Eagles',
        network: 'FOX • 1:00 PM ET',
        players: ['Tristan Wirfs', 'Cooper DeJean'],
        whyWatch: 'Wirfs is widely regarded as one of the NFL’s premier pass protectors. He faces an elite rotation of speed and bull-rush edge defenders in this high-stakes NFC showdown.',
        tacticalKey: 'Observe Wirfs’ initial pass set kick-step against outside speed rushes and his anchor against power counters.'
    },
    {
        id: 'story-4',
        category: 'TRENCH',
        badgeText: 'Trench Battles',
        headline: 'Tyler Linderbaum Road Grader Test in Division Duel',
        matchup: 'Baltimore Ravens @ Cincinnati Bengals',
        network: 'CBS • 1:00 PM ET',
        players: ['Tyler Linderbaum', 'Erick All'],
        whyWatch: 'Linderbaum’s high-school state championship wrestling pedigree is on full display as Baltimore runs wide-zone stretch concepts with Derrick Henry.',
        tacticalKey: 'Look for Linderbaum reaching 1-technique and 3-technique defensive tackles, and climbing to second-level linebackers.'
    },
    {
        id: 'story-5',
        category: 'HEAD_TO_HEAD',
        badgeText: 'Hawk vs. Hawk',
        headline: 'Lukas Van Ness Collides with Sam LaPorta & Jack Campbell',
        matchup: 'Detroit Lions vs. Green Bay Packers',
        network: 'FOX • 4:25 PM ET',
        players: ['Lukas Van Ness', 'Sam LaPorta', 'Jack Campbell'],
        whyWatch: 'A 2023 Iowa draft class reunion. First-rounder Lukas Van Ness rushes the perimeter directly against his collegiate teammates.',
        tacticalKey: 'Van Ness setting the edge on outside tosses and Campbell diagnosing downhill from middle linebacker.'
    }
];

// Monday Debrief Weekly Box Score Recaps
const RECAP_WEEKS_DATA = {
    'recap-week-3': {
        gameBall: {
            badge: 'Week 3 National Hawkeye Game Ball',
            playerId: 'sam-laporta',
            name: 'Sam LaPorta',
            subtitle: 'Detroit Lions • Tight End (#87)',
            summary: 'Dominated the middle of the field and red zone, hauling in 7 receptions for 94 yards and 2 touchdowns while sealing the edge on Detroit’s game-clinching fourth-quarter drive.',
            metrics: [
                { label: 'Receptions', val: '7', color: 'text-white' },
                { label: 'Rec Yards', val: '94', color: 'text-iowa-gold' },
                { label: 'Touchdowns', val: '2 TDs', color: 'text-emerald-400' },
                { label: 'YAC', val: '41 yds', color: 'text-white' }
            ]
        },
        offense: [
            { id: 'sam-laporta', name: 'Sam LaPorta (DET)', note: '7 rec, 94 yds, 2 red-zone TDs', stat: '2 TDs', sub: 'TE1 Overall', subColor: 'text-emerald-400' },
            { id: 'george-kittle', name: 'George Kittle (SF)', note: '6 rec, 88 yds, 1 seam TD + elite run sealing', stat: '88 yds', sub: '1 TD', subColor: 'text-iowa-gold' },
            { id: 'noah-fant', name: 'Noah Fant (SEA)', note: '5 rec, 61 yds, 1 TD on play-action flat', stat: '61 yds', sub: '1 TD', subColor: 'text-iowa-gold' },
            { id: 'tj-hockenson', name: 'T.J. Hockenson (MIN)', note: '6 rec, 67 yds, four 3rd-down conversions', stat: '6 rec', sub: '4 1st Downs', subColor: 'text-slate-400' }
        ],
        defense: [
            { id: 'jack-campbell', name: 'Jack Campbell (DET)', note: '11 tackles, 2 TFLs, 4th-down goal-line stop', stat: '11 TKL', sub: '2 TFL', subColor: 'text-emerald-400' },
            { id: 'cooper-dejean', name: 'Cooper DeJean (PHI)', note: '8 solo tackles in slot, 2 PBUs, 24-yd PR', stat: '8 SOLO', sub: '2 PBU', subColor: 'text-emerald-400' },
            { id: 'riley-moss', name: 'Riley Moss (DEN)', note: '6 tackles, 1 PBU, 38.4 passer rating allowed', stat: '1 PBU', sub: 'Lockdown', subColor: 'text-iowa-gold' },
            { id: 'aj-epenesa', name: 'A.J. Epenesa (BUF)', note: '1.0 sack, 2 QB hits, 1 batted pass at LOS', stat: '1.0 SCK', sub: '2 QB Hits', subColor: 'text-emerald-400' }
        ],
        trench: [
            { id: 'tristan-wirfs', name: 'Tristan Wirfs (TB)', note: '0 sacks, 0 QB hits on 41 pass-blocking snaps', stat: '0 SCK', sub: '98.4% PBWR', subColor: 'text-iowa-gold' },
            { id: 'tyler-linderbaum', name: 'Tyler Linderbaum (BAL)', note: '0 pressures allowed, 220 team rush yds led', stat: '0 PRES', sub: 'AFC OL Week', subColor: 'text-iowa-gold' },
            { id: 'tory-taylor', name: 'Tory Taylor (CHI)', note: '5 punts, 50.4 gross avg, 3 pinned inside 10', stat: '50.4 AVG', sub: '3 In-10', subColor: 'text-emerald-400' },
            { id: 'alaric-jackson', name: 'Alaric Jackson (LAR)', note: 'Clean blindside sheet on 38 pass sets', stat: '0 SCK', sub: '82.1 PFF', subColor: 'text-amber-400' }
        ]
    },
    'recap-week-2': {
        gameBall: {
            badge: 'Week 2 National Hawkeye Game Ball',
            playerId: 'george-kittle',
            name: 'George Kittle',
            subtitle: 'San Francisco 49ers • Tight End (#85)',
            summary: 'Paced all NFL tight ends with 7 catches for 112 yards and a physical 31-yard catch-and-run score while grading out as the league’s #1 run-blocking tight end.',
            metrics: [
                { label: 'Receptions', val: '7', color: 'text-white' },
                { label: 'Rec Yards', val: '112', color: 'text-iowa-gold' },
                { label: 'Touchdowns', val: '1 TD', color: 'text-emerald-400' },
                { label: 'Yards / Rec', val: '16.0', color: 'text-white' }
            ]
        },
        offense: [
            { id: 'george-kittle', name: 'George Kittle (SF)', note: '7 rec, 112 yds, 1 TD, 64 YAC', stat: '112 yds', sub: '1 TD', subColor: 'text-emerald-400' },
            { id: 'tj-hockenson', name: 'T.J. Hockenson (MIN)', note: '8 rec, 82 yds, high-volume 3rd-down chain mover', stat: '8 rec', sub: '82 yds', subColor: 'text-iowa-gold' },
            { id: 'tyler-goodson', name: 'Tyler Goodson (IND)', note: '54 scrimmage yds, 1 receiving TD out of backfield', stat: '54 yds', sub: '1 TD', subColor: 'text-emerald-400' },
            { id: 'erick-all', name: 'Erick All (CIN)', note: '4 rec, 43 yds on 100% catch rate', stat: '4/4', sub: '43 yds', subColor: 'text-slate-400' }
        ],
        defense: [
            { id: 'geno-stone', name: 'Geno Stone (CIN)', note: '1 deep-middle INT, 6 tackles, 0 YAC allowed', stat: '1 INT', sub: '6 TKL', subColor: 'text-emerald-400' },
            { id: 'josey-jewell', name: 'Josey Jewell (CAR)', note: '10 tackles, 1 forced fumble, defensive green-dot', stat: '10 TKL', sub: '1 FF', subColor: 'text-emerald-400' },
            { id: 'lukas-van-ness', name: 'Lukas Van Ness (GB)', note: '1.0 sack, 3 pressures, 2 run stops on the edge', stat: '1.0 SCK', sub: '3 PRES', subColor: 'text-iowa-gold' },
            { id: 'amani-hooker', name: 'Amani Hooker (TEN)', note: '7 tackles, 1 TFL in box run support', stat: '7 TKL', sub: '1 TFL', subColor: 'text-slate-400' }
        ],
        trench: [
            { id: 'tyler-linderbaum', name: 'Tyler Linderbaum (BAL)', note: '95.2% run-block win rate on wide-zone climbs', stat: '95.2%', sub: '0 Sacks', subColor: 'text-iowa-gold' },
            { id: 'james-daniels', name: 'James Daniels (PIT)', note: 'Zero pressures, zero penalties on 62 snaps', stat: '0 PRES', sub: '0 Flags', subColor: 'text-emerald-400' },
            { id: 'tory-taylor', name: 'Tory Taylor (CHI)', note: '49.1 gross avg, 0 touchbacks, long of 61 yds', stat: '61 LNG', sub: '0 TB', subColor: 'text-amber-400' },
            { id: 'casey-kreiter', name: 'Casey Kreiter (NYG)', note: '100% clean snaps on 8 kicks & punts + 1 ST tackle', stat: '8/8', sub: '1 ST TKL', subColor: 'text-slate-400' }
        ]
    },
    'recap-week-1': {
        gameBall: {
            badge: 'Week 1 National Hawkeye Game Ball',
            playerId: 'tristan-wirfs',
            name: 'Tristan Wirfs',
            subtitle: 'Tampa Bay Buccaneers • Left Tackle (#78)',
            summary: 'Opened the season with an absolute masterclass at Left Tackle—46 pass-blocking sets with zero sacks, zero hits, and zero pressures against an All-Pro edge defender.',
            metrics: [
                { label: 'Pass Sets', val: '46', color: 'text-white' },
                { label: 'Pressures', val: '0', color: 'text-emerald-400' },
                { label: 'PB Win Rate', val: '100%', color: 'text-iowa-gold' },
                { label: 'Penalties', val: '0', color: 'text-white' }
            ]
        },
        offense: [
            { id: 'sam-laporta', name: 'Sam LaPorta (DET)', note: '6 rec, 74 yds, key 4th-quarter seam conversion', stat: '74 yds', sub: '6 rec', subColor: 'text-iowa-gold' },
            { id: 'george-kittle', name: 'George Kittle (SF)', note: '5 rec, 68 yds, 1 TD on play-action bootleg', stat: '68 yds', sub: '1 TD', subColor: 'text-emerald-400' },
            { id: 'noah-fant', name: 'Noah Fant (SEA)', note: '4 rec, 52 yds across intermediate crossers', stat: '52 yds', sub: '13.0 YPC', subColor: 'text-slate-400' },
            { id: 'ihmir-smith-marsette', name: 'Ihmir Smith-Marsette (NYG)', note: '38-yard punt return sparking scoring drive', stat: '38 PR', sub: 'Field Flip', subColor: 'text-iowa-gold' }
        ],
        defense: [
            { id: 'cooper-dejean', name: 'Cooper DeJean (PHI)', note: '6 solo tackles, 1 PBU in crisp nickel debut', stat: '6 SOLO', sub: '1 PBU', subColor: 'text-emerald-400' },
            { id: 'jack-campbell', name: 'Jack Campbell (DET)', note: '9 combined tackles, 1 TFL, 1 QB hurry', stat: '9 TKL', sub: '1 TFL', subColor: 'text-emerald-400' },
            { id: 'anthony-nelson', name: 'Anthony Nelson (TB)', note: '1.0 strip sack & fumble recovery in 3rd quarter', stat: '1.0 SCK', sub: '1 FF/FR', subColor: 'text-iowa-gold' },
            { id: 'dane-belton', name: 'Dane Belton (NYG)', note: '5 tackles, 1 red-zone pass breakup', stat: '5 TKL', sub: '1 PBU', subColor: 'text-slate-400' }
        ],
        trench: [
            { id: 'tristan-wirfs', name: 'Tristan Wirfs (TB)', note: '46 pass sets, 0 pressures, 0 penalties', stat: '100%', sub: 'Perfect Sheet', subColor: 'text-iowa-gold' },
            { id: 'tyler-linderbaum', name: 'Tyler Linderbaum (BAL)', note: 'Dominant reach blocks pacing 185 rush yds', stat: '0 SCK', sub: '93.8% RBWR', subColor: 'text-iowa-gold' },
            { id: 'tory-taylor', name: 'Tory Taylor (CHI)', note: '4 punts, 48.8 avg, 3 inside the 20-yard line', stat: '48.8 AVG', sub: '3 In-20', subColor: 'text-emerald-400' },
            { id: 'nick-niemann', name: 'Nick Niemann (LAC)', note: '2 solo special teams tackles inside the 20', stat: '2 ST TKL', sub: 'Captain', subColor: 'text-amber-400' }
        ]
    }
};

// Scouting Report Weekly Slates
const DIGEST_SLATES = {
    'week-curr': {
        takeawaysSub: 'Prior Week Performance Debrief',
        takeawaysBadge: 'Official Review',
        gameBall: {
            team: 'Detroit Lions',
            playerId: 'sam-laporta',
            initials: 'SL',
            title: 'Sam LaPorta • TE',
            statline: '7 Catches, 94 Yards, 2 TDs • Dominant Red-Zone & Seam Execution'
        },
        bullets: [
            { icon: 'shield', title: 'Tristan Wirfs (TB) & Tyler Linderbaum (BAL):', text: 'Combined for 127 pass-blocking snaps with 0 sacks and just 1 QB hurry allowed against premier edge rushers.' },
            { icon: 'zap', title: 'Cooper DeJean (PHI):', text: 'Logged 8 solo tackles in slot coverage, 2 pass deflections, and flipped field position with a 24-yard punt return.' },
            { icon: 'target', title: 'Tory Taylor (CHI):', text: 'Averaged 50.4 gross yards on 5 punts, pinning 3 inside the 10-yard line, leading the NFL in net punting efficiency for the week.' },
            { icon: 'crosshair', title: 'Jack Campbell (DET):', text: 'Led the Lions front with 11 combined tackles (2 TFLs) and an emphatic 4th-down goal-line stop.' }
        ],
        keysSub: 'Upcoming Slate Look-Ahead',
        keysBadge: 'Film Room',
        keys: [
            { title: 'Focus 1: Hawkeye TE Scheme Alignment', tag: 'Prime Time Broadcast', desc: 'George Kittle serves as San Francisco’s primary run-game blocker and play-action target. Expect Kyle Shanahan to dial up designed seam balls down the hash against Cover-3 boundaries.' },
            { title: 'Focus 2: Trench Warfare in Baltimore', tag: 'Sunday 1:00 PM ET', desc: 'Tyler Linderbaum matches up against premier interior defensive tackles. Baltimore’s wide-zone run scheme relies heavily on Linderbaum’s reach-blocking agility and second-level climbs.' },
            { title: 'Focus 3: Phil Parker Secondary Mastery', tag: 'Slot & Perimeter Coverage', desc: 'Cooper DeJean takes on dangerous slot receivers while Riley Moss matches perimeter targets. Hawkeye defensive backs consistently rank among NFL leaders in pass efficiency allowed.' }
        ],
        metrics: [
            { label: 'Active Pro Hawks', val: String(PLAYERS.length), valColor: 'text-iowa-gold', sub: 'Active rosters & squads', subColor: 'text-emerald-400' },
            { label: 'Week Touchdowns Logged', val: '4 TDs', valColor: 'text-white', sub: 'LaPorta (2), Kittle (1), Fant (1)', subColor: 'text-slate-400' },
            { label: 'Pass Block Win Rate', val: '94.8%', valColor: 'text-iowa-gold', sub: 'Wirfs & Linderbaum Combined', subColor: 'text-slate-400' },
            { label: 'Field Position Value', val: '+14.2', valColor: 'text-white', sub: 'EPA generated via Taylor & DeJean', subColor: 'text-emerald-400' }
        ]
    },
    'week-prev': {
        takeawaysSub: 'Prior Slate Analytics Archive',
        takeawaysBadge: 'Verified Tape',
        gameBall: {
            team: 'San Francisco 49ers',
            playerId: 'george-kittle',
            initials: 'GK',
            title: 'George Kittle • TE',
            statline: '7 Catches, 112 Yards, 1 TD • #1 Run-Blocking TE Grade in the NFL'
        },
        bullets: [
            { icon: 'zap', title: 'George Kittle (SF) & T.J. Hockenson (MIN):', text: 'Combined for 15 receptions and 194 yards across middle-of-the-field option routes and play-action seams.' },
            { icon: 'shield', title: 'Geno Stone (CIN):', text: 'Patrolled the deep middle with a crucial fourth-quarter interception and zero yards after catch surrendered.' },
            { icon: 'crosshair', title: 'Josey Jewell (CAR) & Lukas Van Ness (GB):', text: 'Combined for 14 tackles, 1 forced fumble, 1.0 sack, and 3 quarterback pressures across physical divisional matchups.' },
            { icon: 'target', title: 'James Daniels (PIT) & Tyler Linderbaum (BAL):', text: 'Logged clean pass-protection sheets with zero penalties and elite second-level run-blocking win rates.' }
        ],
        keysSub: 'Retrospective Matchup Diagnostics',
        keysBadge: 'Archive Study',
        keys: [
            { title: 'Review 1: Play-Action TE Stress Points', tag: 'TEU Film Study', desc: 'Defenses shading safeties toward outside receivers left single-high linebackers isolated against Kittle and Hockenson on intermediate dig and seam routes.' },
            { title: 'Review 2: Interior Anchor & Zone Climbs', tag: 'Offensive Line Tape', desc: 'Linderbaum and Daniels consistently sealed 3-technique alignments, generating 5.4 yards per carry on inside- and wide-zone calls.' },
            { title: 'Review 3: Hidden Yardage Advantage', tag: 'Special Teams Ledger', desc: 'Tory Taylor’s hang time (4.85s avg) and Casey Kreiter’s spotless operation held opposing return units to under 4.0 yards per return.' }
        ],
        metrics: [
            { label: 'Active Pro Hawks', val: String(PLAYERS.length), valColor: 'text-iowa-gold', sub: 'Active rosters & squads', subColor: 'text-emerald-400' },
            { label: 'TEU Receiving Yards', val: '237 yds', valColor: 'text-white', sub: 'Kittle (112), Hock (82), All (43)', subColor: 'text-slate-400' },
            { label: 'Defensive Takeaways', val: '2 TOs', valColor: 'text-iowa-gold', sub: 'Stone INT, Jewell Forced Fumble', subColor: 'text-emerald-400' },
            { label: 'O-Line Sacks Allowed', val: '0 SCK', valColor: 'text-white', sub: 'Wirfs, Linderbaum & Daniels', subColor: 'text-emerald-400' }
        ]
    }
};

// Hawk Wire Feed Items
const WIRE_ITEMS = [
    {
        id: 'wire-1',
        playerId: 'tristan-wirfs',
        tag: 'Trench Honors',
        tagClass: 'bg-amber-400/20 text-iowa-gold',
        time: 'Today',
        headline: 'Tristan Wirfs Anchors Buccaneers Pass Protection',
        summary: 'Wirfs surrendered 0 sacks and 0 QB hits on 41 pass-blocking reps, maintaining the #1 ranking among NFL left tackles in pass-block win rate.'
    },
    {
        id: 'wire-2',
        playerId: 'cooper-dejean',
        tag: 'Secondary Promotion',
        tagClass: 'bg-emerald-400/20 text-emerald-400',
        time: 'Yesterday',
        headline: 'Cooper DeJean Solidified as Full-Time Nickel Starter',
        summary: 'Philadelphia coaching staff confirms DeJean is handling 100% of defensive nickel snaps alongside primary punt return duties.'
    },
    {
        id: 'wire-3',
        playerId: 'tory-taylor',
        tag: 'Special Teams Milestone',
        tagClass: 'bg-blue-400/20 text-blue-400',
        time: '2 Days Ago',
        headline: 'Tory Taylor Reaches 30 Punts Inside Opponent 20',
        summary: 'Taylor paces punters in touchback suppression, pinning 48.2% of his punts inside the 20-yard line with zero touchbacks on the month.'
    },
    {
        id: 'wire-4',
        playerId: 'tj-hockenson',
        tag: 'TE U Update',
        tagClass: 'bg-rose-400/20 text-rose-400',
        time: '3 Days Ago',
        headline: 'T.J. Hockenson Commands High-Volume Red-Zone Package',
        summary: 'Minnesota continues to lean heavily on Hockenson on third-and-medium option routes and tight red-zone bunches.'
    },
    {
        id: 'wire-5',
        playerId: 'sam-laporta',
        tag: 'All-Pro Spotlight',
        tagClass: 'bg-amber-400/20 text-iowa-gold',
        time: '4 Days Ago',
        headline: 'Sam LaPorta Paces NFL Tight Ends in Red-Zone Efficiency',
        summary: 'Detroit’s play-action passing game continues to feature LaPorta on seam-read concepts and goal-line bootlegs.'
    }
];

// Top Scrolling Scouting Ticker Items
const tickerItems = [
    "Tristan Wirfs records zero sacks allowed against top-ranked pass rush.",
    "Sam LaPorta scores 2 touchdowns in Detroit Lions division victory.",
    "Tory Taylor pins 3 punts inside 5-yard line for Chicago Bears.",
    "George Kittle surpasses 6,200 career receiving yards as 49ers roll.",
    "Tyler Linderbaum selected as AFC Offensive Lineman of the Week.",
    "Cooper DeJean logs 8 solo tackles and flips field with 24-yard punt return."
];
