const ERROR_PATH = '/error';
const LOGIN_PATH = '/auth';

const authPath = {
  toLogin: () => `${LOGIN_PATH}/login`
};

const errorRoute = {
  to404: () => `${ERROR_PATH}/404`
};

export const PATH = {
  toDashboard: () => '/',
  ...authPath,
  ...errorRoute
};
