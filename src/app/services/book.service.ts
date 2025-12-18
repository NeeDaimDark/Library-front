import { Injectable, signal, computed } from '@angular/core';
import {
  Book,
  BookFilterParams,
  PaginationParams,
  BooksListResponse
} from '../models/book.model';
import { BookClient } from './book.client';
import { tap, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { ERROR_MESSAGES } from '../constants/app.constants';

@Injectable({ providedIn: 'root' })
export class BookService {
  private books = signal<Book[]>([]);
  private loading = signal(false);
  private error = signal<string | null>(null);
  private pagination = signal({
    page: 1,
    per_page: 10,
    total: 0,
    total_pages: 0
  });

  booksData = computed(() => this.books());
  isLoading = computed(() => this.loading());
  errorMessage = computed(() => this.error());
  paginationData = computed(() => this.pagination());
  hasNextPage = computed(
    () => this.paginationData().page < this.paginationData().total_pages
  );
  hasPreviousPage = computed(() => this.paginationData().page > 1);

  constructor(private bookClient: BookClient) {}

  fetchBooks(
    filters: Partial<BookFilterParams>,
    pagination: PaginationParams
  ) {
    this.loading.set(true);
    this.error.set(null);

    return this.bookClient.getBooks(filters, pagination).pipe(
      tap((response: BooksListResponse) => {
        this.books.set(response.books);
        this.pagination.set({
          page: response.page,
          per_page: response.per_page,
          total: response.total,
          total_pages: response.total_pages
        });
        this.loading.set(false);
      }),
      catchError((error) => {
        this.error.set(
          error?.error?.error ||
            error?.error?.message ||
            ERROR_MESSAGES.GENERIC_ERROR
        );
        this.loading.set(false);
        return throwError(() => error);
      })
    );
  }

  resetError() {
    this.error.set(null);
  }
}
