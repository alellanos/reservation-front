import { CommonModule } from '@angular/common';
import { Component, computed, EventEmitter, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-paginator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './paginator.html',
  styleUrl: './paginator.css',
})
export class Paginator {
  @Input() totalItems = 0;
  @Input() pageSize = 5;

  @Input()
  set currentPage(value: number) {
    this.page.set(value);
  }

  @Output() pageChange = new EventEmitter<number>();

  page = signal(1);

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalItems / this.pageSize))
  );

  pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i + 1)
  );

  pageStart = computed(() =>
    this.totalItems === 0 ? 0 : (this.page() - 1) * this.pageSize + 1
  );

  pageEnd = computed(() =>
    Math.min(this.page() * this.pageSize, this.totalItems)
  );

  setPage(p: number) {
    this.page.set(p);
    this.pageChange.emit(p);
  }

  next() {
    if (this.page() < this.totalPages()) {
      this.setPage(this.page() + 1);
    }
  }

  prev() {
    if (this.page() > 1) {
      this.setPage(this.page() - 1);
    }
  }
}
