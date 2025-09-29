import { Todo } from './todo.model';

export interface TodoState {
  todos: Todo[];
}

export const initialState: TodoState = {
  todos: []
};
