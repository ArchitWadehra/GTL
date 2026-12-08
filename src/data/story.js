// ============================================================
//  THE STORY: three acts and a final mission.
//  This is the canonical structure; missions live in missions.js.
// ============================================================

export const ACTS = [
  {
    id: 'act1',
    label: 'ACT 1',
    title: 'THE BOYFRIEND SURVIVAL GUIDE',
    theme: 'Funny, chaotic, everyday relationship life.',
    missions: ['m001', 'm002', 'm003'],
  },
  {
    id: 'act2',
    label: 'ACT 2',
    title: 'THINGS WE DO TOGETHER',
    theme: 'Shared interests, experiences and memories.',
    missions: ['m004', 'm005', 'm006'],
  },
  {
    id: 'act3',
    label: 'ACT 3',
    title: 'THE LANGUAGE NOBODY ELSE UNDERSTANDS',
    theme: 'Inside jokes, shared memories and a private universe.',
    missions: ['m007', 'm008', 'm009'],
  },
  {
    id: 'finale',
    label: 'FINAL MISSION',
    title: 'THE REASON BEHIND IT ALL',
    theme: 'Every place in this city was a memory.',
    missions: ['m010'],
  },
];

export function actOf(missionId) {
  return ACTS.find((a) => a.missions.includes(missionId)) || null;
}

// Show the titles of missions you haven't reached yet in the STORY page?
// false keeps them a surprise ("? ? ?").
export const JOURNAL_SHOW_FUTURE = false;
