import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { LucideChevronDown, LucideGraduationCap } from '@lucide/angular';
import { HeaderComponent } from '../../../../shared/components/header/header.component';
import { HeaderData } from '../../../../shared/components/header/models/header.model';
import { DiplomaService } from '../../service/diploma.service';
import { catchError, exhaustMap, map, of, startWith, Subject, tap } from 'rxjs';
import { DiplomaState, Params } from '../../model/diploma.model';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ErrorLoaderComponent } from '../../../../shared/components/error-loader/error-loader.component';
import { Router } from '@angular/router';
import { DiplomaCardComponent } from '../shared/diploma-card/diploma-card.component';
@Component({
  selector: 'app-all-diplomas',
  templateUrl: './all-diplomas.component.html',
  styleUrls: ['./all-diplomas.component.css'],
  imports: [
    HeaderComponent,
    DiplomaCardComponent,
    LucideChevronDown,
    ProgressSpinnerModule,
    ErrorLoaderComponent,
  ],
})
export class AllDiplomasComponent implements OnInit {
  private readonly diplomaService = inject(DiplomaService);
  private readonly router = inject(Router);

  private readonly submit$ = new Subject<Params>();

  private readonly totalPages = signal(0);
  private readonly total = signal(0);
  private readonly page = signal(1);
  private readonly limit = signal(6);

  protected readonly data = signal<HeaderData>({
    backButton: false,
    title: 'Diplomas',
    icon: LucideGraduationCap,
  });

  readonly isLastPage = computed(() => this.page() >= this.totalPages());

  readonly showPagination = computed(() => this.total() > this.limit());

  private readonly diplomaState$ = this.submit$.pipe(
    exhaustMap((params) =>
      this.diplomaService.getDiplomas(params).pipe(
        tap((response) => {
          this.total.set(response.payload.metadata.total);
          this.totalPages.set(response.payload.metadata.totalPages);
          this.page.set(response.payload.metadata.page);
        }),

        map((response): DiplomaState => ({
          status: 'success',
          data: response,
        })),

        catchError((error: HttpErrorResponse) => {
          const errorMessage =
            error.error?.message ?? 'Something went wrong. Please try again.';

          return of<DiplomaState>({
            status: 'error',
            message: errorMessage,
          });
        }),

        startWith<DiplomaState>({
          status: 'loading',
        }),
      ),
    ),

    startWith<DiplomaState>({
      status: 'idle',
    }),
  );

  readonly state = toSignal(this.diplomaState$, {
    initialValue: {
      status: 'idle',
    } as DiplomaState,
  });

  ngOnInit(): void {
    this.getAllDiplomas();
  }

  getAllDiplomas(): void {
    this.submit$.next({
      page: this.page(),
      limit: this.limit(),
    });
  }

  loadMore(): void {
    if (this.state().status === 'loading') return;

    if (this.isLastPage()) {
      this.page.set(1);

      this.submit$.next({
        page: 1,
        limit: this.limit(),
      });

      return;
    }

    this.page.update((current) => current + 1);

    this.getAllDiplomas();
  }
  getDiploma(id: string): void {
    this.router.navigate(['/dashboard/diplomas', id]);
  }
}
