import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../service/book-service';
import { BookModel } from '../model/book-model';

@Component({
  selector: 'app-book',
  standalone: false,
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements OnInit {
  bookForm!: FormGroup;
  isEditMode: boolean = false;
  bookId: number | null = null;
  loading: boolean = false;
  submitting: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.bookForm = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      author: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      if (params['id']) {
        this.isEditMode = true;
        this.bookId = +params['id'];
        this.loadBook(this.bookId);
      }
    });

    this.route.queryParams.subscribe((qParams) => {
      if (qParams['id'] && !this.isEditMode) {
        this.isEditMode = true;
        this.bookId = +qParams['id'];
        this.loadBook(this.bookId);
      }
    });
  }

  loadBook(id: number): void {
    this.loading = true;
    this.bookService.getBookById(id).subscribe(
      (data) => {
        this.loading = false;
        if (data) {
          this.bookForm.patchValue({
            id: data.id,
            name: data.name,
            author: data.author,
            description: data.description,
          });
        }
      },
      (error) => {
        this.loading = false;
        this.isError = true;
        this.message = 'Error loading book details.';
        console.error(error);
      }
    );
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      return;
    }

    this.submitting = true;
    this.message = '';
    this.isError = false;

    const bookData: BookModel = this.bookForm.value;

    if (this.isEditMode && this.bookId) {
      this.bookService.updateBook(this.bookId, bookData).subscribe(
        (response) => {
          this.submitting = false;
          this.message = 'Book updated successfully!';
          setTimeout(() => this.router.navigate(['/list']), 1000);
        },
        (error) => {
          this.submitting = false;
          this.isError = true;
          this.message = 'Failed to update book.';
          console.error(error);
        }
      );
    } else {
      this.bookService.addBook(bookData).subscribe(
        (response) => {
          this.submitting = false;
          this.message = 'Book added successfully!';
          this.bookForm.reset();
          setTimeout(() => this.router.navigate(['/list']), 1000);
        },
        (error) => {
          this.submitting = false;
          this.isError = true;
          this.message = 'Failed to add book.';
          console.error(error);
        }
      );
    }
  }
}
