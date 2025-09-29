import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore, META_REDUCERS } from '@ngrx/store';
import { AppComponent } from './app/app.component';
import { todoReducer } from './app/state/todos/todo.reducer';

import 'bootstrap/dist/css/bootstrap.min.css';

bootstrapApplication(AppComponent, {
  providers: [
    provideStore(
      { todos: todoReducer },
      
    )
  ]
});
