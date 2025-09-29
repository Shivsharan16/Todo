// src/app/user-form.component.ts
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <form [formGroup]="userForm" (ngSubmit)="submit()" class="p-4 border rounded shadow-sm bg-light mb-4">
      <h3 class="mb-4 text-center">User Registration</h3>
      <mat-form-field appearance="fill" class="w-100 mb-3">
        <mat-label>Username</mat-label>
        <input matInput formControlName="username" placeholder="Enter username">
        <mat-error *ngIf="userForm.get('username')?.hasError('required')">Username is required</mat-error>
      </mat-form-field>
      <mat-form-field appearance="fill" class="w-100 mb-3">
        <mat-label>Email</mat-label>
        <input matInput formControlName="email" placeholder="Enter email">
        <mat-error *ngIf="userForm.get('email')?.hasError('required')">Email is required</mat-error>
        <mat-error *ngIf="userForm.get('email')?.hasError('email')">Invalid email</mat-error>
      </mat-form-field>
      <mat-form-field appearance="fill" class="w-100 mb-3">
        <mat-label>Gender</mat-label>
        <mat-select formControlName="gender">
          <mat-option value="male">Male</mat-option>
          <mat-option value="female">Female</mat-option>
          <mat-option value="other">Other</mat-option>
        </mat-select>
        <mat-error *ngIf="userForm.get('gender')?.hasError('required')">Please select gender</mat-error>
      </mat-form-field>
      <button mat-raised-button color="primary" class="w-100 mt-3" type="submit">Submit</button>
    </form>
  `
})
export class UserFormComponent {
  userForm = new FormGroup({
    username: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    gender: new FormControl('', Validators.required)
  });

  submit() {
    if (this.userForm.valid) {
      console.log('User Info:', this.userForm.value);
      localStorage.setItem('user', JSON.stringify(this.userForm.value));
    } else {
      console.log('Form invalid!');
    }
  }
}
