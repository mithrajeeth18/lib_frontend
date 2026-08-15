import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Book } from './book/book';
import { BookList } from './book-list/book-list';
import { Home } from './home/home';

@NgModule({
  declarations: [App, Book, BookList, Home],
  imports: [
    BrowserModule,
    RouterModule.forRoot([
      { path: '', component: Home },
      { path: 'add', component: Book },
      { path: 'edit/:id', component: Book },
      { path: 'list', component: BookList },
    ]),
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [
    provideHttpClient(withFetch()),
    provideBrowserGlobalErrorListeners(), 
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App],
})
export class AppModule {}
