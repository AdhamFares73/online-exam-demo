import { Component, EventEmitter, input, Output } from '@angular/core';
import { Diploma } from '../../../model/diploma.model';

@Component({
  selector: 'app-diploma-card',
  templateUrl: './diploma-card.component.html',
  styleUrls: ['./diploma-card.component.css'],
})
export class DiplomaCardComponent {
  readonly diploma = input.required<Diploma>();
  @Output() getDiploma = new EventEmitter<void>();

  onDiplomaClick(): void {
    this.getDiploma.emit();
  }
}
