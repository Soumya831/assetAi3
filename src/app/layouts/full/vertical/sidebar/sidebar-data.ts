import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Dashboards',
  },

  {
    displayName: 'Dashboard',
    iconName: 'solar:widget-add-line-duotone',
    route: '/dashboards/dashboard2',
  },
  {
    divider: true,
    navCap: 'Cloud',
  },
  {
    displayName: 'Server',
    iconName: 'solar:server-linear',
    route: 'apps/chat',
  },
  {
    displayName: 'Volumes',
    iconName: 'solar:database-linear',
    route: 'apps/calendar',
  },
  {
    displayName: 'Images',
    iconName: 'solar:gallery-linear',
    route: 'apps/email/inbox',
  },
  {
    displayName: 'Networking',
    iconName: 'solar:global-linear', // Internet / connectivity
    route: 'apps/kanban',
  },
  {
    displayName: 'Kuberneties',
    iconName: 'solar:box-linear', // Container / cluster feel
    route: 'apps/kanban',
  },
  {
    displayName: 'Snapshots',
    iconName: 'solar:camera-linear', // Snapshot / capture state
    route: 'apps/kanban',
  },
  {
    displayName: 'Backup',
    iconName: 'solar:cloud-upload-linear', // Backup to cloud
    route: 'apps/kanban',
  },
  {
    displayName: 'Networks',
    iconName: 'solar:server-path-linear', // Network path / infra network
    route: 'apps/kanban',
  },

  {
    divider: true,
    navCap: 'Account',
  },
  {
    displayName: 'Finance',
    iconName: 'solar:wallet-linear',
    route: 'apps/chat',
  },
  {
    displayName: 'Settings',
    iconName: 'solar:settings-linear',
    route: 'apps/calendar',
  },
  {
    divider: true,
    navCap: 'Others',
  },
  {
    displayName: 'Docs',
    iconName: 'solar:document-text-linear',
    route: 'apps/chat',
  },
  {
    displayName: 'Support',
    iconName: 'solar:headphones-round-linear',
    route: 'apps/calendar',
  },
  {
    displayName: 'AI Super cloud',
    iconName: 'solar:cloud-bolt-linear',
    route: 'apps/calendar',
  },
];
