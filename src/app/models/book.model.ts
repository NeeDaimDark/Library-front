export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  year: number;
  created_at: string;
  updated_at?: string;
}

export interface CreateBookRequest {
  title: string;
  author: string;
  year?: number;
  isbn?: string;
}

export interface UpdateBookRequest {
  title?: string;
  author?: string;
  year?: number;
  isbn?: string;
}

export interface BookFilterParams {
  title?: string;
  author?: string;
  year?: number;
}

export interface PaginationParams {
  page: number;
  per_page: number;
}

export interface BooksListResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  books: Book[];
}

export interface BooksUnpaginatedResponse {
  books: Book[];
}

export interface BookDetailResponse {
  book: Book;
}

export interface CreateBookResponse {
  message: string;
  book_id: number;
}

export interface UpdateBookResponse {
  message: string;
  book_id: number;
}

export interface DeleteBookResponse {
  message: string;
}
