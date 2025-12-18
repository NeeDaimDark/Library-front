import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { BookService } from '../../services/book.service';
import { BookClient } from '../../services/book.client';
import { BookFilterParams, PaginationParams } from '../../models/book.model';
import { PAGINATION_CONFIG } from '../../constants/pagination.constants';
import { ALERTS, CONFIRMATIONS, DATE_FORMAT, ERROR_MESSAGES } from '../../constants/app.constants';

@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './books-list.component.html',
  styleUrl: './books-list.component.css'
})
export class BooksListComponent implements OnInit {
  filterForm: FormGroup;
  pageSizes = PAGINATION_CONFIG.PAGE_SIZES;

  currentPage = signal(1);
  currentPageSize = signal(PAGINATION_CONFIG.DEFAULT_PER_PAGE);
  filters = signal<Partial<BookFilterParams>>({});

  books = computed(() => this.bookService.booksData());
  isLoading = computed(() => this.bookService.isLoading());
  error = computed(() => this.bookService.errorMessage());
  paginationData = computed(() => this.bookService.paginationData());
  hasNextPage = computed(() => this.bookService.hasNextPage());
  hasPreviousPage = computed(() => this.bookService.hasPreviousPage());

  constructor(private bookService: BookService, private fb: FormBuilder, private router: Router, private bookClient: BookClient) {
    this.filterForm = this.fb.group({
      title: [''],
      author: [''],
      year: ['']
    });

    effect(() => {
      this.loadBooks();
    });
  }

  ngOnInit() {
    this.loadBooks();
  }

  private loadBooks() {
    const pagination: PaginationParams = {
      page: this.currentPage(),
      per_page: this.currentPageSize()
    };

    const filters: Partial<BookFilterParams> = {
      title: this.filterForm.get('title')?.value || undefined,
      author: this.filterForm.get('author')?.value || undefined,
      year: this.filterForm.get('year')?.value
        ? Number(this.filterForm.get('year')?.value)
        : undefined
    };

    this.filters.set(filters);

    this.bookService.fetchBooks(filters, pagination).subscribe({
      next: () => {},
      error: () => {}
    });
  }

  onFilterChange() {
    this.currentPage.set(1);
    this.loadBooks();
  }

  onPageSizeChange(newSize: string | number) {
    const size = typeof newSize === 'string' ? Number(newSize) : newSize;
    this.currentPageSize.set(size);
    this.currentPage.set(1);
    this.loadBooks();
  }

  onNextPage() {
    if (this.hasNextPage()) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }

  onPreviousPage() {
    if (this.hasPreviousPage()) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }

  onResetFilters() {
    this.filterForm.reset();
    this.currentPage.set(1);
    this.loadBooks();
  }

  onRetry() {
    this.bookService.resetError();
    this.loadBooks();
  }

  onAddBook() {
    this.router.navigate(['/books/create']);
  }

  onViewBook(bookId: number) {
    this.router.navigate(['/books', bookId]);
  }

  onEditBook(bookId: number) {
    this.router.navigate(['/books', bookId, 'edit']);
  }

  onDeleteBook(bookId: number) {
    const confirmed = confirm(CONFIRMATIONS.DELETE_BOOK);
    if (!confirmed) return;

    this.bookClient.deleteBook(bookId).subscribe({
      next: (response) => {
        this.loadBooks();
      },
      error: (error) => {
        this.bookService.resetError();
        const errorMsg = error?.error?.error || error?.error?.message || ERROR_MESSAGES.BOOK_DELETE_FAILED;
        alert(`${ALERTS.DELETE_ERROR}${errorMsg}`);
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString(
      DATE_FORMAT.LOCALE,
      DATE_FORMAT.LIST_OPTIONS
    );
  }
}
