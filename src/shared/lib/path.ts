const LOGIN_PATH = '/auth';
const CYCLES_PATH = '/cycles';
const NOTES_PATH = '/notes';

const authPath = {
  toLogin: () => `${LOGIN_PATH}/login`
};

const errorRoute = {
  toNotFound: () => '/not-found'
};

const cycleRoute = {
  toCycleDashboard: () => `${CYCLES_PATH}`
};

const notesRoute = {
  toNotesDashboard: () => `${NOTES_PATH}`,
  toNoteItem: (slug: string) => `${NOTES_PATH}/${slug}`
};

const expenseRoute = {
  toCycleExpense: (cycleId: string) => `${CYCLES_PATH}/${cycleId}`
};

export const PATH = {
  toDashboard: () => '/home',
  ...cycleRoute,
  ...expenseRoute,
  ...authPath,
  ...notesRoute,
  ...errorRoute
};
