import * as migration_20261210_100632_initial from './20261210_100632_initial';

export const migrations = [
  {
    up: migration_20261210_100632_initial.up,
    down: migration_20261210_100632_initial.down,
    name: '20261210_100632_initial'
  },
];
