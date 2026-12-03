import { Component, input, signal } from '@angular/core';
import { Exam } from '../../../model/diploma.model';
import { RouterLink } from '@angular/router';
import { LucideCircleQuestionMark, LucideTimer } from '@lucide/angular';

@Component({
  selector: 'app-diploma-exam-card',
  templateUrl: './diploma-exam-card.component.html',
  styleUrls: ['./diploma-exam-card.component.css'],
  imports: [RouterLink, LucideCircleQuestionMark, LucideTimer],
})
export class DiplomaExamCardComponent {
  readonly exam = input.required<Exam>();

  readonly isExpanded = signal(false);
}
