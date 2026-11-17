import { useT } from '../../i18n/useT';
import { useInspectReturnsToDiff } from './inspectStore';

/** Label of the button that closes the view of `repoId`: back to the diff it replaced, or the graph. */
export function useInspectBackLabel(repoId: number): string {
  const t = useT();
  return useInspectReturnsToDiff(repoId) ? t('inspect.backToDiff') : t('diff.back');
}
