import { afterNextRender, Component, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ElevateLogoComponent } from '../../icons/elevate-logo/elevate-logo.component';
import { FolderCodeComponent } from '../../icons/folder-code/folder-code.component';
import {
  LucideBolt,
  LucideDynamicIcon,
  LucideEllipsisVertical,
  LucideGraduationCap,
  LucideLogOut,
  LucideUserRound,
} from '@lucide/angular';
import { RegisteredUser } from '../../../features/authentication/model/auth.model';
import { SkeletonComponent } from '../skeleton/skeleton.component';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  imports: [
    RouterLink,
    RouterLinkActive,
    ElevateLogoComponent,
    FolderCodeComponent,
    LucideDynamicIcon,
    LucideEllipsisVertical,
    SkeletonComponent,
  ],
})
export class SidebarComponent {
  readonly userData = signal<RegisteredUser | null>(null);

  readonly user = computed(() => this.userData());

  readonly isProfileMenuOpen = signal(false);
  constructor() {
    afterNextRender(() => {
      this.loadUserData();
    });
  }

  private loadUserData(): void {
    const storedUser = localStorage.getItem('userData');

    if (!storedUser) {
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser) as RegisteredUser;
      this.userData.set(parsedUser);
    } catch {
      this.userData.set(null);
    }
  }

  toggleProfileMenu(): void {
    this.isProfileMenuOpen.update((value) => !value);
  }

  closeProfileMenu(): void {
    this.isProfileMenuOpen.set(false);
  }
  readonly menuItems = [
    {
      label: 'Diplomas',
      route: '/dashboard/diplomas',
      icon: LucideGraduationCap,
    },
    {
      label: 'Account Settings',
      route: '/dashboard/account-settings',
      icon: LucideUserRound,
    },
  ];
  readonly dropdownItems = [
    {
      label: 'Account',
      route: '/dashboard/account',
      icon: LucideUserRound,
    },
    {
      label: 'Dashboard',
      route: '/dashboard/diplomas',
      icon: LucideBolt,
    },
    {
      label: 'Logout',
      route: '/dashboard/diplomas',
      icon: LucideLogOut,
    },
  ];
}
