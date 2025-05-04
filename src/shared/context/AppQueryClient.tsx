import React, { FC, PropsWithChildren } from 'react';
import { matchQuery, MutationCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { toast } from 'sonner';

const mutationCache = new MutationCache({
  onSuccess: (_data, _variables, _context, mutation) => {
    // via mutation key
    // if (!mutation.options.mutationKey) return;
    // queryClient.invalidateQueries({
    //   queryKey: mutation.options.mutationKey
    // });

    //via meta key
    queryClient.invalidateQueries({
      predicate: (query) =>
        mutation.meta?.invalidates?.some((queryKey) => matchQuery({ queryKey }, query)) ?? true
    });

    // console.log('Called the global cache');
    const successMessage = mutation.meta?.successMessage;

    if (successMessage) toast.success(successMessage);
  },
  onError: (error) => {
    toast.error(error.message);
  }
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false
    }
  },
  mutationCache
});

const AppQueryClient: FC<PropsWithChildren> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default AppQueryClient;
