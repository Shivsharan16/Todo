import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Todo } from './state/todos/todo.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <input type="checkbox" [checked]="todo.completed" (change)="toggleTodo(todo.id)">
      <span [ngClass]="{'text-decoration-line-through': todo.completed}">{{ todo.title }}</span>
      <button class="btn btn-danger btn-sm" (click)="removeTodo(todo.id)">Delete</button>
    </li>
  `
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Input() toggleTodo!: (id: number) => void; // function from parent
  @Input() removeTodo!: (id: number) => void; // function from parent
}
