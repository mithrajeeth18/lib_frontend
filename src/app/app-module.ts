import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Person } from './person/person';
import { PersonList } from './person-list/person-list';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Home } from './home/home';

@NgModule({
  declarations: [App, Person, PersonList, Home],
  imports: [
    BrowserModule,
    RouterModule.forRoot([
      {path: '', component: Home},
      { path: 'add', component: Person },
      { path: 'list', component: PersonList },
    ]),
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay())],
  bootstrap: [App],
})
export class AppModule {}
