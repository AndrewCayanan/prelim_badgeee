import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join',
  imports: [FormsModule],
  templateUrl: './join.html',
  styleUrl: './join.css',
})
export class Join {
  firstname = '';
  lastname = '';
  fullname = '';
  email = '';
  altEmail = '';
  institution = '';
  academicHistory = '';
  submitted = false;
  joinNow() {
    alert('Thank you for joining our mailing list!');
  }
  submit() {
    this.submitted = true;
    this.fullname = `${this.firstname} ${this.lastname}`;
  }
}
