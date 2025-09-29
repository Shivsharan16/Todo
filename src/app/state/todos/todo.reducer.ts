import { createReducer, on } from '@ngrx/store';
import { addTodo, toggleTodo, removeTodo } from './todo.actions';
import { Todo } from './todo.model';

export const initialState: Todo[] = [];

export const todoReducer = createReducer(
  initialState,
  on(addTodo, (state, { todo }) => [...state, todo]),
  on(toggleTodo, (state, { id }) =>
    state.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
  ),
  on(removeTodo, (state, { id }) => state.filter(todo => todo.id !== id))
);