import '@tanstack/react-query';
import { QueryKey } from '@tanstack/react-query';

interface MutationMeta extends Record<string, unknown> {
  invalidates?: Array<QueryKey>;
  successMessage?: string;
}

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: MutationMeta;
  }
}
