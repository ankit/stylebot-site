import { type MineTab } from '@/gallery/hooks/useMineTab';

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
 * not published, and installed from the Gallery.
 */
export default function MineTabs({
  tab,
  onChange,
  counts,
  attention,
  locale,
  t,
}: Props) {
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
  );
}
