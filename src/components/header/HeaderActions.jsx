import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { USER_KEY } from '../../storageKeys.js';
import { UserIcon } from '../icons.jsx';

// Icon links in the header.
export default function HeaderActions() {
  const [user] = useLocalStorage(USER_KEY, null);
  const accountLabel = user ? 'Личный кабинет: ' + user.name : 'Войти в личный кабинет';

  return (
    <a className="header-actions__link" href="account.html" aria-label={accountLabel} title={accountLabel}>
      <UserIcon />
    </a>
  );
}
