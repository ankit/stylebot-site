import { type usePublishedTab } from '@/gallery/hooks/usePublishedTab';
import { type Session } from '@/gallery/lib/api';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import MyStyleList from './MyStyleList';
import SignInButton from './SignInButton';

type Props = {
  session: Session | null | undefined;
  mine: ReturnType<typeof usePublishedTab>;
  locale: Locale;
  t: Translate;
};

/**
 * The Published tab: the signed-in account's styles, or a prompt to sign in.
 */
export default function PublishedTab({ session, mine, locale, t }: Props) {
  if (session === null) {
    return (
      <div class="g-empty">
        <p>{t('Sign in to see and manage the styles you’ve published.')}</p>

        <SignInButton t={t} />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <MyStyleList
      session={session.session}
      username={session.account.username}
      styles={mine.styles}
      error={mine.error}
      loading={mine.loading}
      onRetry={mine.reload}
      published={mine.published}
      onDeleted={mine.onDeleted}
      locale={locale}
      t={t}
    />
  );
}
