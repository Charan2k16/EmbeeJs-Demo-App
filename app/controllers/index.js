import Controller from '@ember/controller';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';

export default class IndexController extends Controller {
  @tracked newTodoText = '';
  @tracked todos = [];

  get itemText() {
    return this.todos.length === 1 ? 'item' : 'items';
  }

  @action
  updateTodoText(event) {
    this.newTodoText = event.target.value;
  }

  @action
  addTodo(event) {
    event.preventDefault();
    
    const text = this.newTodoText.trim();
    if (!text) {
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: text,
      createdAt: new Date()
    };

    this.todos = [...this.todos, newTodo];
    this.newTodoText = '';
  }

  @action
  deleteTodo(index) {
    this.todos = this.todos.filter((_, i) => i !== index);
  }
}

