import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BookService } from '../service/book-service';
import { BookModel } from '../model/book-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book',
  standalone: false,
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book {
  book!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private router: Router
  ) {
    this.book = this.fb.group({
      id: [''],
      name: [''],
      author: [''],
      description: [''],
    });
  }

  onSubmit() {
    if (this.book.valid) {
      const newBook: BookModel = this.book.value;
      this.bookService.addBook(newBook).subscribe(
        (response) => {
          console.log('Book added successfully:', response);
          this.book.reset();
          this.router.navigate(['/list']);
        },
        (error) => {
          console.error('Error adding book:', error);
        }
      );
    }
  }
}
