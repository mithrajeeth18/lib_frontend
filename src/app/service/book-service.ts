import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookModel } from '../model/book-model';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  // Default Spring Boot backend API URL. Change port if backend runs on a different port (e.g. 5003 or 8080)
  private apiUrl = 'http://localhost:8080/book';

  constructor(private http: HttpClient) {}

  getAllBooks(): Observable<BookModel[]> {
    return this.http.get<BookModel[]>(`${this.apiUrl}/all`);
  }

  getBookById(id: number): Observable<BookModel> {
    return this.http.get<BookModel>(`${this.apiUrl}?id=${id}`);
  }

  addBook(book: BookModel): Observable<BookModel> {
    return this.http.post<BookModel>(this.apiUrl, book);
  }

  updateBook(id: number, book: BookModel): Observable<BookModel> {
    return this.http.post<BookModel>(`${this.apiUrl}/update/${id}`, book);
  }

  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
