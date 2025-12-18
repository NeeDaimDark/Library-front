import { Injectable } from '@angular/core';
import { BookFilterParams, PaginationParams } from '../models/book.model';

@Injectable({ providedIn: 'root' })
export class QueryBuilderService {
  buildBookQuery(
    filters: Partial<BookFilterParams>,
    pagination: PaginationParams
  ): string {
    const params = new URLSearchParams();

    params.append('page', pagination.page.toString());
    params.append('per_page', pagination.per_page.toString());

    if (filters.title && filters.title.trim()) {
      params.append('title', filters.title.trim());
    }

    if (filters.author && filters.author.trim()) {
      params.append('author', filters.author.trim());
    }

    if (filters.year) {
      params.append('year', filters.year.toString());
    }

    return params.toString();
  }
}
