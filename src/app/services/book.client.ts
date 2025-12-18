import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Book,
  CreateBookRequest,
  UpdateBookRequest,
  BookFilterParams,
  PaginationParams,
  BooksListResponse,
  BooksUnpaginatedResponse,
  BookDetailResponse,
  CreateBookResponse,
  UpdateBookResponse,
  DeleteBookResponse
} from '../models/book.model';
import { API_ENDPOINTS, getApiUrl } from '../constants/api.constants';
import { QueryBuilderService } from './query-builder.service';

@Injectable({ providedIn: 'root' })
export class BookClient {
  constructor(
    private http: HttpClient,
    private queryBuilder: QueryBuilderService
  ) {}

  getBooks(
    filters: Partial<BookFilterParams>,
    pagination: PaginationParams
  ): Observable<BooksListResponse> {
    const query = this.queryBuilder.buildBookQuery(filters, pagination);
    const url = `${getApiUrl(API_ENDPOINTS.BOOKS.LIST)}?${query}`;
    return this.http.get<BooksListResponse>(url);
  }

  getBooksUnpaginated(): Observable<BooksUnpaginatedResponse> {
    return this.http.get<BooksUnpaginatedResponse>(
      getApiUrl(API_ENDPOINTS.BOOKS.LIST)
    );
  }

  getBook(id: string | number): Observable<BookDetailResponse> {
    return this.http.get<BookDetailResponse>(
      getApiUrl(API_ENDPOINTS.BOOKS.GET(id.toString()))
    );
  }

  createBook(data: CreateBookRequest): Observable<CreateBookResponse> {
    return this.http.post<CreateBookResponse>(
      getApiUrl(API_ENDPOINTS.BOOKS.CREATE),
      data
    );
  }

  updateBook(
    id: string | number,
    data: UpdateBookRequest
  ): Observable<UpdateBookResponse> {
    return this.http.put<UpdateBookResponse>(
      getApiUrl(API_ENDPOINTS.BOOKS.UPDATE(id.toString())),
      data
    );
  }

  deleteBook(id: string | number): Observable<DeleteBookResponse> {
    return this.http.delete<DeleteBookResponse>(
      getApiUrl(API_ENDPOINTS.BOOKS.DELETE(id.toString()))
    );
  }
}
