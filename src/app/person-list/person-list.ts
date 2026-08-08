import { Component, OnInit } from '@angular/core';
import { PersonModel } from '../model/person-model';
import { PersonService } from '../service/person-service';

@Component({
  selector: 'app-person-list',
  standalone: false,
  templateUrl: './person-list.html',
  styleUrl: './person-list.css',
})
export class PersonList implements OnInit{
  persons: PersonModel[]=[];

  constructor(private personService: PersonService) { }

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons()
  {
    this.personService.getPerson().subscribe(
      data =>
      {
        this.persons = data;
        console.log(this.persons);
      },
      error =>
      {
        console.error("error loading persons", error);
      }
    )
  }

}
