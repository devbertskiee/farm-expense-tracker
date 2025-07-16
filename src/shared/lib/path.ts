const ERROR_PATH = '/error';
const LOGIN_PATH = '/auth';
const CYCLES_PATH = '/cycle';

const authPath = {
  toLogin: () => `${LOGIN_PATH}/login`
};

const errorRoute = {
  to404: () => `${ERROR_PATH}/404`
};

const cycleRoute = {
  toCycleDashboard: () => `${CYCLES_PATH}/list`
};

export const PATH = {
  toDashboard: () => '/home',
  ...cycleRoute,
  ...authPath,
  ...errorRoute
};
