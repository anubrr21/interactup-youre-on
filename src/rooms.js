import { SEATS, GROUPS, LINEUP, POSTERS, LADDER, WA_GROUP, WA_TEAM } from './data.js'
const wa = t => `https://wa.me/${WA_TEAM}?text=${encodeURIComponent(t)}`, form = id => 'https://forms.gle/' + id
const ext = 'target="_blank" rel="noopener"', inr = n => '₹' + n.toLocaleString('en-IN')
const li = a => a.map(t => `<li>${t}</li>`).join(''), esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const TEAM = [
  ['Megha', 'President', 'Energetic, people-oriented, cultivated mind', 'megha'], ['Nayna', 'General Secretary', 'Stoic, level-headed, resolute leader', 'nayna'], ['Kritika', 'Founder’s Office', 'Smart and responsible', 'kritika', 1],
  ['Farahan', 'Core member', 'Curious initiator, vocal visionary', 'farahan'], ['Nishita', 'Core member', 'Driven dreamer, articulate organiser', 'nishita', 1], ['Indhuja', 'Core member', 'Dynamic explorer, tech catalyst', 'indhuja'],
  ['Deven', 'Core member', 'Resourceful strategist, inspiring collaborator', 'deven'], ['Sai', 'Core member', 'Meticulous planner, operational anchor', 'sai'], ['Ananya', 'Core member', 'Eloquent communicator, community builder', 'ananya'],
  ['Somyaditya', 'Core member', 'Proactive networker, growth catalyst', 'somyaditya'], ['Vedika', 'Core member', 'Empathetic mentor, creative thinker', 'vedika'], ['Nikhil', 'Core member', 'Energetic, people-oriented, cultivated mind', 'nikhil'],
  ['Shreenithi Shanmuganathan', 'Core member', 'New energy', 'shreenithi', 1], ['Ankur', 'Core member', 'Dedicated student leader, empowering peers'], ['Tauheed', 'Core member', 'Active contributor, youth engagement catalyst'], ['Dhruv', 'Core member', 'Strategic thinker, initiative driver'],
]
const PERKS = [
  ['Offer letter', 'On joining', 'An official appointment letter certifying your role and tenure.'], ['Certificate of tenure', 'On completion', 'Awarded when you finish, with a code anyone can verify.'],
  ['Letter of recommendation', 'Founder’s office', 'Written on the strength of your performance and signed by the founders and board.'], ['Alumni guild', 'For life', 'The alumni directory, senior mentors and private mixers.'],
  ['Board share', 'Up to 20 years', 'InteractUp describes a yearly distribution from its board fund after your tenure, based on appreciation points, tenure and standing. Ask the team for the terms.'],
  ['Community fund', 'Every year', 'A fund built through the year and shared among members in the ratio they contributed.'], ['More to come', 'By milestone', 'Founder grants, speaker fellowships and roundtables open up as milestones are reached.'],
]
const TRACKS = [
  ['Mystery audit', 'Past project', 'Customer experience visits, service-quality checks and compliance reports, carried out across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata and smaller cities.'],
  ['Fixed asset audit', 'Past project', 'Finding, tagging and reconciling physical assets across offices, clinics and shops.'], ['Stock audit', 'Past project', 'Counting inventory, matching SKUs and checking expiry and damage in regional warehouses.'],
  ['Market and youth research', 'Pan-India track', 'Field surveys, shelf checks, competitor benchmarking and honest Gen-Z insight.'], ['Campus activation', 'Pan-India track', 'Awareness drives, ambassador sprints, sampling and workshops across 45+ campuses.'],
  ['Corporate competitions', 'Pan-India track', 'Case challenges, pitch battles and talent hunts, from problem design to jury.'],
]
const GAMES = [
  ['The Sealed Brief', 'Strategy', 'Decode an incomplete brief while the rules keep shifting, then defend your plan.', 'All disciplines'], ['Blind Commander', 'Leadership', 'Give orders to a team that cannot see what you see.', 'Management and engineering'],
  ['Survival Simulation', 'Strategy', 'Too few supplies, and every choice costs you something.', 'All disciplines'], ['Build Under Pressure', 'Technical', 'Invent it and prototype it before the clock runs out.', 'Engineering and design'],
  ['The Great Negotiation', 'Leadership', 'Alliances, rivals and InteractUp Credits, all on one table.', 'Management, law and policy'], ['The Final Code', 'Strategy', 'A high-stakes puzzle of patterns and sharp eyes.', 'All disciplines'],
  ['The Market Pulse', 'Technical', 'Price, forecast and protect your margin in a live market.', 'Commerce and management'], ['Digital and Tech Sprint', 'Technical', 'Design a digital or AI-assisted fix for a real city problem.', 'Computer science and STEM'],
  ['Crisis Room', 'Leadership', 'The press is calling. Stay calm and decide.', 'Management and media'], ['Boardroom Ethics', 'Leadership', 'Profit pulls one way and trust pulls the other.', 'Law, policy and MBA'],
]
const PLACES = [
  ['India Gate', 'National landmark', 'An evening of history and reflection on Kartavya Path.', 'india-gate'], ['Qutub Minar', 'UNESCO World Heritage', 'A 12th-century sandstone tower and its ruins.', 'qutub-minar'], ['Humayun’s Tomb', 'UNESCO World Heritage', 'The great Mughal garden tomb.', 'humayun-s-tomb'],
  ['Lotus Temple', 'Architectural icon', 'White marble petals among reflecting pools.', 'lotus-temple'], ['Red Fort', 'UNESCO World Heritage', 'The Mughal citadel, if the timing allows.', 'red-fort-lal-qila'],
]
const MORE = ['Connaught Place', 'Janpath Market', 'Pradhanmantri Sangrahalaya', 'National Museum', 'Dilli Haat', 'Lodhi Garden', 'Purana Qila and Rajghat']
const D1 = ['Early arrival and check-in', 'Orientation, icebreakers and team challenges', 'Expert-led personality workshop', 'The Real Delhi Market Challenge begins', 'Live singer and a jamming session'], D2 = ['Market challenge and team competitions', 'Mind games and technical sprints', 'Guided sightseeing across the city', 'Open-stage talent showcase', 'Grand finale, awards and InteractUp Credits']
const EXTRA = ['Industry, start-up or NCR company visits', 'Hackathons, policy debates or case competitions', 'Pradhanmantri Sangrahalaya, National Museum and Dilli Haat', 'A deeper Delhi circuit for your department']
const REELS = [['jam_reel_1', 'JAM 2.0, clash one', 'Sixty seconds each on “Honesty is overrated in a world built on comfort”.'], ['jam_reel_2', 'JAM 2.0, clash two', '“If life had a customer care helpline”, one minute at a time.'], ['mock_press_samay', 'Mock press: as Samay Raina', 'A member plays the comedian and faces the press.'], ['mock_press_rahul', 'Mock press: as Rahul Gandhi', 'A member plays the politician under cross-examination.']]
const WALL = [...POSTERS.map(([f, t]) => [f, t, /speaking|orator|turncoat/.test(f) ? 'battle' : /meetup|scaleup/.test(f) ? 'workshop' : 'talk']), ['speaking_battle', 'Battle of Nations, a mock UN debate', 'battle'], ['hustle_market', 'Hustle and Market in Connaught Place', 'workshop'], ['cv_review', 'Free CV reviews and mock interviews', 'workshop']]
const BENEFITS = [
  ['Campus competitions', 'Structured contests that build speaking, leadership and readiness in every discipline.'], ['Research and development', 'Test new skill workflows with InteractUp and roll out the ones that work.'], ['Live projects on campus', 'Industry projects shaped around what your campus needs.'],
  ['Internships', 'Pathways that fit your calendar and your students’ specialisations.'], ['International delegations', 'Selected students join monthly meets and global delegations.'], ['Immersion programmes', 'Hosted cohorts, including the New Delhi edition.'], ['And whatever comes next', 'New summits and initiatives are shared with partner colleges first.'],
]
const TICKETS = [
  ['InteractUp WhatsApp', 'The main door. Say hello and join the weekend debates.', WA_GROUP, 'Everyone'], ['Connect Circle', 'A wellness circle of 10 to 12 people.', form('EJ5njy2RpcLyCZdo7'), 'Free'], ['Fluency coaching', 'Mrs. Shweta Shukla’s weekly batch of four, certified.', form('SZy3e6jAoV2F4b1NA'), 'Free'],
  ['LinkedIn branding', 'Lifetime access to a group that grows together.', 'https://lnkd.in/dD9iUi76', 'Paid'], ['Mind Nutrients', 'The weekly hard-skills network.', form('HPDf9FKAobU9k91t7'), 'Invite only'], ['Blueprint Syndicate', 'Co-create ideas and co-lead start-up projects.', form('HYiU5XBBmQqhFTzx6'), 'Apply'],
  ['Weirdo Theatre', 'Write, read scripts and act at live meetups.', form('PW6s6u4vn4RMKpxs8'), 'Volunteer'], ['Professionals, city meetups', 'Meet working people near you, in any field.', form('VrsZXdP883nYTSEh6'), 'Professionals'], ['Professionals, referrals', 'Cross-industry chapters and job referrals.', form('LbWEk6DzjZNLBHP2A'), 'Professionals'],
]

export const ROOMS = {
  delhi: { name: 'Delhi trip', full: 'New Delhi immersion', color: '#ffc21a', ink: 1, words: 'delhi immersion trip travel tour india gate university program price itinerary mind games market challenge' },
  screen: { name: 'Screening room', full: 'Reels and posters', color: '#16080c', words: 'video reel gallery watch poster talk event photos movie jam press screening' },
  arena: { name: 'Arena', full: 'Streaks and certificates', color: '#f0421c', ink: 1, words: 'streak certificate verify arena leaderboard medal gold bronze silver block linkedin post win badge' },
  green: { name: 'Green room', full: 'The core committee', color: '#ffd3dc', ink: 1, words: 'team committee president people who runs member volunteer benefits green room core founder' },
  workshop: { name: 'Workshop', full: 'Projects and start-ups', color: '#12545c', words: 'project audit startup launchpad cofounder mvp pitch mind nutrients work research build workshop business' },
  lounge: { name: 'Partners’ lounge', full: 'For colleges and companies', color: '#5b2a86', words: 'college partner company brand chapter campus collaborate sponsor university lounge host' },
  honours: { name: 'Hall of honour', full: 'Impact so far', color: '#ffc21a', ink: 1, words: 'impact achievements numbers about stories testimonials proof history brand honour' },
  notice: { name: 'Noticeboard', full: 'News and sign-ups', color: '#fff3df', ink: 1, words: 'news announcement event notice competition workshop latest updates newsletter whats on' },
  box: { name: 'Box office', full: 'Every way to join', color: '#f0421c', ink: 1, words: 'join apply form register ticket whatsapp sign up contact box office login portal' },
}

const VIEWS = {
  delhi: () => `
    <div class="r-hero"><h1 tabindex="-1">Bring your class to Delhi</h1><p class="lead">Two to seven days of live market challenges, mind games and the city itself. Built with InteractUp for universities, for 20 students or more.</p></div>
    <div class="arches">${PLACES.map(([n, t, d, f], i) => `<figure style="--i:${i}"><img src="./delhi/${f}.webp" alt="${n}" loading="lazy"><figcaption><strong>${n}</strong>${d}<small>${t}</small></figcaption></figure>`).join('')}</div>
    <p class="also">Also on the map: ${MORE.join(', ')}.</p>
    <div class="planner"><div><h2>Plan the trip</h2>
      <label class="field">Students <output id="d-os"></output><input id="d-s" type="range" min="20" max="200" step="5" value="40"></label>
      <label class="field">Days <output id="d-od"></output><input id="d-d" type="range" min="2" max="7" value="3"></label>
      <p class="price">From <strong id="d-p"></strong></p><p class="fine"><span id="d-e"></span> for each student. Includes stay, meals, workshops, facilitators, sightseeing and materials. The final quote depends on accommodation, custom workshops and visits.</p>
      <label class="field">University or college<input id="d-n" maxlength="80" autocomplete="organization"></label><label class="field">Preferred month<input id="d-m" maxlength="30" placeholder="For example, March"></label>
      <a class="btn ink" id="d-go" ${ext}>Request a proposal on WhatsApp</a></div>
      <ol id="days"></ol></div>
    <div class="deck"><div><h2>Ten mind games</h2><p class="lead">Draw a card to see what your team would face.</p><button class="btn ink" id="draw">Draw a card</button></div><button id="card" aria-live="polite"></button></div>
    <div class="cols3"><div><h3>The market challenge</h3><p>Each team gets a little seed money and has to grow it in a real Delhi market. Spot the opening, set a price, negotiate, sell.</p></div><div><h3>The four-step method</h3><p>Do it under pressure. Debrief with external trainers. Be observed for leadership and composure. Then faculty get a summary of how the cohort did.</p></div><div><h3>On stage</h3><p>AdMack, a surprise ad campaign. Business Pitch, against the clock. The Spotlight Arena for impromptu speaking, and the Creative Showdown.</p></div><div><h3>InteractUp Credits</h3><p>A made-up currency earned in every round, for initiative, ownership, tact and decisions under pressure. It decides the final honours.</p></div><div><h3>What students take home</h3><p>Confidence, teamwork, sharper analysis, adaptability, entrepreneurial thinking, self-awareness, a wider network and access to future summits.</p></div><div><h3>After Delhi</h3><p>The International Youth Summit, December edition, and a Winners’ Arena against champions from other InteractUp events, subject to eligibility and selection.</p></div></div>`,
  screen: () => `
    <div class="cinema"><div class="frame"><video id="reel" controls playsinline preload="none"></video></div><div><h1 tabindex="-1">Now showing</h1><p class="lead" id="reel-d"></p><div class="reels">${REELS.map(([f, t], i) => `<button data-r="${i}"><img src="./reels/${f}.webp" alt=""><span>${t}</span></button>`).join('')}</div></div></div>
    <h2>On the walls</h2><div class="filters" role="group" aria-label="Show">${[['all', 'Everything'], ['talk', 'Leader talks'], ['battle', 'Debates and battles'], ['workshop', 'Workshops and meetups']].map(([k, t], i) => `<button data-f="${k}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
    <div class="masonry">${WALL.map(([f, t, k]) => `<button data-k="${k}" data-src="./posters/${f}.webp"><img src="./posters/${f}.webp" alt="${t}" loading="lazy"><span>${t}</span></button>`).join('')}</div>`,
  arena: () => `
    <div class="r-hero"><h1 tabindex="-1">Win. Lose. Keep your place.</h1><p class="lead">Win InteractUp events to climb six medals. A loss pauses you. It never sends you back.</p></div>
    <ol class="medals">${LADDER.map((l, i) => `<li style="--m:${['#c9763b', '#e08a4f', '#c3c9d0', '#eef1f4', '#f2b01e', '#ffd34d'][i]}"><b>${i + 1}</b>${l}</li>`).join('')}</ol>
    <div class="cols2"><div><h2>Claim your ground</h2><p class="lead">Win a central event and you own one block on a shared map with room for 10,000. Challenge another player one to one, in debate, JAM, extempore, turncoat or public speaking, and a win takes their block. Rank counts blocks first, then opponents beaten, then events won.</p><div id="land" role="img" aria-label="Illustration of the growing map of blocks"></div><p class="fine">Illustration. The live map and leaderboard are on the current site.</p><a class="btn ink" href="https://interactup.in/streak" ${ext}>Open the live arena</a></div>
    <div><h2>Check a certificate</h2><p>Every certificate has an ID, such as IU-CERT-2026-0001. Employers and colleges can look it up in InteractUp’s own records.</p><form id="cert"><label class="field">Certificate ID<input id="cert-i" maxlength="24" autocapitalize="characters" spellcheck="false" placeholder="IU-CERT-2026-0001"></label><button class="btn ink">Copy ID and open the checker</button><p id="cert-m" role="status"></p></form>
    <h2 class="gap">Tell LinkedIn</h2><form id="post"><label class="field">What did you do?<select id="post-k"><option>finished a weekly fluency debate session</option><option>earned a verified streak certificate</option><option>solved a corporate case challenge</option><option>shared a milestone in Connect Circle</option><option>pitched a start-up idea I helped create</option></select></label><label class="field">In your words<input id="post-t" maxlength="160" placeholder="What surprised you?"></label></form><p class="bubble" id="post-o"></p><button class="btn ink" id="post-c">Copy the post</button></div></div>`,
  green: () => `
    <div class="r-hero"><h1 tabindex="-1">Meet the cast</h1><p class="lead">The national core committee, 2026 to 2027. Students and alumni who make it all happen. InteractUp was founded by Aditya Govil.</p></div>
    <div class="cast" tabindex="0" role="group" aria-label="Committee members, scrolls sideways">${TEAM.map(([n, r, t, f, sq]) => `<figure class="${sq ? 'sq' : ''}">${f ? `<img src="./team/${f}.webp" alt="${n}" loading="lazy">` : `<span class="stand" aria-hidden="true">${n[0]}</span>`}<figcaption><strong>${n}</strong>${r}<small>${t}</small></figcaption></figure>`).join('')}</div>
    <div class="cols2 r-pad"><div><h2>What the committee gets</h2><p class="lead">Members volunteer their time. This is what InteractUp offers in return.</p><a class="btn ink" href="${wa('I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.')}" ${ext}>Volunteer for the committee</a></div><dl class="perks">${PERKS.map(([a, b, c]) => `<div><dt>${a}<small>${b}</small></dt><dd>${c}</dd></div>`).join('')}</dl></div>
    <details class="policy"><summary>How the committee stays fair</summary><p>Members share a daily update with their team lead and give notice before taking leave. Missed duties cost demerit points, which weigh more as they add up, and 32 or more leads to a formal review. Anyone can appeal directly to the President, Secretary or admin, and points given in error are removed.</p></details>`,
  workshop: () => `
    <div class="r-hero"><h1 tabindex="-1">Do the real thing</h1><p class="lead">Student teams from every discipline take on real problems for companies, across India.</p></div>
    <div class="tracks"><div class="pic"><img src="./photos/live-projects.webp" alt="Students checking stock in a warehouse"></div><div id="tracks">${TRACKS.map(([n, s, d], i) => `<details name="track" ${i ? '' : 'open'}><summary>${n}<small>${s}</small></summary><p>${d}</p></details>`).join('')}</div></div>
    <div class="duo"><article><img src="./photos/startup-group.webp" alt="A busy start-up expo hall" loading="lazy"><h2>Start-up launchpad</h2><p>A weekly check-in where founders get early feedback, clear roadblocks and build a first version. No card-swapping.</p><ul>${li(['<b>Test your MVP</b> on the community', '<b>Find a co-founder</b> in engineering, medicine, law, design or business', '<b>Pitch</b> at a weekend showcase'])}</ul><a class="btn sun" href="${form('HYiU5XBBmQqhFTzx6')}" ${ext}>Submit your pitch</a></article>
    <article><img src="./photos/mind-nutrients.webp" alt="A member teaching a group in a classroom" loading="lazy"><h2>Mind Nutrients</h2><p>Six or seven people each pick a hard topic, such as AI workflows, policy, health systems or valuation. They study alone, then teach it in ten minutes.</p><ul>${li(['Think clearly under a timer', 'Learn faster by teaching', 'Build a network without rivalry'])}</ul><a class="btn sun" href="${form('HPDf9FKAobU9k91t7')}" ${ext}>Apply for an invite</a></article></div>`,
  lounge: () => `
    <div class="r-hero"><h1 tabindex="-1">Open a chapter on your campus</h1><p class="lead">Partner with the national committee and bring competitions, projects, internships and delegations straight to your students, whatever they study.</p><div class="row"><a class="btn sun" href="#hire">Write to the team</a><a class="btn ghost" href="#/delhi">See the Delhi programme</a></div></div>
    <img class="wide" src="./photos/core-community.webp" alt="A student speaking to a panel at a podium" loading="lazy">
    <ol class="benefits">${BENEFITS.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
    <div class="cols3"><div><h3>For companies</h3><p>Mystery, stock and fixed-asset audits, and field research by trained student teams across India.</p></div><div><h3>For brands</h3><p>Flagship competitions run end to end, and campus activations students actually enjoy.</p></div><div><h3>For universities</h3><p>Immersions, speaking and case cohorts, and an official InteractUp chapter.</p></div></div>`,
  honours: () => `
    <div class="r-hero"><h1 tabindex="-1">What 6,000 people can do</h1><p class="lead">Figures and stories as published by InteractUp.</p></div>
    <dl class="bignums">${[['6,000+', 'community members'], ['45+', 'campus chapters'], ['120+', 'speaking and debate showcases'], ['15,000+', 'verified connections'], ['98%', 'reported more confidence within their first three cohorts']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <div class="cols3">${[['Inter-college impromptu championship', 'More than 1,200 delegates from 35 campuses went head to head in unscripted rounds.'], ['Equal expression fellowship', 'Free speech coaching and English fluency for over 850 students from small-town colleges.'], ['Corporate leaders’ conclave', 'Case masterclasses and boardroom practice with industry directors and McKinsey and BCG alumni.']].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>
    <div class="quotes">${[['In my first semester at university, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence.', 'Arjun S., postgraduate fellow, class of 2026'], ['Most college clubs are about ego and hierarchy. InteractUp is the complete opposite.', 'Rhea K., undergraduate leader, Delhi chapter'], ['The Connect Circles saved my mental health during placement season.', 'Tanvi M., core committee member']].map(([q, n]) => `<figure><blockquote>${q}</blockquote><figcaption>${n}</figcaption></figure>`).join('')}</div>
    <h2>What we stand by</h2><div class="cols4">${[['Speak without a script', 'Two-minute topics and kind, structured feedback, until the fear goes.'], ['No ego', 'Students and professionals meet as equals.'], ['A career edge', 'Practice for case studies, group discussions and tough interviews.'], ['Look after each other', 'Weekly Connect Circles for burnout and lonely stretches.']].map(([a, b]) => `<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`,
  notice: () => `
    <div class="r-hero"><h1 tabindex="-1">Noticeboard</h1><p class="lead">Everything open right now, and the latest from the community.</p></div>
    <div class="board">${[...LINEUP.map(e => [e.k, e.n, e.d, e.u, 'Enter on Unstop']),
      ['Speaking', 'Impromptu debates', 'Get a surprise topic, speak for two minutes and earn a certified winner badge. Friendly to first-timers.', WA_GROUP, 'Join on WhatsApp'], ['Workshop', 'Connect Circle mixer', 'Stories, bonding games and people who care how you are doing.', form('EJ5njy2RpcLyCZdo7'), 'Save a place'], ['Challenge', 'Soft skills case challenge', 'Solve a business or social problem in a team of three.', WA_GROUP, 'Join on WhatsApp'],
      ['May 2026', 'Fluency batches', 'Mrs. Shukla’s Monday and Wednesday slots, four people to a batch. Check for current places.', form('SZy3e6jAoV2F4b1NA'), 'Ask for a slot'], ['May 2026', 'Bangalore meetup', 'The city chapter’s offline mixer for students and professionals.', WA_GROUP, 'Ask for an invite'], ['May 2026', '5,000 members', 'A milestone, with 400+ case outlines solved and 300+ students past their stage fear. It’s 6,000+ now.', '#/honours', 'See the impact']].map(([k, n, d, u, c], i) => `<article style="--r:${[-1.6, 1, -.6, 1.8, -1.2, .7][i % 6]}deg"><small>${k}</small><h2>${n}</h2><p>${d}</p><a href="${u}" ${u[0] === '#' ? '' : ext}>${c}</a></article>`).join('')}</div>`,
  box: () => `
    <div class="r-hero"><h1 tabindex="-1">Box office</h1><p class="lead">Every way into InteractUp, in one place. Pick your ticket.</p></div>
    <div class="tickets">${TICKETS.map(([n, d, u, t]) => `<a href="${u}" ${ext}><span><strong>${n}</strong>${d}</span><b>${t}</b></a>`).join('')}</div>
    <div class="cols3"><div><h3>Students</h3><p>Leadership, CV and interview prep, live projects, internships, freelancing, volunteering, and the latest on AI.</p></div><div><h3>Working professionals</h3><p>Meetups online and offline, circles by field, a saving and investment community, and freelance work.</p></div><div><h3>Founders</h3><p>Funding, summits, pitching competitions and a place to test ideas in India and abroad.</p></div></div>
    <p class="row"><a class="btn ink" href="https://interactup.in/" ${ext}>Team and player login</a><a class="btn line" href="${wa('Hello InteractUp team, I have a question.')}" ${ext}>Message the team</a></p>`,
}

const WIRE = {
  delhi($) {
    const draw = () => {
      const s = +$('#d-s').value, d = +$('#d-d').value, days = [['Day 1', 'Arrive and jump in', D1], ['Day 2', 'Markets, minds and a finale', D2]]
      for (let i = 3; i < d; i++) days.push([`Day ${i}`, 'Go deeper', [EXTRA[(i - 3) % 4], EXTRA[(i - 2) % 4]]])
      if (d > 2) { days[1] = ['Day 2', 'Markets and minds', D2.slice(0, 4)]; days.push([`Day ${d}`, 'Finale and home', ['Grand finale and awards', 'Faculty feedback and debrief', 'Departure']]) } else days.push(['Next morning', 'Check out by 11', ['Faculty debrief and departure']])
      $('#d-os').textContent = s; $('#d-od').textContent = d; $('#d-p').textContent = inr(3000 * s * d); $('#d-e').textContent = inr(3000 * d)
      $('#days').innerHTML = days.map(([a, b, c]) => `<li><strong>${a}</strong><div><h3>${b}</h3><ul>${li(c)}</ul></div></li>`).join('')
      $('#d-go').href = wa(`Hello InteractUp team,\n\n${$('#d-n').value.trim() || 'Our university'} would like a proposal for the New Delhi immersion.\n\nStudents: ${s}\nDays: ${d}\nPreferred month: ${$('#d-m').value.trim() || 'flexible'}\nStarting estimate: ${inr(3000 * s * d)}`)
    }
    for (const i of ['#d-s', '#d-d', '#d-n', '#d-m']) $(i).oninput = draw; draw()
    let g = 0; const card = $('#card'), show = () => { const [n, k, d, f] = GAMES[g]; card.innerHTML = `<small>${k}</small><strong>${n}</strong><span>${d}</span><em>${f}</em>`; card.classList.remove('deal'); void card.offsetWidth; card.classList.add('deal') }
    card.onclick = $('#draw').onclick = () => { g = (g + 1 + Math.floor(Math.random() * 8)) % 10; show() }; show()
  },
  screen($, $$) {
    const v = $('#reel'), set = (i, play) => { const [f, , d] = REELS[i]; v.poster = `./reels/${f}.webp`; v.src = `./reels/${f}.mp4`; $('#reel-d').textContent = d; $$('.reels button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); if (play) v.play().catch(() => {}) }
    $$('.reels button').forEach((b, i) => (b.onclick = () => set(i, true))); set(0)
    $$('.filters button').forEach(b => (b.onclick = () => { $$('.filters button').forEach(o => o.setAttribute('aria-pressed', o === b)); $$('.masonry button').forEach(p => (p.hidden = b.dataset.f !== 'all' && p.dataset.k !== b.dataset.f)) }))
    $$('.masonry button').forEach(b => (b.onclick = () => { const z = document.querySelector('#zoom'), im = z.querySelector('img'); im.src = b.dataset.src; im.alt = b.querySelector('img').alt; z.showModal() }))
  },
  arena($) {
    $('#land').innerHTML = Array.from({ length: 70 }, (_, i) => { const x = i % 14 - 6.5, y = (i / 14 | 0) - 2, on = x * x / 34 + y * y / 5 < 1 - ((i * 37) % 10) / 22; return `<i style="${on ? `--h:${6 + (i * 29) % 26}px;--c:${['#16120e', '#ffc21a', '#fff', '#5b2a86', '#12545c'][(i * 7) % 5]}` : 'visibility:hidden'}"></i>` }).join('')
    $('#cert').onsubmit = async e => { e.preventDefault(); const id = $('#cert-i').value.trim().toUpperCase(), ok = /^IU-CERT-\d{4}-\d{3,}$/.test(id); if (!ok) { $('#cert-m').textContent = 'That doesn’t look like a certificate ID. It should read like IU-CERT-2026-0001.'; return } window.open('https://interactup.in/streak', '_blank', 'noopener'); try { await navigator.clipboard.writeText(id); $('#cert-m').textContent = 'Copied. Paste it into the checker on InteractUp’s site.' } catch { $('#cert-m').textContent = 'The checker is open. Type your ID there.' } }
    const draw = () => { const t = $('#post-t').value.trim(); $('#post-o').textContent = `This week I ${$('#post-k').value} with InteractUp.${t ? '\n\n' + t : ''}\n\nI didn’t have to be great to start. I just had to start.\n\n#InteractUp #PublicSpeaking` }
    $('#post-k').onchange = $('#post-t').oninput = draw; draw(); $('#post').onsubmit = e => e.preventDefault()
    $('#post-c').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#post-o').textContent); b.textContent = 'Copied' } catch { b.textContent = 'Select the text to copy' } setTimeout(() => (b.textContent = 'Copy the post'), 2000) }
  },
}

export function initRooms({ reduced }) {
  const home = document.querySelector('main'), room = document.querySelector('#room'), curtain = document.querySelector('#curtain'), plan = document.querySelector('#plan')
  let at = '', busy = 0
  const wait = ms => new Promise(r => setTimeout(r, ms))
  const paint = key => {
    at = key; room.querySelector('video')?.pause(); home.hidden = !!key; room.hidden = !key; document.documentElement.classList.toggle('inroom', !!key)
    document.title = key ? `${ROOMS[key].full} | InteractUp` : 'InteractUp: you’re on'
    if (!key) { room.innerHTML = ''; return }
    const keys = Object.keys(ROOMS), next = keys[(keys.indexOf(key) + 1) % keys.length], R = ROOMS[key]
    room.className = 'room r-' + key + (R.ink ? ' inky' : ''); room.style.setProperty('--room', R.color)
    room.innerHTML = VIEWS[key]() + `<a class="nextdoor" href="#/${next}"><small>Next door</small>${ROOMS[next].name}</a>`
    WIRE[key]?.(s => room.querySelector(s), s => room.querySelectorAll(s))
  }
  async function route(first) {
    const h = location.hash, key = h.startsWith('#/') && ROOMS[h.slice(2)] ? h.slice(2) : '', id = !key && h.length > 1 && !h.startsWith('#/') ? h.slice(1) : ''
    if (plan.open) plan.close()
    const me = ++busy
    if (key !== at) {
      if (!first && !reduced) { curtain.className = 'shut'; await wait(520); if (me !== busy) return }
      paint(key); scrollTo({ top: 0, behavior: 'instant' })
      if (key && !first) room.querySelector('h1').focus({ preventScroll: true })
      if (!first && !reduced) { await wait(90); curtain.className = 'part'; setTimeout(() => { if (me === busy) curtain.className = '' }, 700) }
    }
    if (id && id !== 'mic') document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    document.querySelectorAll('#plan [data-room]').forEach(a => a.toggleAttribute('aria-current', a.dataset.room === at))
  }
  addEventListener('hashchange', () => route()); addEventListener('go-home', () => { if (at) { history.pushState(null, '', '#top'); paint('') } })

  plan.querySelector('.floor').innerHTML = `<a data-room="" href="#top" style="grid-area:stage;--c:#2b0d22;color:#fff"><strong>Main stage</strong><span>Take the mic</span></a>` + Object.entries(ROOMS).map(([k, r]) => `<a data-room="${k}" href="#/${k}" style="grid-area:${k};--c:${r.color};color:${r.ink ? 'var(--ink)' : '#fff'}"><strong>${r.name}</strong><span>${r.full}</span></a>`).join('')
  document.querySelectorAll('[data-plan]').forEach(b => (b.onclick = () => { plan.showModal(); route.at = at }))
  plan.addEventListener('click', e => { const a = e.target.closest('a[data-room]'); if (e.target === plan || e.target.closest('.x')) plan.close(); else if (a && a.dataset.room === at) { plan.close(); if (!at) scrollTo({ top: 0 }) } })
  const ask = plan.querySelector('#ask'), says = plan.querySelector('#usher')
  const EXTRA_WORDS = [['mic', 'speak stage practise practice booth talk speech'], ['seat', 'circle match seat find community initiative recommend'], ['hire', 'message brief quote'], ['faq-s', 'faq question help free']]
  const find = q => {
    const w = q.toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length > 2 && !['the', 'and', 'take', 'show', 'want', 'where', 'can', 'how', 'for', 'interactup'].includes(t)); let best = null, top = 0
    for (const [k, s] of [...Object.entries(ROOMS).map(([k, r]) => ['/' + k, (r.name + ' ' + r.full + ' ' + r.words).toLowerCase()]), ...EXTRA_WORDS]) { const words = s.split(/[^a-z0-9]+/), n = w.reduce((a, t) => a + (words.includes(t) ? 2 : words.some(o => o.length > 3 && (o.startsWith(t) || t.startsWith(o))) ? 1 : 0), 0); if (n > top) { top = n; best = k } }
    return best
  }
  const go = q => { const k = find(q); if (!k) { says.textContent = `I don’t have a room for “${q}”. Try “Delhi”, “certificates” or “who runs this”.`; return } says.textContent = 'This way.'; if (location.hash === '#' + k) route(); else location.hash = k; if (plan.open && k[0] !== '/') plan.close() }
  plan.querySelector('form').onsubmit = e => { e.preventDefault(); if (ask.value.trim()) go(ask.value.trim()) }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, hear = plan.querySelector('#hear')
  if (!SR) hear.hidden = true
  hear.onclick = () => {
    const s = new SR(); s.lang = 'en-IN'; s.interimResults = true; hear.classList.add('on'); says.textContent = 'Listening. Say where you want to go.'
    s.onresult = e => { const r = e.results[e.results.length - 1]; ask.value = r[0].transcript; if (r.isFinal) go(ask.value) }
    s.onerror = e => (says.textContent = e.error === 'not-allowed' ? 'Your microphone is blocked. You can type instead.' : 'I didn’t catch that. Try again, or type it.'); s.onend = () => hear.classList.remove('on')
    try { s.start() } catch { hear.classList.remove('on') }
  }
  route(true)
}
