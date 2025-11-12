'use strict';



;define("ember-todo-app/app", ["exports", "@ember/application", "ember-resolver", "ember-load-initializers", "ember-todo-app/config/environment"], function (_exports, _application, _emberResolver, _emberLoadInitializers, _environment) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
  class App extends _application.default {
    constructor(...args) {
      super(...args);
      _defineProperty(this, "modulePrefix", _environment.default.modulePrefix);
      _defineProperty(this, "podModulePrefix", _environment.default.podModulePrefix);
      _defineProperty(this, "Resolver", _emberResolver.default);
    }
  }
  _exports.default = App;
  (0, _emberLoadInitializers.default)(App, _environment.default.modulePrefix);
});

;define("ember-todo-app/container-debug-adapter", ["exports", "ember-resolver/container-debug-adapter"], function (_exports, _containerDebugAdapter) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  Object.defineProperty(_exports, "default", {
    enumerable: true,
    get: function () {
      return _containerDebugAdapter.default;
    }
  });
});

;define("ember-todo-app/controllers/index", ["exports", "@ember/controller", "@ember/object", "@glimmer/tracking"], function (_exports, _controller, _object, _tracking) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
  var _class, _descriptor, _descriptor2;
  function _initializerDefineProperty(e, i, r, l) { r && Object.defineProperty(e, i, { enumerable: r.enumerable, configurable: r.configurable, writable: r.writable, value: r.initializer ? r.initializer.call(l) : void 0 }); }
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
  function _applyDecoratedDescriptor(i, e, r, n, l) { var a = {}; return Object.keys(n).forEach(function (i) { a[i] = n[i]; }), a.enumerable = !!a.enumerable, a.configurable = !!a.configurable, ("value" in a || a.initializer) && (a.writable = !0), a = r.slice().reverse().reduce(function (r, n) { return n(i, e, r) || r; }, a), l && void 0 !== a.initializer && (a.value = a.initializer ? a.initializer.call(l) : void 0, a.initializer = void 0), void 0 === a.initializer ? (Object.defineProperty(i, e, a), null) : a; }
  function _initializerWarningHelper(r, e) { throw Error("Decorating class property failed. Please ensure that transform-class-properties is enabled and runs after the decorators transform."); }
  let IndexController = _exports.default = (_class = class IndexController extends _controller.default {
    constructor(...args) {
      super(...args);
      _initializerDefineProperty(this, "newTodoText", _descriptor, this);
      _initializerDefineProperty(this, "todos", _descriptor2, this);
    }
    get itemText() {
      return this.todos.length === 1 ? 'item' : 'items';
    }
    updateTodoText(event) {
      this.newTodoText = event.target.value;
    }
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
    deleteTodo(index) {
      this.todos = this.todos.filter((_, i) => i !== index);
    }
  }, _descriptor = _applyDecoratedDescriptor(_class.prototype, "newTodoText", [_tracking.tracked], {
    configurable: true,
    enumerable: true,
    writable: true,
    initializer: function () {
      return '';
    }
  }), _descriptor2 = _applyDecoratedDescriptor(_class.prototype, "todos", [_tracking.tracked], {
    configurable: true,
    enumerable: true,
    writable: true,
    initializer: function () {
      return [];
    }
  }), _applyDecoratedDescriptor(_class.prototype, "updateTodoText", [_object.action], Object.getOwnPropertyDescriptor(_class.prototype, "updateTodoText"), _class.prototype), _applyDecoratedDescriptor(_class.prototype, "addTodo", [_object.action], Object.getOwnPropertyDescriptor(_class.prototype, "addTodo"), _class.prototype), _applyDecoratedDescriptor(_class.prototype, "deleteTodo", [_object.action], Object.getOwnPropertyDescriptor(_class.prototype, "deleteTodo"), _class.prototype), _class);
});

;define("ember-todo-app/router", ["exports", "@ember/routing/router", "ember-todo-app/config/environment"], function (_exports, _router, _environment) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
  function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
  function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
  function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
  class Router extends _router.default {
    constructor(...args) {
      super(...args);
      _defineProperty(this, "location", _environment.default.locationType);
      _defineProperty(this, "rootURL", _environment.default.rootURL);
    }
  }
  _exports.default = Router;
  Router.map(function () {
    // Add route declarations here
  });
});

;define("ember-todo-app/routes/index", ["exports", "@ember/routing/route"], function (_exports, _route) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
  class IndexRoute extends _route.default {
    // Controller will handle its own state
  }
  _exports.default = IndexRoute;
});

;define("ember-todo-app/templates/application", ["exports", "@ember/template-factory"], function (_exports, _templateFactory) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
  var _default = _exports.default = (0, _templateFactory.createTemplateFactory)(
  /*
    <div class="app-container">
    <header class="app-header">
      <h1>📝 Todo App</h1>
      <p class="subtitle">Stay organized and get things done</p>
    </header>
    
    <main class="app-main">
      {{outlet}}
    </main>
    
    <footer class="app-footer">
      <p>Built with Ember.js</p>
    </footer>
  </div>
  
  
  */
  {
    "id": "trl5utmu",
    "block": "[[[10,0],[14,0,\"app-container\"],[12],[1,\"\\n  \"],[10,\"header\"],[14,0,\"app-header\"],[12],[1,\"\\n    \"],[10,\"h1\"],[12],[1,\"📝 Todo App\"],[13],[1,\"\\n    \"],[10,2],[14,0,\"subtitle\"],[12],[1,\"Stay organized and get things done\"],[13],[1,\"\\n  \"],[13],[1,\"\\n  \\n  \"],[10,\"main\"],[14,0,\"app-main\"],[12],[1,\"\\n    \"],[46,[28,[37,6],null,null],null,null,null],[1,\"\\n  \"],[13],[1,\"\\n  \\n  \"],[10,\"footer\"],[14,0,\"app-footer\"],[12],[1,\"\\n    \"],[10,2],[12],[1,\"Built with Ember.js\"],[13],[1,\"\\n  \"],[13],[1,\"\\n\"],[13],[1,\"\\n\\n\"]],[],false,[\"div\",\"header\",\"h1\",\"p\",\"main\",\"component\",\"-outlet\",\"footer\"]]",
    "moduleName": "ember-todo-app/templates/application.hbs",
    "isStrictMode": false
  });
});

;define("ember-todo-app/templates/index", ["exports", "@ember/template-factory"], function (_exports, _templateFactory) {
  "use strict";

  Object.defineProperty(_exports, "__esModule", {
    value: true
  });
  _exports.default = void 0;
  var _default = _exports.default = (0, _templateFactory.createTemplateFactory)(
  /*
    <div class="todo-container">
    <div class="todo-input-section">
      <form {{on "submit" this.addTodo}} class="todo-form">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={{this.newTodoText}}
          {{on "input" this.updateTodoText}}
          class="todo-input"
          autofocus
        />
        <button type="submit" class="add-button" disabled={{if this.newTodoText false true}}>
          Add Todo
        </button>
      </form>
    </div>
  
    <div class="todo-list-section">
      {{#if this.todos.length}}
        <ul class="todo-list">
          {{#each this.todos as |todo index|}}
            <li class="todo-item">
              <span class="todo-text">{{todo.text}}</span>
              <button 
                type="button"
                {{on "click" (fn this.deleteTodo index)}}
                class="delete-button"
                aria-label="Delete todo"
              >
                ✕
              </button>
            </li>
          {{/each}}
        </ul>
        <div class="todo-stats">
          <span>{{this.todos.length}} {{this.itemText}}</span>
        </div>
      {{else}}
        <div class="empty-state">
          <p class="empty-message">No todos yet. Add one above to get started!</p>
        </div>
      {{/if}}
    </div>
  </div>
  
  
  */
  {
    "id": "muIeGzLc",
    "block": "[[[10,0],[14,0,\"todo-container\"],[12],[1,\"\\n  \"],[10,0],[14,0,\"todo-input-section\"],[12],[1,\"\\n    \"],[11,\"form\"],[24,0,\"todo-form\"],[4,[38,2],[\"submit\",[30,0,[\"addTodo\"]]],null],[12],[1,\"\\n      \"],[11,\"input\"],[24,\"placeholder\",\"What needs to be done?\"],[16,2,[30,0,[\"newTodoText\"]]],[24,0,\"todo-input\"],[24,\"autofocus\",\"\"],[24,4,\"text\"],[4,[38,2],[\"input\",[30,0,[\"updateTodoText\"]]],null],[12],[13],[1,\"\\n      \"],[10,\"button\"],[14,0,\"add-button\"],[15,\"disabled\",[52,[30,0,[\"newTodoText\"]],false,true]],[14,4,\"submit\"],[12],[1,\"\\n        Add Todo\\n      \"],[13],[1,\"\\n    \"],[13],[1,\"\\n  \"],[13],[1,\"\\n\\n  \"],[10,0],[14,0,\"todo-list-section\"],[12],[1,\"\\n\"],[41,[30,0,[\"todos\",\"length\"]],[[[1,\"      \"],[10,\"ul\"],[14,0,\"todo-list\"],[12],[1,\"\\n\"],[42,[28,[37,8],[[28,[37,8],[[30,0,[\"todos\"]]],null]],null],null,[[[1,\"          \"],[10,\"li\"],[14,0,\"todo-item\"],[12],[1,\"\\n            \"],[10,1],[14,0,\"todo-text\"],[12],[1,[30,1,[\"text\"]]],[13],[1,\"\\n            \"],[11,\"button\"],[24,0,\"delete-button\"],[24,\"aria-label\",\"Delete todo\"],[24,4,\"button\"],[4,[38,2],[\"click\",[28,[37,11],[[30,0,[\"deleteTodo\"]],[30,2]],null]],null],[12],[1,\"\\n              ✕\\n            \"],[13],[1,\"\\n          \"],[13],[1,\"\\n\"]],[1,2]],null],[1,\"      \"],[13],[1,\"\\n      \"],[10,0],[14,0,\"todo-stats\"],[12],[1,\"\\n        \"],[10,1],[12],[1,[30,0,[\"todos\",\"length\"]]],[1,\" \"],[1,[30,0,[\"itemText\"]]],[13],[1,\"\\n      \"],[13],[1,\"\\n\"]],[]],[[[1,\"      \"],[10,0],[14,0,\"empty-state\"],[12],[1,\"\\n        \"],[10,2],[14,0,\"empty-message\"],[12],[1,\"No todos yet. Add one above to get started!\"],[13],[1,\"\\n      \"],[13],[1,\"\\n\"]],[]]],[1,\"  \"],[13],[1,\"\\n\"],[13],[1,\"\\n\\n\"]],[\"todo\",\"index\"],false,[\"div\",\"form\",\"on\",\"input\",\"button\",\"if\",\"ul\",\"each\",\"-track-array\",\"li\",\"span\",\"fn\",\"p\"]]",
    "moduleName": "ember-todo-app/templates/index.hbs",
    "isStrictMode": false
  });
});

;

;define('ember-todo-app/config/environment', [], function() {
  var prefix = 'ember-todo-app';
try {
  var metaName = prefix + '/config/environment';
  var rawConfig = document.querySelector('meta[name="' + metaName + '"]').getAttribute('content');
  var config = JSON.parse(decodeURIComponent(rawConfig));

  var exports = { 'default': config };

  Object.defineProperty(exports, '__esModule', { value: true });

  return exports;
}
catch(err) {
  throw new Error('Could not read config from meta tag with name "' + metaName + '".');
}

});

;
          if (!runningTests) {
            require("ember-todo-app/app")["default"].create({});
          }
        
//# sourceMappingURL=ember-todo-app.map
