import * as migration_20261206_021622_initial from './20261206_021622_initial';
import * as migration_20261206_025017_cms_models from './20261206_025017_cms_models';

export const migrations = [
  {
    up: migration_20261206_021622_initial.up,
    down: migration_20261206_021622_initial.down,
    name: '20261206_021622_initial',
  },
  {
    up: migration_20261206_025017_cms_models.up,
    down: migration_20261206_025017_cms_models.down,
    name: '20261206_025017_cms_models'
  },
];
