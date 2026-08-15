import { Component, OnInit } from '@angular/core';
import { BookModel } from '../model/book-model';
import { BookService } from '../service/book-service';

@Component({
  selector: 'app-book-list',
  standalone: false,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList implements OnInit {
  books: BookModel[] = [];

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getAllBooks().subscribe(
      (data) => {
        this.books = data;
        console.log(this.books);
      },
      (error) => {
        console.error('error loading books', error);
      }
    );
  }
}
