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
  errorMessage: string = '';
  selectedBook: BookModel | null = null;

  constructor(private bookService: BookService, private router: Router) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.errorMessage = '';
    this.bookService.getAllBooks().subscribe(
      (data) => {
        this.books = data || [];
      },
      (error) => {
        console.error('error loading books', error);
        this.errorMessage = 'Could not load books from server.';
      }
    );
  }

  // Pass entire book object from table directly without backend API call
  viewBook(book: BookModel): void {
    this.selectedBook = book;
  }

  closeSingleBook(): void {
    this.selectedBook = null;
  }

  editBook(id?: number): void {
    if (id !== undefined) {
      this.router.navigate(['/edit', id]);
    }
  }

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
