import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PersonService } from '../service/person-service';
import { PersonModel } from '../model/person-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-person',
  standalone: false,
  templateUrl: './person.html',
  styleUrl: './person.css',
})
export class Person
{

  person!: FormGroup;

  
  constructor(private fb: FormBuilder, private personService: PersonService, private router: Router)
  { 
    this.person = this.fb.group({
      pid: [''],
      name: [''],
      age: ['']
    });
  }
  
  
  
  onSubmit(){
    if(this.person.valid)
    {
      const newPerson:PersonModel = this.person.value;
      this.personService.addPerson(newPerson).subscribe(
        response => {
          console.log('Person added successfully:', response);
          this.person.reset();
          this.router.navigate(['/person']); // Navigate to the person list page after successful submission

        },
        error => {
          console.error('Error adding person:', error);
        }
      );
      
    }
    
  }

}
