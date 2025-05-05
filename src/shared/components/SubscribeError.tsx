import { useFormContext } from '../hooks';
import { FieldInfo } from './FieldInfo';

export const SubscribeError = () => {
  const form = useFormContext();
  return (
    <form.Subscribe
      selector={({ errorMap }) => [errorMap]}
      children={([errorMap]) => {
        console.log(errorMap);
        return (
          <>
            {typeof errorMap.onSubmit === 'object' ? (
              <FieldInfo message={errorMap.onSubmit?.message} />
            ) : null}
          </>
        );
      }}
    />
  );
};
