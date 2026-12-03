import { LucideIcon } from '@lucide/angular';

export interface HeaderData {
  title: string;
  icon: LucideIcon;
  backButton: boolean;
  router?: string;
}
