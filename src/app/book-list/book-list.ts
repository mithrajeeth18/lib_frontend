import { Component, OnInit } from '@angular/core';
import { BookModel } from '../model/book-model';
import { BookService } from '../service/book-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-list',
  standalone: false,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  books: BookModel[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  // Single book view modal state
  selectedBook: BookModel | null = null;
  loadingSingleBook: boolean = false;

  constructor(private bookService: BookService, private router: Router) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.errorMessage = '';
    this.bookService.getAllBooks().subscribe(
      (data) => {
        this.books = data || [];
        this.loading = false;
      },
      (error) => {
        console.error('error loading books', error);
        this.errorMessage = 'Could not load books from server.';
        this.loading = false;
      }
    );
  }

  // GET /book?id={id} - View single book
  viewBook(id?: number): void {
    if (id === undefined) return;
    this.loadingSingleBook = true;
    this.selectedBook = null;
    this.bookService.getBookById(id).subscribe(
      (book) => {
        this.selectedBook = book;
        this.loadingSingleBook = false;
      },
      (error) => {
        console.error('Error loading book:', error);
        alert('Could not fetch book details.');
        this.loadingSingleBook = false;
      }
    );
  }

  closeSingleBook(): void {
    this.selectedBook = null;
  }

  // Navigate to edit page
  editBook(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/edit', id]);
    }
  }

  // DELETE /book/delete/{id}
  deleteBook(id?: number): void {
    if (id === undefined) return;
    if (confirm('Are you sure you want to delete this book?')) {
      this.bookService.deleteBook(id).subscribe(
        () => {
          this.books = this.books.filter((b) => b.id !== id);
        },
        (error) => {
          console.error('Error deleting book:', error);
          alert('Failed to delete book.');
        }
      );
    }
  }
}
