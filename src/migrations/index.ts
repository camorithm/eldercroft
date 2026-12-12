import * as migration_20261212_114256_initial from './20261212_114256_initial'

export const migrations = [
  {
    up: migration_20261212_114256_initial.up,
    down: migration_20261212_114256_initial.down,
    name: '20261212_114256_initial',
  },
]
