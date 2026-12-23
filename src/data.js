export const WA_GROUP = 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0'
export const WA_TEAM = '918383848516'
const form = id => 'https://forms.gle/' + id

export const FORMATS = {
  extempore: {
    name: 'Extempore', secs: 30, line: 'A surprise topic. Thirty seconds. Go.',
    topics: ['The best advice I ever ignored', 'Why Mondays deserve an apology', 'A skill school forgot to teach me', 'The last thing that made me laugh', 'If my hostel room could talk', 'What I would do with one extra hour a day', 'The most underrated food in my city', 'Something small I am proud of'],
  },
  turncoat: {
    name: 'Turncoat', secs: 40, line: 'Argue for it. At half time, argue against it.',
    topics: ['Attendance should be optional', 'Group projects teach teamwork', 'Social media makes us better friends', 'Every student should start a business', 'Exams should be open book', 'AI should be allowed in every classroom'],
  },
  jam: {
    name: 'Just a minute', secs: 60, line: 'One full minute, with as few pauses as you can.',
    topics: ['The perfect cup of chai', 'A journey I will never forget', 'My city in one minute', 'Why failure is good company', 'The person who changed my mind', 'What confidence looks like'],
  },
}

export const GROUPS = {
  stage: { name: 'Find your voice', color: '#f0421c' },
  career: { name: 'Build a career', color: '#1f6f78' },
  build: { name: 'Make something', color: '#5b2a86' },
  people: { name: 'Find your people', color: '#d6336c' },
}

export const SEATS = [
  { id: 'A', g: 'stage', n: 'Fluency and weekend sessions', d: 'Weekly fluency batches of four with Mrs. Shweta Shukla, plus weekend impromptu debates.', t: 'Free', u: form('SZy3e6jAoV2F4b1NA'), w: ['voice'] },
  { id: 'B', g: 'stage', n: 'Mock interviews and contests', d: 'Mock interviews, national speaking competitions and peer practice, whatever you study.', t: 'Free', u: WA_GROUP, w: ['voice', 'job'] },
  { id: 'C', g: 'stage', n: 'Theatre group', d: 'Acting, storytelling and scriptwriting that build vocal projection and presence.', t: 'Volunteer', u: form('PW6s6u4vn4RMKpxs8'), w: ['voice', 'friends'] },
  { id: 'D', g: 'career', n: 'Live projects', d: 'Multi-city assignments: stock audits, mystery audits, asset audits and market research.', t: 'By project', u: WA_GROUP, w: ['job', 'build'] },
  { id: 'E', g: 'career', n: 'Mind Nutrients', d: 'Six or seven people each study one hard topic a week, then teach it to the others in ten minutes.', t: 'Invite only', u: form('HPDf9FKAobU9k91t7'), w: ['job'] },
  { id: 'F', g: 'career', n: 'LinkedIn personal branding', d: 'Profile optimisation, organic reach and CV reviews.', t: 'Paid, lifetime access', u: 'https://lnkd.in/dD9iUi76', w: ['job'] },
  { id: 'G', g: 'career', n: 'InteractUp Professionals', d: 'City meetups where working people swap openings, referrals and honest advice.', t: 'For professionals', u: form('VrsZXdP883nYTSEh6'), w: ['job', 'friends'] },
  { id: 'H', g: 'build', n: 'Blueprint Syndicate', d: 'Design a business model, prototype it and test it with real people.', t: 'By application', u: form('HYiU5XBBmQqhFTzx6'), w: ['build'] },
  { id: 'I', g: 'build', n: 'Start-up group', d: 'Funding expos, pitch arenas and founders who are a few steps ahead of you.', t: 'By application', u: form('HYiU5XBBmQqhFTzx6'), w: ['build'] },
  { id: 'J', g: 'build', n: 'InspireTalk', d: 'Founders and VPs explain how they actually did it, then take your questions.', t: 'Open to all', u: WA_GROUP, w: ['build', 'job'] },
  { id: 'K', g: 'people', n: 'Connect Circle', d: 'Circles of 10 to 12 where strangers become friends. Made for the lonely weeks.', t: 'Free', u: form('EJ5njy2RpcLyCZdo7'), w: ['friends'] },
  { id: 'L', g: 'people', n: 'InteractUp Social', d: 'Education support and civic drives with schools and local communities.', t: 'Volunteer', u: WA_GROUP, w: ['friends', 'world'] },
  { id: 'M', g: 'people', n: 'InteractUp International', d: 'Monthly online meets and youth summits with delegates from other countries.', t: 'Open to all', u: WA_GROUP, w: ['world', 'voice'] },
]
export const WANTS = [['voice', 'stop freezing when I speak'], ['job', 'get hired'], ['build', 'build something'], ['friends', 'make real friends'], ['world', 'go beyond my city']]

export const LINEUP = [
  { n: 'The Great Debate', k: 'Debate', d: 'Delimitation and the future of political representation. Assigned sides, crossfire and surprise motions.', u: 'https://unstop.com/competitions/the-great-debate-delimitation-and-the-future-of-political-representation-interactup-1839490' },
  { n: 'Be a Co-Founder', k: 'Venture', d: 'Build India’s next social experiences brand, with up to ₹1,00,000 of investment for the strongest venture, subject to evaluation.', u: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465' },
  { n: 'Valuation Vanguard', k: 'Finance', d: 'Free live mentorship in financial modelling, then a company research challenge of your own.', u: 'https://unstop.com/competitions/valuation-vanguard-2026-live-mentorship-financial-modelling-and-valuation-from-basics-to-advanced-interactu-1839496' },
  { n: 'Nexus Hackathon', k: 'Technology', d: 'Redesign this very website. A ₹50,000 prize pool, internships and a bonus for work worth deploying.', u: 'https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645' },
]

export const POSTERS = [
  ['bain_talk', 'Shailendra Singh, Vice President at Bain & Company'], ['turncoat', 'Turncoat practice ground'], ['inspire_agam', 'InspireTalk with Agam Agarwal'],
  ['paytm_talk', 'Ashish Agarwal, Vice President at Paytm'], ['orators_arena', 'The Orator’s Arena'], ['darpan_talk', 'Darpan Vashishtha, CEO of Chaudhary Group'],
  ['speaking_battle_intense', 'The Intense Speaking Battle, grand finale'], ['inspire_rajeev', 'InspireTalk with Rajeev Tiwary'], ['meetup_bangalore', 'Professionals meetup in Bangalore'],
  ['volvo_talk', 'Aravind Warrier, HR lead at Volvo India'], ['cfa_talk', 'Breaking into finance, with CA Sai Charan and Unnati Jain'], ['startup_scaleup', 'Startup to scaleup with Satya Mehta'],
]

export const LADDER = ['Bronze 2', 'Bronze 1', 'Silver 2', 'Silver 1', 'Gold 2', 'Gold 1']

export const FAQ = [
  ['Is it really free?', 'Speaking clubs, debates and community sessions cost nothing. LinkedIn personal branding is a paid programme, and campus immersions are priced per student.'],
  ['I freeze in front of people. Is this for me?', 'You are who it is for. Start alone with the mic on this page, then join a fluency batch of four before you try a weekend debate.'],
  ['Do I need to be a student?', 'No. Working professionals, founders and artists are part of the community, and InteractUp International meets online every month.'],
  ['Can I join from outside India?', 'Yes. InteractUp International runs online meets every month, open to speakers anywhere.'],
  ['How does it help with stage fear?', 'In steps. Supportive Connect Circles first, then short rounds such as JAM, debate, mock press and storytelling, with feedback on your pace each time.'],
  ['How can a university or company partner?', 'Universities can open an official chapter. Companies can run competitions, outreach, market research and audits. The form above writes the first message for you.'],
  ['What happens to my voice when I use the mic?', 'We never upload or save it. The sound level is measured in your browser and the recording is gone when you close the page. If you switch on the live transcript, your browser’s own speech service may process the audio to turn it into text.'],
]
