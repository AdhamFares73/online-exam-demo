import { Component, Input } from '@angular/core';
import { HeaderData } from './models/header.model';
import { LucideChevronLeft, LucideDynamicIcon } from '@lucide/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [LucideChevronLeft, LucideDynamicIcon, RouterLink],
})
export class HeaderComponent {
  @Input({ required: true }) data!: HeaderData;
}
