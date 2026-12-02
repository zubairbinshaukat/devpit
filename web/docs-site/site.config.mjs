// Facts and navigation shared by astro.config.mjs and the build scripts, so
// nothing is written twice. Plain data only: no Astro imports here.

/** Canonical origin of the whole site (landing page and docs). */
export const SITE = 'https://devpit.zubyr.dev';

/** URL prefix the docs are served under. Keep in sync with astro.config.mjs. */
export const BASE = '/docs';

export const REPO = 'https://github.com/zubairbinshaukat/devpit';

/**
 * Sidebar. Slugs are content ids under src/content/docs (no extension).
 * Grouped by the four pillars (plans/site-story.md, section 5): Accounts,
 * Disk space, Upkeep and Two PCs, then the agent and trust pages. The first
 * page of each pillar group is its pillar page. URLs do not follow the
 * groups, so regrouping never moves a page. Help pages the app links to sit
 * in a collapsed "Help" group inside their pillar; they are noindex.
 */
export const sidebar = [
  {
    label: 'Start here',
    items: ['getting-started', 'whats-new', { slug: 'features', label: 'All features' }],
  },
  {
    label: 'Accounts',
    items: [
      { slug: 'features/accounts', label: 'Accounts' },
      'features/accounts-claude-code',
      'features/accounts-git-and-github',
      'features/accounts-other-tools',
      {
        label: 'Help',
        collapsed: true,
        items: [
          'troubleshooting/accounts-wrong-account-used',
          'troubleshooting/accounts-folder-rule-not-applying',
          'troubleshooting/accounts-shim-not-first-on-path',
          'troubleshooting/accounts-signed-out-or-expired',
          'troubleshooting/accounts-undo-file-changed-by-hand',
          'troubleshooting/accounts-old-account-in-vs-code-or-desktop-app',
          'troubleshooting/ai-agent-changed-account-without-asking',
          'troubleshooting/claude-config-dir-set-by-something-else',
          'troubleshooting/claude-shared-skill-link-broken',
          'troubleshooting/git-push-asks-for-password-or-wrong-account',
        ],
      },
    ],
  },
  {
    label: 'Disk space',
    items: [
      'features/free-up-disk-space',
      'features/extract-archives-in-place',
      { label: 'Help', collapsed: true, items: ['troubleshooting/extract-stopped-disk-full-or-crashed'] },
    ],
  },
  {
    label: 'Upkeep',
    items: [
      'features/update-everything',
      'features/fix-stuck-ports',
      'features/pc-specs',
      'features/settings',
      'troubleshooting/update-errors',
    ],
  },
  {
    label: 'Two PCs',
    items: ['features/share-files', 'troubleshooting/shared-folder-errors'],
  },
  {
    label: 'For AI agents and scripts',
    items: ['ai-agents', 'command-line'],
  },
  { label: 'Trust', items: ['safety-and-privacy'] },
  {
    label: 'Reference',
    items: ['keyboard-and-mouse', { slug: 'troubleshooting', label: 'All help pages' }],
  },
];
