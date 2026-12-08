import { useSaveInfo } from '../../lib/store';

export function SaveWarning() {
  const { status } = useSaveInfo();
  if (status === 'unavailable')
    return <p className="save-warning" role="status">Progress can’t be saved in this browser right now. Use Export in Settings to keep a copy.</p>;
  if (status === 'corrupt')
    return <p className="save-warning" role="status">Your saved progress couldn’t be read. A copy was kept safely, and you can start a new journey.</p>;
  return null;
}
