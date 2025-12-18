# Library Frontend - Complete Documentation

## 📚 Overview

This is a **complete, production-ready Angular 21 library management system frontend** with:
- User authentication (login/register/logout)
- Book management (create, read, update, delete)
- Advanced filtering and pagination
- Professional UI with responsive design
- Type-safe with full TypeScript support
- Clean, maintainable code

---

## 🏗️ Architecture & Project Structure

```
library-frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── books-list/          # Display all books with filters & pagination
│   │   │   ├── book-detail/         # View single book details
│   │   │   └── book-form/           # Create & edit books
│   │   │
│   │   ├── pages/
│   │   │   ├── login/               # Login page
│   │   │   ├── register/            # Register page
│   │   │   └── home/                # Home/dashboard page
│   │   │
│   │   ├── services/
│   │   │   ├── auth.service.ts      # Authentication logic & token management
│   │   │   ├── auth.client.ts       # HTTP calls for auth endpoints
│   │   │   ├── book.service.ts      # Book state management
│   │   │   ├── book.client.ts       # HTTP calls for book endpoints
│   │   │   └── query-builder.service.ts  # Build filter query strings
│   │   │
│   │   ├── guards/
│   │   │   └── auth.guard.ts        # Protect routes from unauthorized access
│   │   │
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts  # Auto-inject JWT token in requests
│   │   │
│   │   ├── models/
│   │   │   └── book.model.ts        # TypeScript interfaces for books
│   │   │
│   │   ├── constants/
│   │   │   ├── api.constants.ts     # API endpoints & base URL
│   │   │   ├── pagination.constants.ts  # Pagination config
│   │   │   ├── routes.constants.ts  # Route paths
│   │   │   └── app.constants.ts     # App-wide constants
│   │   │
│   │   ├── app.routes.ts            # Route definitions
│   │   ├── app.ts                   # Root component
│   │   └── app.config.ts            # App configuration
│   │
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── package.json
└── README.md (this file)
```

---

## 🔐 Authentication System

### How It Works

1. **Login Flow**
   - User enters credentials at `/login`
   - Sends POST to `/auth/login`
   - Backend returns JWT token
   - Token saved to localStorage
   - User navigated to `/home`

2. **Token Management**
   - Stored in: `localStorage['auth_token']`
   - Used for: Automatic injection in all API requests
   - Cleared on: Logout

3. **Protected Routes**
   - `/books` - requires login (authGuard)
   - `/books/create` - requires login (authGuard)
   - `/books/:id` - requires login (authGuard)
   - `/books/:id/edit` - requires login (authGuard)
   - `/login` - public
   - `/register` - public

### Auth Flow Diagram

```
User @ /login
    ↓
Enter credentials
    ↓
POST /auth/login
    ↓
Backend validates
    ↓
Returns: { token: "jwt..." }
    ↓
AuthService saves to localStorage
    ↓
Router navigates to /home
    ↓
All future requests include:
Authorization: Bearer {token}
```

### Key Files

**auth.service.ts**
- Manages authentication state
- Methods: `login()`, `register()`, `logout()`
- Stores/retrieves token from localStorage
- Uses Signal for reactive state

**auth.client.ts**
- HTTP client for auth endpoints
- Calls: POST `/auth/login`, POST `/auth/register`, POST `/auth/logout`
- Returns: `AuthResponse` with token

**auth.guard.ts**
- Protects routes from unauthorized access
- Checks if user has valid token
- Redirects to login if not authenticated

**auth.interceptor.ts**
- Automatically injects Bearer token in all HTTP requests
- Uses modern functional interceptor API
- Header format: `Authorization: Bearer {token}`

---

## 📖 Book Management System

### Overview

Complete CRUD (Create, Read, Update, Delete) operations for books with filtering, pagination, and search.

### Features

#### 1. List Books (`/books`)
**Component:** `BooksListComponent`
**Displays:** Professional table with all books

**Features:**
- Table columns: Title, Author, ISBN, Year, Created Date, Actions
- Load books from API with pagination
- Show loading spinner while fetching
- Display error alerts with retry button
- Responsive table (scrollable on mobile)

**API Call:**
```
GET /books?page=1&per_page=10
```

**Response:**
```json
{
  "page": 1,
  "per_page": 10,
  "total": 45,
  "total_pages": 5,
  "books": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "978-0-7432-7356-5",
      "year": 1925,
      "created_at": "2025-12-16T10:30:00"
    }
  ]
}
```

---

#### 2. Filter Books
**On:** Books list page (`/books`)
**Filters:**
- Title: Text search (partial match, case-insensitive)
- Author: Text search (partial match, case-insensitive)
- Year: Exact year match (numeric)

**Behavior:**
- Filters apply in **real-time** as you type
- Multiple filters work **together**
- Reset button clears all filters
- Resets to **page 1** when filtering changes
- Query string example: `?page=1&per_page=10&title=Great&author=Fitzgerald&year=1925`

**Implementation:**
```typescript
// QueryBuilderService builds query string
buildBookQuery(filters, pagination): string
// Returns: "page=1&per_page=10&title=Great&..."

// BookService handles state
fetchBooks(filters, pagination): Observable
```

---

#### 3. Pagination
**On:** Books list page (`/books`)
**Features:**
- Page size selector: 10, 20, 50, 100 items per page
- Previous/Next buttons for navigation
- Shows current page and total pages
- Shows total count of books
- Buttons disabled at start/end

**Example:**
```
Page 1 of 5 (Total: 45 books)
Items per page: [10 ▼]
[← Previous] [Next →]
```

**Backend Query:**
```
GET /books?page=1&per_page=10
Response includes: page, per_page, total, total_pages
```

---

#### 4. Create Book
**Route:** `/books/create`
**Button:** "+ Add New Book" on books list header
**Component:** `BookFormComponent` (Create mode)

**Form Fields:**
| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| Title | Text | ✅ Yes | Max 255 chars |
| Author | Text | ✅ Yes | Max 255 chars |
| ISBN | Text | ❌ No | Max 20 chars |
| Year | Number | ❌ No | 1000-2100 |

**Validation:**
- Client-side: Real-time validation with error messages
- Server-side: Backend validation required
- Submit button disabled if form invalid
- Error messages show on field blur

**Flow:**
1. Click "+ Add New Book"
2. Fill form fields
3. Click "Create Book"
4. Validation checks run
5. POST /books sent
6. Success → redirect to /books (list updated)
7. Error → show error alert

**API Call:**
```
POST /books
Content-Type: application/json
Authorization: Bearer {token}

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "year": 1925,
  "isbn": "978-0-7432-7356-5"
}

Response (201):
{
  "message": "Book created successfully",
  "book_id": 1
}
```

---

#### 5. View Book
**Route:** `/books/:id`
**Button:** 👁️ (eye icon) on book row
**Component:** `BookDetailComponent`

**Displays:**
- Book title (main heading)
- Author name
- ISBN
- Publication year
- Created date
- Last updated date (if available)

**Actions:**
- "Edit Book" button → navigate to `/books/:id/edit`
- "Delete Book" button → delete with confirmation
- "← Back to Books" button → return to list

**API Call:**
```
GET /books/:id

Response:
{
  "book": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5",
    "year": 1925,
    "created_at": "2025-12-16T10:30:00",
    "updated_at": "2025-12-16T12:00:00"
  }
}
```

---

#### 6. Edit Book
**Route:** `/books/:id/edit`
**Button:** ✏️ (pen icon) on book row OR "Edit Book" from detail page
**Component:** `BookFormComponent` (Edit mode)

**How It Works:**
1. Detect edit mode from route param `:id`
2. Fetch book data via GET /books/:id
3. Pre-fill form with current book data
4. User makes changes
5. Click "Save Changes"
6. Send PUT /books/:id with updated data
7. Redirect to `/books/:id` (detail page)

**Form Fields:** Same as Create (Title, Author, ISBN, Year)

**API Calls:**
```
// 1. Load book for pre-fill
GET /books/:id

// 2. Submit changes
PUT /books/:id
Content-Type: application/json
Authorization: Bearer {token}

{
  "title": "Updated Title",
  "author": "Updated Author",
  "year": 1926,
  "isbn": "978-0-7432-7356-6"
}

Response (200):
{
  "message": "Book updated successfully",
  "book_id": 1
}
```

---

#### 7. Delete Book
**Routes:** From `/books` list (row icon) or `/books/:id` detail page
**Button:** 🗑️ (trash icon)
**Confirmation:** "Are you sure?" dialog

**Flow:**
1. Click 🗑️ on book row
2. Confirmation dialog appears
3. User confirms deletion
4. DELETE /books/:id sent
5. Book removed from list
6. If error: show error message

**API Call:**
```
DELETE /books/:id
Authorization: Bearer {token}

Response (200):
{
  "message": "Book deleted successfully"
}
```

---

## 🛣️ Routes & Navigation

### Complete Route Map

```typescript
/                    → Redirect to /login
/login               → LoginComponent (public)
/register            → RegisterComponent (public)
/home                → HomeComponent (protected)
/books               → BooksListComponent (protected)
/books/create        → BookFormComponent in create mode (protected)
/books/:id           → BookDetailComponent (protected)
/books/:id/edit      → BookFormComponent in edit mode (protected)
**                   → Redirect to /login (wildcard/404)
```

### Route Protection

All book routes are protected by `authGuard`:
```typescript
{
  path: 'books',
  component: BooksListComponent,
  canActivate: [authGuard]  // ← Requires valid token
}
```

If user tries to access protected route without token:
1. Guard checks `authService.isAuthenticated`
2. If false → redirect to `/login`
3. User must login first

---

## 🔄 Data Flow & State Management

### Using Angular Signals (Reactive)

**BookService manages book list state:**

```typescript
private books = signal<Book[]>([]);        // Current books
private loading = signal(false);           // Loading indicator
private error = signal<string | null>(null); // Error message
private pagination = signal({...});        // Pagination data

// Computed signals (reactive, auto-update)
booksData = computed(() => this.books());
isLoading = computed(() => this.loading());
hasNextPage = computed(() => this.paginationData().page < total_pages);
```

**How It Works:**

1. Component subscribes to signals: `books()`, `loading()`, `error()`
2. When data changes: `this.books.set(newBooks)`
3. Signals automatically notify all subscribers
4. Component re-renders with new data
5. Computed signals update automatically

**Example:**
```typescript
// Component
books = computed(() => this.bookService.booksData());

// Template
@for (book of books(); track book.id) {
  <tr>
    <td>{{ book.title }}</td>
  </tr>
}

// When bookService updates:
this.books.set(newBooksArray) 
// ↓ All computed signals update
// ↓ Template re-renders automatically
```

---

## 🔌 API Integration

### Base Configuration

**api.constants.ts:**
```typescript
API_CONFIG = {
  BASE_URL: 'http://127.0.0.1:8000',  // Backend server
  TIMEOUT: 30000                        // 30 seconds
}

API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout'
  },
  BOOKS: {
    LIST: '/books',
    GET: (id) => `/books/${id}`,
    CREATE: '/books',
    UPDATE: (id) => `/books/${id}`,
    DELETE: (id) => `/books/${id}`
  }
}
```

### Request/Response Flow

**1. Auth Request (Login)**
```
Client                          Server
  │                               │
  ├─ POST /auth/login ───────────→│
  │   { username, password }      │
  │                               │
  │←──── { token: "jwt..." } ─────┤
  │                               │
  └─ Save token to localStorage
```

**2. Book Request (with Token)**
```
Client                          Server
  │                               │
  ├─ GET /books?page=1... ──────→│
  │   Header: Authorization: Bearer {token}
  │                               │
  │←──── { page, books: [...] } ─┤
  │                               │
  └─ Update BooksListComponent
```

**3. Token Injection (Automatic)**

Via `auth.interceptor.ts`:
```typescript
// Every HTTP request automatically gets:
Authorization: Bearer {stored_token}
```

### Error Handling

**API Error Flow:**
```
API Call Fails
    ↓
Catch error in service
    ↓
Extract error message from response
    ↓
Set error signal: error.set(message)
    ↓
Component displays error alert
    ↓
User clicks "Retry" button
    ↓
Request sent again
```

**Error Response Examples:**
```json
// 400 Bad Request
{ "error": "Title is required" }

// 401 Unauthorized
{ "error": "Invalid or missing token" }

// 404 Not Found
{ "error": "Book not found" }

// 500 Server Error
{ "error": "Internal server error" }
```

---

## 📊 Services & State Management

### BookService (State Manager)

**Signals:**
```typescript
books              // Book[] - Current page books
loading            // boolean - API call in progress
error              // string | null - Error message
pagination         // PaginationData - Page info
```

**Computed Signals:**
```typescript
booksData()        // Computed from books signal
isLoading()        // Computed from loading signal
errorMessage()     // Computed from error signal
hasNextPage        // true if not on last page
hasPreviousPage    // true if not on first page
```

**Methods:**
```typescript
fetchBooks(filters, pagination) {
  // 1. Set loading = true
  // 2. Call BookClient.getBooks()
  // 3. Update books, pagination signals
  // 4. Set loading = false
  // On error: set error message
}

resetError() {
  // Clear error signal
}
```

### BookClient (HTTP Client)

**HTTP Methods:**
```typescript
getBooks(filters, pagination)    // GET /books?...
getBook(id)                      // GET /books/:id
createBook(data)                 // POST /books
updateBook(id, data)             // PUT /books/:id
deleteBook(id)                   // DELETE /books/:id
```

### QueryBuilderService (URL Builder)

**Purpose:** Convert filter objects to URL query string

**Example:**
```typescript
Input:
{
  filters: { title: "Great", author: "Fitzgerald", year: 1925 },
  pagination: { page: 1, per_page: 10 }
}

Output:
"page=1&per_page=10&title=Great&author=Fitzgerald&year=1925"

Full URL:
GET /books?page=1&per_page=10&title=Great&author=Fitzgerald&year=1925
```

---

## 🎨 UI/UX Components

### BooksListComponent
- Professional table layout
- Filter form above table
- Pagination controls below table
- Loading spinner
- Error alerts with retry
- Responsive on mobile (scrollable table)

### BookDetailComponent
- Large book title heading
- Info cards with labels
- Edit and Delete buttons
- Back button to list
- Loading and error states

### BookFormComponent
- Dual-mode form (Create & Edit)
- Reactive form with validation
- Real-time error messages
- Loading spinner on submit
- Success notification with auto-redirect

### Styling
- Colors: Blue (#3b82f6), Red (#dc2626), Gray (#6b7280)
- Responsive: Desktop, Tablet, Mobile
- Hover effects and transitions
- Professional spacing and typography

---

## 🔐 Security Features

### Token Management
- JWT stored in localStorage (client-side)
- Auto-injected via interceptor
- Auto-cleared on logout

### Route Protection
- `authGuard` prevents unauthorized access
- Redirects to login if not authenticated
- Checks token existence

### CORS
- Backend handles CORS (not frontend)
- No CORS headers set in frontend

### Input Validation
- Client-side: Form validation before submit
- Server-side: Backend must validate all inputs
- Never trust client-side validation alone

---

## 🛠️ Development

### Running the Application

```bash
# Install dependencies
npm install

# Start dev server
npm start

# Navigate to
http://localhost:4200
```

### Build for Production

```bash
# Build
ng build --configuration production

# Output in: dist/
```

### Testing (if needed)

```bash
# Run tests
npm test
```

---

## 📝 Code Quality Standards

✅ **No hardcoded values** - All config in constants
✅ **No console.log statements** - Clean logs
✅ **No commented code** - Only production code
✅ **Full TypeScript typing** - No `any` types
✅ **Reactive programming** - Signals for state
✅ **Error handling** - Every API call has error handler
✅ **Loading states** - Visual feedback everywhere
✅ **Responsive design** - Works on all devices
✅ **Accessibility** - Proper labels and ARIA
✅ **Clean imports** - Only what's used

---

## 🐛 Common Issues & Solutions

### Delete Not Working?
- **Solution:** Make sure DELETE button has `type="button"` and `(click)` handler
- Check network tab in DevTools (F12) for DELETE request
- Backend must return 200 status code

### Filters Not Resetting?
- **Solution:** `onResetFilters()` sets form to empty and `currentPage.set(1)`
- This triggers `effect()` which calls `loadBooks()`

### Token Not Injected?
- **Solution:** Check `auth.interceptor.ts` is properly configured
- Token must exist: `authService.getToken()` should return JWT string
- Check localStorage for `auth_token` key

### Can't Access Protected Routes?
- **Solution:** Login first at `/login`
- Token saved automatically to localStorage
- `authGuard` checks token before allowing access

---

## 📚 File Guide

### Key Files to Understand

**Start here:**
1. `app.routes.ts` - See all routes
2. `app.config.ts` - See app configuration
3. `src/app/models/book.model.ts` - See data types

**Authentication:**
4. `src/app/services/auth.service.ts` - Login/logout logic
5. `src/app/guards/auth.guard.ts` - Route protection
6. `src/app/interceptors/auth.interceptor.ts` - Token injection

**Book Management:**
7. `src/app/services/book.service.ts` - Book state
8. `src/app/services/book.client.ts` - API calls
9. `src/app/components/books-list/` - List component

**Constants:**
10. `src/app/constants/api.constants.ts` - API config

---

## 🚀 Next Steps / Enhancements

### Easy Additions
- [ ] Book cover images
- [ ] Book ratings/reviews
- [ ] Book categories/genres
- [ ] Export books to CSV
- [ ] Search suggestions
- [ ] Book availability status

### Advanced Features
- [ ] Infinite scroll pagination
- [ ] Advanced filtering (genre, rating, price)
- [ ] Sorting options (title, author, date)
- [ ] Bulk operations (delete multiple)
- [ ] Cache layer (reduce API calls)
- [ ] Optimistic updates (update UI before response)
- [ ] User profile page
- [ ] Borrowing system

---

## 📞 Support

**Troubleshooting:**
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for API responses
4. Look at backend logs for server errors

**Code Quality:**
- All code follows clean code principles
- No hardcoded values
- Full TypeScript typing
- Proper error handling
- Responsive design

**Performance:**
- Lazy loading routes (future enhancement)
- Efficient queries with pagination
- Minimal re-renders with Signals
- Proper cleanup in subscriptions

---

## 📄 Summary

This is a **complete, production-ready Angular library management system** with:
- ✅ Full authentication (login/register/logout)
- ✅ Complete book CRUD operations
- ✅ Advanced filtering and pagination
- ✅ Professional UI with responsive design
- ✅ Type-safe TypeScript implementation
- ✅ Clean, maintainable code
- ✅ Proper error handling
- ✅ Security best practices

**Ready to use and extend!** 🚀

