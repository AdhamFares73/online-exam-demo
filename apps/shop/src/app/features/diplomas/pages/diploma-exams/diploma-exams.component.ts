import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DiplomaBreadcrumbService } from '../../service/diploma-breadcrumb.service';
import { HeaderComponent } from '../../../../shared/components/header/header.component';
import { HeaderData } from '../../../../shared/components/header/models/header.model';
import { LucideBookOpenCheck } from '@lucide/angular';
import { DiplomaService } from '../../service/diploma.service';
import { catchError, exhaustMap, map, of, startWith, Subject } from 'rxjs';
import { DiplomaExamState } from '../../model/diploma.model';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ErrorLoaderComponent } from '../../../../shared/components/error-loader/error-loader.component';
import { DiplomaExamCardComponent } from '../shared/diploma-exam-card/diploma-exam-card.component';
@Component({
  selector: 'app-diploma-exams',
  templateUrl: './diploma-exams.component.html',
  styleUrls: ['./diploma-exams.component.css'],
  imports: [
    HeaderComponent,
    ProgressSpinnerModule,
    ErrorLoaderComponent,
    DiplomaExamCardComponent,
  ],
})
export class DiplomaExamsComponent implements OnInit {
  private readonly diplomaService = inject(DiplomaService);
  private readonly breadcrumbService = inject(DiplomaBreadcrumbService);
  private readonly route = inject(ActivatedRoute);
  private readonly submit$ = new Subject<string>();
  protected readonly diplomaTitle = signal<string>('');
  protected readonly data = computed<HeaderData>(() => ({
    backButton: true,
    router: '/dashboard/diplomas',
    title: this.diplomaTitle()
      ? `${this.diplomaTitle()} Exams`
      : 'Diploma Exams',
    icon: LucideBookOpenCheck,
  }));
  private readonly diplomaExamState$ = this.submit$.pipe(
    exhaustMap((id) =>
      this.diplomaService.getDiplomaById(id).pipe(
        map((response): DiplomaExamState => {
          const title = response.payload.diploma.title;
          this.diplomaTitle.set(title);

          this.breadcrumbService.setDiplomaTitle(title);
          return {
            status: 'success',
            data: response,
          };
        }),

        catchError((error: HttpErrorResponse) => {
          const errorMessage =
            error.error?.message ?? 'Something went wrong. Please try again.';

          return of<DiplomaExamState>({
            status: 'error',
            message: errorMessage,
          });
        }),

        startWith<DiplomaExamState>({
          status: 'loading',
        }),
      ),
    ),

    startWith<DiplomaExamState>({
      status: 'idle',
    }),
  );

  readonly state = toSignal(this.diplomaExamState$, {
    initialValue: {
      status: 'idle',
    } as DiplomaExamState,
  });
  ngOnInit(): void {
    this.getAllDiplomaExams();
  }
  getAllDiplomaExams(): void {
    const diplomaId = this.route.snapshot.paramMap.get('id');

    if (diplomaId) {
      this.submit$.next(diplomaId);
    }
  }
  startExam(examId: string): void {
    // Implement the logic to start the exam with the given examId
    console.log(`Starting exam with ID: ${examId}`);
  }
}
