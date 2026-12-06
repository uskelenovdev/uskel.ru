import * as migration_case_category_urls from './20261206_180000_case_category_urls';
import * as migration_20261206_021622_initial from './20261206_021622_initial';
import * as migration_20261206_025017_cms_models from './20261206_025017_cms_models';
import * as migration_20261206_033059_responsive_design from './20261206_033059_responsive_design';
import * as migration_20261206_033719_telegram_contact from './20261206_033719_telegram_contact';
import * as migration_20261206_122513_technical_seo from './20261206_122513_technical_seo';

export const migrations = [
  // Data migration follows schema migrations below.
  {
    up: migration_20261206_021622_initial.up,
    down: migration_20261206_021622_initial.down,
    name: '20261206_021622_initial',
  },
  {
    up: migration_20261206_025017_cms_models.up,
    down: migration_20261206_025017_cms_models.down,
    name: '20261206_025017_cms_models',
  },
  {
    up: migration_20261206_033059_responsive_design.up,
    down: migration_20261206_033059_responsive_design.down,
    name: '20261206_033059_responsive_design',
  },
  {
    up: migration_20261206_033719_telegram_contact.up,
    down: migration_20261206_033719_telegram_contact.down,
    name: '20261206_033719_telegram_contact',
  },
  {
    up: migration_20261206_122513_technical_seo.up,
    down: migration_20261206_122513_technical_seo.down,
    name: '20261206_122513_technical_seo'
  },
  { up: migration_case_category_urls.up, down: migration_case_category_urls.down, name: '20261206_180000_case_category_urls' },
];
