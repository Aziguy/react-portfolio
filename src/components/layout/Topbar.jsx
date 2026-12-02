import { navItems } from '../../data/navigation.js';
import { author } from '../../data/site.config.js';
import { useI18n } from '../../i18n/useI18n.js';
import { Icon } from '../ui/Icon.jsx';
import './topbar.css';

/**
 * @param {{ activeId: string, onToggleTheme: () => void, scrolled: boolean }} props
 */
export const Topbar = ({ activeId, onToggleTheme, scrolled }) => {
  const { t, locale, toggleLocale } = useI18n();
  const targetLocale = locale === 'fr' ? 'EN' : 'FR';
  const languageLabel = `${targetLocale} ${t('a11y.switchLanguage')}`;

  return (
    <header className={`topbar ${scrolled ? 'topbar--scrolled' : ''}`.trim()}>
      <div className="container topbar__inner">
        <a href="#hero" className="topbar__logo" aria-label={`${author.initials} ${author.shortName}`}>
          <span className="topbar__logo-mark">{author.initials}</span>{' '}
          <span className="topbar__logo-text">{author.shortName}</span>
        </a>

        <nav className="topbar__nav" aria-label={t('a11y.mainNavigation')}>
          <ul>
            {navItems.slice(1).map(({ id, labelKey }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeId === id ? 'is-active' : ''}
                  aria-current={activeId === id ? 'true' : undefined}
                >
                  {t(labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="topbar__actions">
          <button
            type="button"
            className="topbar__action"
            onClick={toggleLocale}
            aria-label={languageLabel}
            title={languageLabel}
          >
            <Icon name="globe" />
            <span className="topbar__action-label">{targetLocale}</span>
          </button>

          <button
            type="button"
            className="topbar__action"
            onClick={onToggleTheme}
            aria-label={t('a11y.toggleTheme')}
            title={t('a11y.toggleTheme')}
          >
            <span className="topbar__icon topbar__icon--dark">
              <Icon name="sun" />
            </span>
            <span className="topbar__icon topbar__icon--light">
              <Icon name="moon" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
