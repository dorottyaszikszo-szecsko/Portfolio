import { routePages as path } from '../routes';

export const mealThinkerProject = {
  id: 'mealthinker',
  category: 'Human-centred design · Team project',
  title: 'MealThinker',
  summary:
    'A university team project exploring how technology can simplify everyday meal decisions.',
  tone: 'pink',
  detail:
    'I independently created the primary user persona, Mikko, and took on an informal project management role. I facilitated team meetings, kept our work organised and managed the documentation for both mid-progress reports and the final report. The Figma interface, design system and interactive prototype were developed collaboratively by Team SHARK.',
  skills:
    'Persona development, human-centred design, project coordination, meeting facilitation, documentation and collaborative Figma prototyping.',
};

export const projects = [
  mealThinkerProject,
  {
    id: 'student-lunch',
    category: 'Service design · Team project',
    title: 'Student lunch discount service',
    summary: 'Exploring how students find affordable lunch options away from campus.',
    tone: 'green',
    detail:
      'I helped structure our project work, prepared interview questions and conducted two interviews. I contributed to identifying user needs and translating them into design ideas with the team.',
    skills:
      'Semi-structured interviews, qualitative analysis, service design and project coordination.',
  },
  {
    id: 'thesis',
    category: 'Business & analytics · Individual project',
    title: 'Visual marketing & decision-making',
    summary:
      'Independent Bachelor’s thesis research on how visual marketing influences consumer decisions.',
    tone: 'lilac',
    detail:
      'I carried out the research analysis in Excel, using pivot tables, calculations and charts to understand and communicate patterns in the data.',
    skills: 'Research, Excel, data analysis, data visualisation and consumer behaviour.',
  },
  {
    id: 'budapest-park',
    category: 'Marketing & operations · Professional experience',
    title: 'Behind the scenes at Budapest Park',
    summary: 'Event communication, content planning and team coordination.',
    tone: 'pink',
    detail:
      'I supported the season-opening press conference, corporate and partner events, venue anniversary activities, and communication across internal teams and external partners.',
    skills: 'Event coordination, stakeholder communication, content planning and teamwork.',
  },
];

export function projectPath(id: string) {
  return id === 'mealthinker'
    ? path.mealthinker
    : id === 'thesis'
      ? path.thesis
      : path.work + '#' + id;
}

export type Project = (typeof projects)[number];

export const mealThinkerSteps = [
  [
    'Find a meal',
    'Personalised suggestions take preferences, budget and dietary requirements into account. Users can choose to cook or order food.',
    'pink',
  ],
  [
    'Make it work for you',
    'Allergen information, adjustable servings and an ingredient checklist help users decide whether a recipe fits their situation.',
    'green',
  ],
  [
    'Cook with confidence',
    'Step-by-step instructions, images, timers and progress indicators support cooking; a completion rating helps close the experience.',
    'lilac',
  ],
];

export const mealThinkerScreens = [
  {
    title: 'Discover · iPhone',
    desc: 'Explains why the meal fits and lets the user skip, save or cook.',
    file: 'discover.webp',
    width: 393,
    height: 852,
    alt: 'MealThinker mobile discovery screen with a suggested meal, reasons for the recommendation and actions to skip, save or cook.',
  },
  {
    title: 'Recipe · iPhone',
    desc: 'Surfaces ingredient checks, serving size and allergen information.',
    file: 'recipe.webp',
    width: 393,
    height: 852,
    alt: 'MealThinker mobile recipe screen with meal information, serving size and ingredient checklist.',
  },
  {
    title: 'Guided cooking · iPad',
    desc: 'A larger layout supports step-by-step cooking, progress and tips.',
    file: 'guided-cooking.webp',
    width: 1180,
    height: 820,
    alt: 'MealThinker tablet guided cooking screen with sequential instructions, food imagery and cooking progress.',
  },
];
