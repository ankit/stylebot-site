import { type MineTab } from '@/gallery/hooks/useMineTab';
import { useTabScroll } from '@/gallery/hooks/useTabScroll';

import { type Locale } from '@/i18n/locales';
import { type Translate } from '@/i18n/t';

import MineTabLabel from './MineTabLabel';
import Tabs from './Tabs';

import './MineTabs.css';

type Props = {
  tab: MineTab;
  onChange: (tab: MineTab) => void;
  counts: Partial<Record<MineTab, number>>;
  attention: Partial<Record<MineTab, boolean>>;
  locale: Locale;
  t: Translate;
};

/**
 * The Your styles tabs: published from this account, saved in Stylebot but
 * not published, and installed from the Gallery. They scroll sideways where
 * they don't fit.
 */
export default function MineTabs({
  tab,
  onChange,
  counts,
  attention,
  locale,
  t,
}: Props) {
  const { ref, before, after } = useTabScroll(tab);

  const label = (name: MineTab, text: string) => (
    <MineTabLabel
      text={text}
      count={counts[name]}
      attention={attention[name]}
      locale={locale}
      t={t}
    />
  );

  return (
    <div class="mine-tabs">
      <div
        class="mine-tabs-scroll"
        ref={ref}
        data-more-before={before}
        data-more-after={after}
      >
        <Tabs
          value={tab}
          tabs={[
            [
              'published',
              // i18n: The Your styles tab listing the styles you've published to the Gallery.
              label('published', t('Published')),
            ],
            [
              'unpublished',
              // i18n: The Your styles tab listing styles saved in Stylebot that aren't in the Gallery. Not "Drafts".
              label('unpublished', t('Not published')),
            ],
            [
              'installed',
              // i18n: The Your styles tab listing styles you've installed from the Gallery.
              label('installed', t('Installed')),
            ],
          ]}
          label={t('Your styles')}
          onChange={onChange}
        />
      </div>
    </div>
  );
}
