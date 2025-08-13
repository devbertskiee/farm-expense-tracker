import { notes } from '#velite';
import { CycleTable, fetchCycleById } from '@/features/cycle/service/api';
import { cycleQueryOptions } from '@/features/cycle/service/queries';
import { useAppStore } from '@/store/useStore';
import { routePattern } from '@/types/routes';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { Link, matchPath, useLocation } from 'react-router';
import { makeUppercaseLetter } from '../lib/utils';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from './ui/breadcrumb';

const SiteNavigation = () => {
  const cycleUuidRegexPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  // const notesRegexPattern = /^([a-z0-9]+-)*[a-z0-9]+$/;
  const location = useLocation();
  const queryClient = useQueryClient();
  const setCurrentRoute = useAppStore.use.setCurrentRoute();
  const currentRoute = useAppStore.use.currentRoute();

  const routeHistory = location.pathname.split('/').filter((crumb) => crumb && crumb.length > 0);
  const existingCycleUuids = routeHistory.find((h) => cycleUuidRegexPattern.test(h));
  // const noteSlug = routeHistory.find((s) => notesRegexPattern.test(s));

  const breadcrumbsRoutes = routeHistory.reduce((acc: { name: string; path: string }[], route) => {
    const previousPath = acc[acc.length - 1]?.path ?? '';
    const currentPath = `${previousPath}/${route}`;
    let routeName = route || '';
    const match = matchPath({ path: currentRoute?.pattern || '', end: true }, currentPath);
    if (match && currentRoute) {
      routeName = currentRoute.name;
    }
    acc.push({
      name: match ? makeUppercaseLetter(routeName) : makeUppercaseLetter(route),
      path: currentPath
    });

    return acc;
  }, []);

  useEffect(() => {
    const fetchCurrentCycle = async (cycleId: string) => {
      const cycleResult = await fetchCycleById(cycleId);
      if (cycleResult.length > 0) {
        const cycle = cycleResult[0];
        setCurrentRoute({
          id: cycleId,
          name: cycle.cycleName,
          pattern: routePattern.cycles
        });
      }
    };

    if (existingCycleUuids) {
      const existingCycle = queryClient
        .getQueryData<CycleTable[]>(cycleQueryOptions.queryKey)
        ?.find((cyc) => cyc.id === existingCycleUuids);

      if (!existingCycle) {
        fetchCurrentCycle(existingCycleUuids);
      } else {
        setCurrentRoute({
          id: existingCycleUuids,
          name: existingCycle.cycleName,
          pattern: routePattern.cycles
        });
      }
    }

    if (routeHistory.includes('notes')) {
      const noteSlug = routeHistory.find((s) => s.includes('-'));
      if (noteSlug) {
        const note = notes.find((n) => n.slugAsParams === noteSlug);
        setCurrentRoute({
          id: noteSlug,
          name: note?.title || '',
          pattern: routePattern.notes
        });
      }
    }
  }, [existingCycleUuids, location]);

  if (breadcrumbsRoutes.length < 1) return null;
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbsRoutes.map((crumb) => {
          if (breadcrumbsRoutes.length - 1 === breadcrumbsRoutes.indexOf(crumb)) {
            return (
              <BreadcrumbItem key={crumb.path}>
                <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
              </BreadcrumbItem>
            );
          }

          return (
            <div className='flex items-center gap-2' key={crumb.path}>
              <BreadcrumbItem
                className='hover:text-accent-foreground transition-all'
                key={crumb.path}
              >
                <Link to={crumb.path}>{crumb.name}</Link>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </div>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};
export default SiteNavigation;
