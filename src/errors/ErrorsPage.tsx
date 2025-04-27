import { useParams } from 'react-router';

export const ErrorsPage = () => {
  const { code } = useParams();
  let message = '';

  switch (code) {
    case '404':
      message = 'Page not found';
      break;

    case '403':
      message = 'Unauthorized';
      break;

    default:
      message = 'Unexpected Error occured';
  }

  return (
    <div>
      <h1>Error: {code}</h1>
      <p>{message}</p>
    </div>
  );
};
