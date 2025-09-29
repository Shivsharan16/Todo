// src/app/app.component.ts
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { TodoItemComponent } from './todo-item.component';
import { UserFormComponent } from './user-form/user-form.component'
import { Todo } from './state/todos/todo.model';
import * as TodoSelectors from './state/todos/todo.selectors';
import * as TodoActions from './state/todos/todo.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoItemComponent, UserFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-12 col-md-6">
          <app-user-form></app-user-form>
          <div class="input-group mb-3">
            <input [(ngModel)]="newTodoTitle" type="text" class="form-control" placeholder="New Todo">
            <button class="btn btn-success" (click)="addTodo()">Add</button>
          </div>

          <ul class="list-group">
            <app-todo-item
              *ngFor="let todo of todos$ | async"
              [todo]="todo"
              [toggleTodo]="toggleTodoFn"
              [removeTodo]="removeTodoFn">
            </app-todo-item>
          </ul>

        </div>
      </div>
    </div>
  `
})
export class AppComponent {
  todos$!: Observable<Todo[]>;
  newTodoTitle = '';

  constructor(private store: Store) {
    this.todos$ = this.store.select(TodoSelectors.selectAllTodos);
  }

  addTodo() {
    if (!this.newTodoTitle.trim()) return;
    const todo: Todo = { id: Date.now(), title: this.newTodoTitle, completed: false };
    this.store.dispatch(TodoActions.addTodo({ todo }));
    this.newTodoTitle = '';
  }

  toggleTodoFn = (id: number) => this.store.dispatch(TodoActions.toggleTodo({ id }));
  removeTodoFn = (id: number) => this.store.dispatch(TodoActions.removeTodo({ id }));
}
