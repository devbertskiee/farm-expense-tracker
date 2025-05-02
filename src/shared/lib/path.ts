const ERROR_PATH = '/error';
const LOGIN_PATH = '/auth';
const CYCLES_PATH = '/cycles';

const authPath = {
  toLogin: () => `${LOGIN_PATH}/login`
};

const errorRoute = {
  to404: () => `${ERROR_PATH}/404`
};

const cycleRoute = {
  toCycleDashboard: () => `${CYCLES_PATH}`
};

export const PATH = {
  toDashboard: () => '/',
  ...cycleRoute,
  ...authPath,
  ...errorRoute
};
