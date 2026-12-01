import { useLocation } from 'preact-iso';

import { useSession } from '@/gallery/hooks/useSession';

import { type Locale, localizePath } from '@/i18n/locales';
import { type Catalog, translator } from '@/i18n/t';

import AccountNavLinks from './AccountNavLinks';
import SignInButton from './SignInButton';
import UserMenu from './UserMenu';

type Props = { locale: Locale; strings: Catalog };

/**
 * The links between browsing, your styles and publishing, with sign in or
 * the account's menu.
 */
export default function AccountNav({ locale, strings }: Props) {
  const t = translator(strings);
  const session = useSession();
  const { path } = useLocation();

  if (session === undefined) {
    return null;
  }

  const links = [
    // i18n: A header link to the gallery's list of styles.
    { href: localizePath(locale, '/'), label: t('Browse') },
    { href: localizePath(locale, '/mine'), label: t('Your styles') },
    {
      href: localizePath(locale, '/publish'),
      // i18n: A header link to how to publish a style to the gallery.
      label: t('Publish a style'),
    },
  ];
  const current =
    links.find(
      (link) => path === link.href || path.startsWith(`${link.href}/`),
    ) ?? links[0];

  if (!session) {
    return (
      <>
        <AccountNavLinks links={links} current={current.href} />

        <SignInButton t={t} />
      </>
    );
  }

  return (
    <>
      <AccountNavLinks links={links} current={current.href} />

      <UserMenu session={session} locale={locale} t={t} />
    </>
  );
}
