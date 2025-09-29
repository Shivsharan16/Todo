
import { createAction, props } from '@ngrx/store';
import { Todo } from './todo.model';

export const addTodo = createAction('[Todo] Add', props<{ todo: Todo }>());
export const toggleTodo = createAction('[Todo] Toggle', props<{ id: number }>());
export const removeTodo = createAction('[Todo] Remove', props<{ id: number }>());
