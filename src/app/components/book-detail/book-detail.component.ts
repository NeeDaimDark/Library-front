import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BookClient } from '../../services/book.client';
import { Book } from '../../models/book.model';
import { CONFIRMATIONS, DATE_FORMAT, ERROR_MESSAGES, HTTP_STATUS } from '../../constants/app.constants';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css'
})
export class BookDetailComponent implements OnInit {
  book = signal<Book | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  bookId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookClient: BookClient
  ) {}

  ngOnInit() {
    this.bookId = this.route.snapshot.paramMap.get('id');
    if (this.bookId) {
      this.loadBook();
    } else {
      this.error.set(ERROR_MESSAGES.BOOK_ID_NOT_FOUND);
      this.loading.set(false);
    }
  }

  private loadBook() {
    this.loading.set(true);
    this.error.set(null);

    if (this.bookId) {
      this.bookClient.getBook(this.bookId).subscribe({
        next: (response) => {
          this.book.set(response.book);
          this.loading.set(false);
        },
        error: (error) => {
          this.error.set(this.extractErrorMessage(error, ERROR_MESSAGES.BOOK_LOAD_DETAILS_FAILED));
          this.loading.set(false);
        }
      });
    }
  }

  onEdit() {
    if (this.bookId) {
      this.router.navigate(['/books', this.bookId, 'edit']);
    }
  }

  onDelete() {
    if (!this.bookId) return;

    const confirmed = confirm(CONFIRMATIONS.DELETE_BOOK);
    if (!confirmed) return;

    this.loading.set(true);
    this.bookClient.deleteBook(this.bookId).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/books']);
      },
      error: (error) => {
        this.error.set(this.extractErrorMessage(error, ERROR_MESSAGES.BOOK_DELETE_FAILED));
        this.loading.set(false);
      }
    });
  }

  onBack() {
    this.router.navigate(['/books']);
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return DATE_FORMAT.EMPTY_VALUE;
    return new Date(dateString).toLocaleDateString(
      DATE_FORMAT.LOCALE,
      DATE_FORMAT.OPTIONS
    );
  }

  private extractErrorMessage(error: any, defaultMessage: string): string {
    try {
      if (error?.error?.error) return error.error.error;
      if (error?.error?.message) return error.error.message;
      return defaultMessage;
    } catch {
      return defaultMessage;
    }
  }
}
