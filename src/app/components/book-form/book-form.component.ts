import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookClient } from '../../services/book.client';
import { CreateBookRequest, UpdateBookRequest } from '../../models/book.model';
import { ERROR_MESSAGES, FIELD_ERRORS, HTTP_STATUS, SUCCESS_MESSAGES, VALIDATION } from '../../constants/app.constants';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.css'
})
export class BookFormComponent implements OnInit {
  bookForm: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);
  success = signal(false);
  isEditMode = signal(false);
  bookId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private bookClient: BookClient,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(VALIDATION.BOOK.TITLE_MAX_LENGTH)]],
      author: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(VALIDATION.BOOK.AUTHOR_MAX_LENGTH)]],
      isbn: ['', [Validators.maxLength(VALIDATION.BOOK.ISBN_MAX_LENGTH)]],
      year: ['', [Validators.min(VALIDATION.BOOK.YEAR_MIN), Validators.max(VALIDATION.BOOK.YEAR_MAX)]]
    });
  }

  ngOnInit() {
    this.bookId = this.route.snapshot.paramMap.get('id');
    if (this.bookId) {
      this.isEditMode.set(true);
      this.loadBookForEdit();
    }
  }

  private loadBookForEdit() {
    if (!this.bookId) return;

    try {
      this.loading.set(true);
      this.error.set(null);

      this.bookClient.getBook(this.bookId).subscribe({
        next: (response) => {
          const book = response.book;
          this.bookForm.patchValue({
            title: book.title,
            author: book.author,
            isbn: book.isbn || '',
            year: book.year || ''
          });
          this.loading.set(false);
        },
        error: (error) => {
          this.loading.set(false);
          this.error.set(this.extractErrorMessage(error));
        }
      });
    } catch (err) {
      this.loading.set(false);
      this.error.set(ERROR_MESSAGES.BOOK_LOAD_FAILED);
    }
  }

  onSubmit() {
    if (this.bookForm.invalid) {
      this.error.set(ERROR_MESSAGES.VALIDATION_FAILED);
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    this.success.set(false);

    const formValue = this.bookForm.value;

    if (this.isEditMode() && this.bookId) {
      this.updateBook(formValue);
    } else {
      this.createBook(formValue);
    }
  }

  private createBook(formValue: any) {
    try {
      const bookData: CreateBookRequest = {
        title: formValue.title.trim(),
        author: formValue.author.trim(),
        isbn: formValue.isbn ? formValue.isbn.trim() : undefined,
        year: formValue.year ? Number(formValue.year) : undefined
      };

      this.bookClient.createBook(bookData).subscribe({
        next: () => {
          this.loading.set(false);
          this.success.set(true);
          setTimeout(() => this.router.navigate(['/books']), 1500);
        },
        error: (error) => {
          this.loading.set(false);
          this.error.set(this.extractErrorMessage(error));
        }
      });
    } catch (err) {
      this.loading.set(false);
      this.error.set(ERROR_MESSAGES.BOOK_CREATE_FAILED);
    }
  }

  private updateBook(formValue: any) {
    if (!this.bookId) return;

    try {
      const bookData: UpdateBookRequest = {
        title: formValue.title.trim(),
        author: formValue.author.trim(),
        isbn: formValue.isbn ? formValue.isbn.trim() : undefined,
        year: formValue.year ? Number(formValue.year) : undefined
      };

      this.bookClient.updateBook(this.bookId, bookData).subscribe({
        next: () => {
          this.loading.set(false);
          this.success.set(true);
          setTimeout(() => this.router.navigate(['/books', this.bookId]), 1500);
        },
        error: (error) => {
          this.loading.set(false);
          this.error.set(this.extractErrorMessage(error));
        }
      });
    } catch (err) {
      this.loading.set(false);
      this.error.set(ERROR_MESSAGES.BOOK_UPDATE_FAILED);
    }
  }

  onCancel() {
    this.router.navigate(['/books']);
  }

  get titleError(): string | null {
    const control = this.bookForm.get('title');
    if (control?.hasError('required')) return FIELD_ERRORS.TITLE.REQUIRED;
    if (control?.hasError('maxlength')) return FIELD_ERRORS.TITLE.MAX_LENGTH;
    return null;
  }

  get authorError(): string | null {
    const control = this.bookForm.get('author');
    if (control?.hasError('required')) return FIELD_ERRORS.AUTHOR.REQUIRED;
    if (control?.hasError('maxlength')) return FIELD_ERRORS.AUTHOR.MAX_LENGTH;
    return null;
  }

  get isbnError(): string | null {
    const control = this.bookForm.get('isbn');
    if (control?.hasError('maxlength')) return FIELD_ERRORS.ISBN.MAX_LENGTH;
    return null;
  }

  get yearError(): string | null {
    const control = this.bookForm.get('year');
    if (control?.hasError('min')) return FIELD_ERRORS.YEAR.MIN;
    if (control?.hasError('max')) return FIELD_ERRORS.YEAR.MAX;
    return null;
  }

  private extractErrorMessage(error: any): string {
    try {
      const errorResponse = error?.error;
      if (!errorResponse) return ERROR_MESSAGES.GENERIC_ERROR;

      // Handle validation errors with field details
      if (errorResponse?.errors && typeof errorResponse.errors === 'object') {
        const fieldErrors = Object.values(errorResponse.errors).flat();
        if (fieldErrors.length > 0) {
          return String(fieldErrors[0]);
        }
      }

      // Handle simple error/message fields
      if (typeof errorResponse?.error === 'string') {
        return this.cleanErrorMessage(errorResponse.error);
      }

      if (typeof errorResponse?.message === 'string') {
        return this.cleanErrorMessage(errorResponse.message);
      }

      // Handle Pydantic validation errors
      if (errorResponse?.detail && Array.isArray(errorResponse.detail)) {
        const detail = errorResponse.detail[0];
        if (detail?.msg) {
          return this.cleanErrorMessage(detail.msg);
        }
      }

      // Fallback for HTTP errors by status code
      switch (error?.status) {
        case HTTP_STATUS.BAD_REQUEST:
          return ERROR_MESSAGES.VALIDATION_CHECK_INPUT;
        case HTTP_STATUS.UNAUTHORIZED:
          return ERROR_MESSAGES.SESSION_EXPIRED;
        case HTTP_STATUS.NOT_FOUND:
          return ERROR_MESSAGES.BOOK_NOT_FOUND;
        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
          return ERROR_MESSAGES.SERVER_ERROR;
        default:
          return ERROR_MESSAGES.GENERIC_ERROR;
      }
    } catch (err) {
      return ERROR_MESSAGES.UNEXPECTED_ERROR;
    }
  }

  private cleanErrorMessage(message: string): string {
    try {
      let cleaned = message.split('For further information visit')[0].trim();

      if (cleaned.includes('String should have at least')) {
        const match = cleaned.match(/String should have at least (\d+) characters/);
        if (match) {
          return `Must have at least ${match[1]} characters`;
        }
      }

      if (cleaned.includes('Value error,')) {
        const valueError = cleaned.split('Value error,')[1]?.trim();
        if (valueError) {
          return valueError.split('[')[0].trim();
        }
      }

      cleaned = cleaned.replace(/\s*\[.+?\]\s*/g, ' ').trim();
      cleaned = cleaned.replace(/^Book validation failed:.+?(isbn|title|author|year)\s*/i, '');

      return cleaned || ERROR_MESSAGES.INVALID_INPUT;
    } catch (err) {
      return ERROR_MESSAGES.INVALID_INPUT;
    }
  }
}
