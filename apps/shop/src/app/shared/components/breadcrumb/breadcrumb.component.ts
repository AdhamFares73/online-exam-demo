import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, startWith } from 'rxjs';
interface Breadcrumb {
  label: string;
  url: string;
}
@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.css'],
  imports: [RouterLink],
})
export class BreadcrumbComponent {
  private readonly router = inject(Router);

  readonly breadcrumbs = signal<Breadcrumb[]>([]);

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        startWith(null),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.breadcrumbs.set(this.buildBreadcrumbs());
      });
  }

  private buildBreadcrumbs(): Breadcrumb[] {
    const breadcrumbs: Breadcrumb[] = [];
    let currentUrl = '';

    const root = this.router.routerState.snapshot.root;

    const traverse = (route: typeof root): void => {
      for (const segment of route.url) {
        currentUrl += `/${segment.path}`;
      }

      const label = route.data['breadcrumb'];

      if (label) {
        breadcrumbs.push({
          label,
          url: currentUrl || '/',
        });
      }

      route.children.forEach((child) => traverse(child));
    };

    traverse(root);

    return breadcrumbs;
  }
}
