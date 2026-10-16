import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-login',
  standalone: true,
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {

  public formCredentials = {
    name: '',
    email: '',
    password: ''
  };

  public errorMessages = '';

  constructor(
    private router: Router,
    private authenticationService: Authentication
  ) {}

  ngOnInit(): void {}

  public onLoginSubmit(): void {
    if(!this.formCredentials.email || !this.formCredentials.password) {
      this.errorMessages = 'All fields are required';
    } else {
      this.doLogin();
    }
  }

  private doLogin(): void {
    this.errorMessages = '';

    const user: User = {

      name: this.formCredentials.name,
      email: this.formCredentials.email,
      password: this.formCredentials.password
    } as User;

    this.authenticationService.login(user, this.formCredentials.password);
  }
}
