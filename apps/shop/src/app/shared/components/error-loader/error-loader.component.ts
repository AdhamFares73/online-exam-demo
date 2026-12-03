import { Component, EventEmitter, Output } from '@angular/core';
import { LucideCloudOff } from '@lucide/angular';

@Component({
  selector: 'app-error-loader',
  templateUrl: './error-loader.component.html',
  styleUrls: ['./error-loader.component.css'],
  imports: [LucideCloudOff],
})
export class ErrorLoaderComponent {
  @Output() retry = new EventEmitter<void>();

  load() {
    this.retry.emit();
  }
}
