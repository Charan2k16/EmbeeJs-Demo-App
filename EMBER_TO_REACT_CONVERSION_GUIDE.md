# Ember.js to React Conversion Guide

## Overview
This guide provides a comprehensive mapping of Ember.js concepts, file structures, and patterns to their React equivalents. Use this as a reference when converting any Ember.js application to React.

---

## 1. Core Architecture Mapping

### 1.1 Application Structure

| **Ember.js** | **React** | **Description** |
|-------------|-----------|-----------------|
| `app/app.js` | `src/index.js` or `src/main.jsx` | Application entry point |
| `app/index.html` | `public/index.html` | Base HTML template |
| `app/router.js` | `src/App.jsx` with React Router | Routing configuration |
| `config/environment.js` | `.env` files or `src/config.js` | Environment configuration |
| `ember-cli-build.js` | `vite.config.js` / `webpack.config.js` | Build configuration |

---

## 2. Template System Conversion (.hbs → JSX)

### 2.1 Handlebars Templates to React Components

**Ember Template Structure:**
- `app/templates/application.hbs` → Root layout template
- `app/templates/index.hbs` → Route-specific templates
- `app/templates/components/*.hbs` → Reusable component templates

**React Component Structure:**
- `app/templates/application.hbs` → `src/components/App.jsx` or `src/components/Layout.jsx`
- `app/templates/index.hbs` → `src/components/Index.jsx` or `src/pages/Index.jsx`
- `app/templates/components/*.hbs` → `src/components/*.jsx`

### 2.2 Template Syntax Conversion

| **Handlebars (.hbs)** | **React JSX** | **Notes** |
|----------------------|--------------|-----------|
| `{{variable}}` | `{variable}` | Variable interpolation |
| `{{#if condition}}...{{/if}}` | `{condition && <Component />}` or `{condition ? <A /> : <B />}` | Conditional rendering |
| `{{#unless condition}}...{{/unless}}` | `{!condition && <Component />}` | Negative conditional |
| `{{#each items as \|item\|}}...{{/each}}` | `{items.map((item) => <Component key={item.id} />)}` | List rendering (always use `key` prop) |
| `{{#each items as \|item index\|}}` | `{items.map((item, index) => ...)}` | List with index |
| `{{on "click" this.handleClick}}` | `onClick={handleClick}` | Event handlers |
| `{{on "submit" this.handleSubmit}}` | `onSubmit={handleSubmit}` | Form submission |
| `{{on "input" this.handleInput}}` | `onChange={handleInput}` or `onInput={handleInput}` | Input events |
| `{{input value=this.text}}` | `<input value={text} onChange={handleChange} />` | Input binding |
| `{{textarea value=this.text}}` | `<textarea value={text} onChange={handleChange} />` | Textarea binding |
| `{{select value=this.selected}}` | `<select value={selected} onChange={handleChange}>` | Select binding |
| `{{link-to "route"}}` | `<Link to="/route">` (React Router) | Navigation links |
| `{{outlet}}` | `<Outlet />` (React Router v6) or `{children}` | Nested route rendering |
| `{{component "component-name"}}` | `<ComponentName />` | Dynamic component rendering |
| `{{yield}}` | `{children}` or `{props.children}` | Component slot content |
| `{{yield to="header"}}` | Named props: `{header}` or render props pattern | Named slots |
| `class={{if condition "active"}}` | `className={condition ? "active" : ""}` | Conditional classes |
| `disabled={{if condition true false}}` | `disabled={condition}` | Conditional attributes |
| `{{#link-to "route" model}}` | `<Link to={`/route/${model.id}`}>` | Links with models |
| `{{#each-in object as \|key value\|}}` | `{Object.entries(object).map(([key, value]) => ...)}` | Object iteration |

### 2.3 Template Helpers Conversion

| **Handlebars Helper** | **React Equivalent** |
|----------------------|---------------------|
| `{{eq a b}}` | `{a === b && ...}` |
| `{{not-eq a b}}` | `{a !== b && ...}` |
| `{{gt a b}}` | `{a > b && ...}` |
| `{{lt a b}}` | `{a < b && ...}` |
| `{{and a b}}` | `{a && b && ...}` |
| `{{or a b}}` | `{a \|\| b && ...}` |
| `{{concat str1 str2}}` | `{`${str1}${str2}`}` |
| `{{format-date date}}` | Use `date-fns` or `moment.js` library functions |
| `{{format-currency amount}}` | Use `Intl.NumberFormat` or library |

---

## 3. Controllers and State Management

### 3.1 Controller to Component Conversion

**Ember Controller Pattern:**
```javascript
// app/controllers/index.js
import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class IndexController extends Controller {
  @tracked todos = [];
  @tracked newTodoText = '';
  
  get itemCount() {
    return this.todos.length;
  }
  
  @action
  addTodo() {
    // action logic
  }
}
```

**React Component Equivalent:**
```javascript
// src/components/Index.jsx
import { useState, useMemo } from 'react';

export default function Index() {
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState('');
  
  const itemCount = useMemo(() => todos.length, [todos]);
  
  const addTodo = () => {
    // action logic
  };
  
  return (
    // JSX template
  );
}
```

### 3.2 State Management Mapping

| **Ember.js** | **React** | **Usage** |
|-------------|-----------|-----------|
| `@tracked property` | `useState()` hook | Reactive state |
| `@tracked object.property` | `useState()` with object or separate states | Object state |
| `get computedProperty()` | `useMemo()` hook | Computed/derived values |
| `@action methodName()` | Regular function | Event handlers |
| `@service serviceName` | Context API or external state library | Dependency injection |
| `@controller controllerName` | Props or Context | Cross-component communication |
| `@model` (in routes) | `useLoaderData()` (Remix) or `useEffect()` + API calls | Data fetching |

### 3.3 Service Conversion

**Ember Service:**
```javascript
// app/services/api.js
import Service from '@ember/service';

export default class ApiService extends Service {
  async fetchData() {
    // API logic
  }
}
```

**React Equivalent Options:**
1. **Custom Hook:**
```javascript
// src/hooks/useApi.js
export function useApi() {
  const fetchData = async () => {
    // API logic
  };
  return { fetchData };
}
```

2. **Context API:**
```javascript
// src/contexts/ApiContext.jsx
const ApiContext = createContext();

export function ApiProvider({ children }) {
  const fetchData = async () => { /* ... */ };
  return <ApiContext.Provider value={{ fetchData }}>{children}</ApiContext.Provider>;
}
```

3. **External Library:**
- Redux Toolkit for complex state
- Zustand for lightweight state
- React Query for server state

---

## 4. Routing Conversion

### 4.1 Router Configuration

**Ember Router:**
```javascript
// app/router.js
Router.map(function() {
  this.route('about');
  this.route('todos', function() {
    this.route('show', { path: '/:todo_id' });
  });
});
```

**React Router Equivalent:**
```javascript
// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/todos" element={<Todos />}>
          <Route path=":todoId" element={<TodoShow />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

### 4.1.1 Routing Flow Explanation

**How Ember Routing Works:**

1. **Application Initialization:**
   - `app/app.js` creates the Ember Application instance
   - The router (`app/router.js`) is automatically registered
   - Router configuration defines available routes

2. **Route Resolution Flow:**
   ```
   User visits URL → Router matches route → Route file loads → 
   Route.model() fetches data → Route.setupController() → 
   Controller receives data → Template renders
   ```

3. **Template Hierarchy:**
   - **Application Route (implicit):** Always active, renders `app/templates/application.hbs`
   - **Child Routes:** Render inside `{{outlet}}` of parent template
   - **Index Route:** Default route (`/`) that renders when no specific route matches

4. **Current App Routing Structure:**
   ```
   / (root URL)
   ├── Application Route (implicit)
   │   └── Template: application.hbs
   │       ├── Header (always visible)
   │       ├── {{outlet}} ← Index route renders here
   │       └── Footer (always visible)
   └── Index Route (default)
       ├── Route: app/routes/index.js
       ├── Controller: app/controllers/index.js
       └── Template: app/templates/index.hbs
   ```

5. **Routing Flow for Current Todo App:**
   ```
   Step 1: User navigates to http://localhost:4200/
   
   Step 2: Ember Router processes the URL
   - URL: "/" matches the index route (default)
   - No explicit routes defined, so uses default index route
   
   Step 3: Application Route (implicit) activates
   - Loads: app/templates/application.hbs
   - Renders: Header, Footer, and {{outlet}} placeholder
   
   Step 4: Index Route activates
   - Loads: app/routes/index.js (minimal, just extends Route)
   - Loads: app/controllers/index.js (contains all state and actions)
   - Loads: app/templates/index.hbs (todo form and list)
   - Renders: index.hbs content inside {{outlet}} of application.hbs
   
   Step 5: Final Rendered Structure:
   ┌─────────────────────────────┐
   │  Header (from application)  │
   ├─────────────────────────────┤
   │  Todo Form & List           │ ← index.hbs rendered in {{outlet}}
   │  (from index template)      │
   ├─────────────────────────────┤
   │  Footer (from application)  │
   └─────────────────────────────┘
   ```

**How React Routing Works (Equivalent Flow):**

1. **Application Initialization:**
   - `src/index.js` renders the root component
   - `src/App.jsx` sets up React Router with `<BrowserRouter>`
   - Routes are defined declaratively with `<Route>` components

2. **Route Resolution Flow:**
   ```
   User visits URL → React Router matches route → 
   Component renders → useEffect() fetches data → 
   State updates → Component re-renders with data
   ```

3. **Component Hierarchy:**
   - **Layout Component:** Wraps all routes (equivalent to application.hbs)
   - **Page Components:** Render based on route (equivalent to route templates)
   - **Nested Routes:** Render inside parent's `<Outlet />`

4. **React Equivalent Structure:**
   ```jsx
   // src/App.jsx
   function App() {
     return (
       <BrowserRouter>
         <Layout>  {/* Equivalent to application.hbs */}
           <Routes>
             <Route path="/" element={<Index />} />  {/* Index route */}
           </Routes>
         </Layout>
       </BrowserRouter>
     );
   }
   
   // src/components/Layout.jsx (equivalent to application.hbs)
   function Layout({ children }) {
     return (
       <div className="app-container">
         <header>Header</header>
         <main>{children}</main>  {/* Equivalent to {{outlet}} */}
         <footer>Footer</footer>
       </div>
     );
   }
   
   // src/components/Index.jsx (equivalent to index.hbs + controller)
   function Index() {
     const [todos, setTodos] = useState([]);
     // ... state and handlers (from controller)
     return (
       <div className="todo-container">
         {/* Todo form and list */}
       </div>
     );
   }
   ```

5. **Routing Flow for React Todo App:**
   ```
   Step 1: User navigates to http://localhost:3000/
   
   Step 2: React Router processes the URL
   - URL: "/" matches the index route
   - React Router finds matching <Route path="/" element={<Index />} />
   
   Step 3: Layout Component renders
   - Layout.jsx wraps the route
   - Renders: Header, Footer, and {children} placeholder
   
   Step 4: Index Component renders
   - Index.jsx component mounts
   - useState hooks initialize state
   - Component renders todo form and list
   - Renders inside {children} of Layout
   
   Step 5: Final Rendered Structure:
   ┌─────────────────────────────┐
   │  Header (from Layout)       │
   ├─────────────────────────────┤
   │  Todo Form & List           │ ← Index component rendered as children
   │  (from Index component)     │
   ├─────────────────────────────┤
   │  Footer (from Layout)       │
   └─────────────────────────────┘
   ```

**Key Differences:**

| **Aspect** | **Ember** | **React** |
|-----------|-----------|-----------|
| **Route Definition** | Declarative in `router.js` | Declarative JSX in `App.jsx` |
| **Template Rendering** | Separate `.hbs` files | JSX in component files |
| **State Management** | Controllers with `@tracked` | Components with `useState` |
| **Layout Wrapping** | `application.hbs` with `{{outlet}}` | Layout component with `{children}` |
| **Route Activation** | Automatic via file structure | Explicit via `<Route>` components |
| **Data Fetching** | `model()` hook in route | `useEffect()` in component |

### 4.2 Route File Mapping

| **Ember Route** | **React Route** | **Notes** |
|----------------|-----------------|-----------|
| `app/routes/index.js` | `src/pages/Index.jsx` or `src/components/Index.jsx` | Index route |
| `app/routes/about.js` | `src/pages/About.jsx` | Named route |
| `app/routes/todos.js` | `src/pages/Todos.jsx` | Parent route |
| `app/routes/todos/show.js` | `src/pages/TodosShow.jsx` | Nested route |
| `app/routes/application.js` | `src/components/Layout.jsx` | Root layout |

### 4.3 Route Hooks Conversion

| **Ember Route Hook** | **React Equivalent** |
|---------------------|---------------------|
| `model(params)` | `useLoaderData()` (Remix) or `useEffect()` + `useParams()` |
| `beforeModel()` | `useEffect()` with dependency array `[]` |
| `afterModel(model)` | `useEffect()` that depends on model data |
| `setupController(controller, model)` | Pass model as props or use Context |
| `activate()` | `useEffect(() => { ... }, [])` |
| `deactivate()` | `useEffect(() => { return () => { ... } }, [])` |

**Example:**
```javascript
// Ember Route
export default class TodosRoute extends Route {
  async model() {
    return await this.store.findAll('todo');
  }
}

// React Component
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function Todos() {
  const [todos, setTodos] = useState([]);
  
  useEffect(() => {
    async function fetchTodos() {
      const data = await fetch('/api/todos').then(r => r.json());
      setTodos(data);
    }
    fetchTodos();
  }, []);
  
  return <div>{/* render todos */}</div>;
}
```

### 4.4 Navigation

| **Ember** | **React** |
|-----------|-----------|
| `{{link-to "route"}}` | `<Link to="/route">` |
| `this.transitionTo('route')` | `navigate('/route')` (from `useNavigate()`) |
| `this.replaceWith('route')` | `navigate('/route', { replace: true })` |
| `{{link-to "route" model}}` | `<Link to={`/route/${model.id}`}>` |

---

## 5. Components Conversion

### 5.1 Component Structure

**Ember Component:**
```
app/
  components/
    todo-item.js          (component logic)
    todo-item.hbs        (component template)
```

**React Component:**
```
src/
  components/
    TodoItem.jsx          (logic + template in one file)
    TodoItem.module.css   (optional: scoped styles)
```

### 5.2 Component Class to Functional Component

**Ember Component:**
```javascript
// app/components/todo-item.js
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class TodoItemComponent extends Component {
  @tracked isEditing = false;
  
  @action
  toggleEdit() {
    this.isEditing = !this.isEditing;
  }
}
```

**React Component:**
```javascript
// src/components/TodoItem.jsx
import { useState } from 'react';

export default function TodoItem({ todo, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  
  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };
  
  return (
    // JSX template
  );
}
```

### 5.3 Component Arguments/Props

| **Ember** | **React** |
|-----------|-----------|
| `@arg` or `this.args.property` | `props.property` |
| `@arg property` | `{ property }` (destructured) |
| `{{component-name arg=value}}` | `<ComponentName arg={value} />` |
| `{{yield}}` | `{children}` or `{props.children}` |
| `{{yield to="header"}}` | Named props or render props |

---

## 6. Models and Data Management

### 6.1 Ember Data to React State

**Ember Data Pattern:**
```javascript
// app/models/todo.js
import Model, { attr } from '@ember-data/model';

export default class TodoModel extends Model {
  @attr('string') text;
  @attr('boolean') completed;
  @attr('date') createdAt;
}

// In route or controller
this.store.findAll('todo');
this.store.findRecord('todo', id);
this.store.createRecord('todo', { text: 'New todo' });
```

**React Equivalent Options:**

1. **Simple State:**
```javascript
// src/types/Todo.js (TypeScript) or just use objects
const [todos, setTodos] = useState([]);

// Fetching
useEffect(() => {
  fetch('/api/todos')
    .then(r => r.json())
    .then(setTodos);
}, []);

// Creating
const createTodo = (text) => {
  fetch('/api/todos', {
    method: 'POST',
    body: JSON.stringify({ text }),
  }).then(r => r.json()).then(newTodo => {
    setTodos([...todos, newTodo]);
  });
};
```

2. **React Query (Recommended for server state):**
```javascript
import { useQuery, useMutation } from '@tanstack/react-query';

function useTodos() {
  return useQuery({
    queryKey: ['todos'],
    queryFn: () => fetch('/api/todos').then(r => r.json())
  });
}

function useCreateTodo() {
  return useMutation({
    mutationFn: (text) => fetch('/api/todos', {
      method: 'POST',
      body: JSON.stringify({ text })
    }).then(r => r.json())
  });
}
```

3. **Redux Toolkit (For complex state):**
```javascript
// src/store/todosSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk('todos/fetch', async () => {
  const response = await fetch('/api/todos');
  return response.json();
});

const todosSlice = createSlice({
  name: 'todos',
  initialState: [],
  reducers: { /* ... */ },
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
      return action.payload;
    });
  }
});
```

---

## 7. Computed Properties and Watchers

### 7.1 Computed Properties

| **Ember** | **React** |
|-----------|-----------|
| `get computed() { return ... }` | `useMemo(() => ..., [dependencies])` |
| `@computed('prop1', 'prop2')` | `useMemo(() => ..., [prop1, prop2])` |
| `@computed('items.@each.completed')` | `useMemo(() => ..., [items])` |

**Example:**
```javascript
// Ember
get completedCount() {
  return this.todos.filter(t => t.completed).length;
}

// React
const completedCount = useMemo(
  () => todos.filter(t => t.completed).length,
  [todos]
);
```

### 7.2 Observers and Watchers

| **Ember** | **React** |
|-----------|-----------|
| `@observer('property', function() { ... })` | `useEffect(() => { ... }, [property])` |
| `didInsertElement()` | `useEffect(() => { ... }, [])` |
| `willDestroyElement()` | `useEffect(() => { return () => { ... } }, [])` |
| `didUpdateAttrs()` | `useEffect(() => { ... }, [props])` |

---

## 8. Form Handling

### 8.1 Form Binding

**Ember:**
```handlebars
<form {{on "submit" this.handleSubmit}}>
  <input value={{this.text}} {{on "input" this.updateText}} />
</form>
```

**React:**
```jsx
<form onSubmit={handleSubmit}>
  <input value={text} onChange={(e) => setText(e.target.value)} />
</form>
```

### 8.2 Form Validation

**Ember:** Use computed properties or validators
**React:** Use libraries like `react-hook-form`, `formik`, or manual validation with state

---

## 9. Styling Conversion

### 9.1 Stylesheet Organization

| **Ember** | **React** |
|-----------|-----------|
| `app/styles/app.css` | `src/index.css` or `src/App.css` |
| Component-specific styles | CSS Modules, styled-components, or Tailwind |
| `app/styles/components/*.css` | `src/components/*.module.css` |

### 9.2 CSS-in-JS Options

- **CSS Modules:** `Component.module.css`
- **Styled Components:** `styled-components` library
- **Emotion:** `@emotion/react` library
- **Tailwind CSS:** Utility-first CSS framework

---

## 10. Build and Configuration

### 10.1 Build Tools

| **Ember** | **React** |
|-----------|-----------|
| `ember-cli-build.js` | `vite.config.js` (Vite) or `webpack.config.js` |
| `ember serve` | `npm run dev` (Vite) or `npm start` (CRA) |
| `ember build` | `npm run build` |
| `ember test` | `npm test` (Jest + React Testing Library) |

### 10.2 Package.json Scripts

**Ember:**
```json
{
  "scripts": {
    "start": "ember serve",
    "build": "ember build",
    "test": "ember test"
  }
}
```

**React (Vite):**
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest"
  }
}
```

**React (Create React App):**
```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test"
  }
}
```

---

## 11. Testing Conversion

### 11.1 Test Framework Mapping

| **Ember** | **React** |
|-----------|-----------|
| `ember-qunit` or `ember-mocha` | `@testing-library/react` + Jest/Vitest |
| `this.render()` | `render()` from `@testing-library/react` |
| `this.click()` | `fireEvent.click()` or `userEvent.click()` |
| `assert.dom()` | `screen.getByRole()`, `screen.getByText()`, etc. |

---

## 12. Migration Strategy

### 12.1 Step-by-Step Conversion Process

1. **Setup React Project**
   - Initialize React project (Vite, CRA, or custom)
   - Install React Router
   - Setup build configuration

2. **Convert Templates First**
   - Start with leaf components (no dependencies)
   - Convert `.hbs` templates to JSX
   - Convert Handlebars syntax to JSX syntax

3. **Convert Controllers to Components**
   - Move `@tracked` properties to `useState`
   - Convert `@action` methods to functions
   - Convert computed properties to `useMemo`

4. **Convert Routes**
   - Setup React Router
   - Convert route files to page components
   - Move `model()` hooks to `useEffect` or data fetching hooks

5. **Convert Services**
   - Convert to custom hooks or Context API
   - Or use external state management library

6. **Convert Models**
   - Replace Ember Data with API calls
   - Use React Query, SWR, or Redux Toolkit for data management

7. **Migrate Styles**
   - Move global styles
   - Convert component styles to CSS Modules or CSS-in-JS

8. **Update Tests**
   - Rewrite tests using React Testing Library
   - Convert Ember test helpers to React Testing Library queries

9. **Update Build Configuration**
   - Configure bundler (Vite/Webpack)
   - Setup environment variables
   - Configure production builds

---

## 13. Common Patterns and Best Practices

### 13.1 Component Organization

**Recommended React Structure:**
```
src/
  ├── components/          # Reusable UI components
  │   ├── common/         # Shared components (Button, Input, etc.)
  │   └── features/       # Feature-specific components
  ├── pages/              # Route/page components
  ├── hooks/              # Custom React hooks
  ├── contexts/           # React Context providers
  ├── services/           # API services and utilities
  ├── utils/              # Helper functions
  ├── types/              # TypeScript types (if using TS)
  ├── styles/             # Global styles
  └── App.jsx             # Main app component with routing
```

### 13.2 State Management Decision Tree

- **Local component state:** `useState` for component-specific state
- **Shared component state:** Lift state up or use Context API
- **Server state:** React Query or SWR
- **Complex global state:** Redux Toolkit or Zustand
- **Form state:** React Hook Form or Formik

### 13.3 Data Fetching Patterns

- **On component mount:** `useEffect(() => { fetchData() }, [])`
- **On route load:** React Router loaders (Remix) or `useEffect` in page component
- **On user action:** Event handlers that call API functions
- **Real-time updates:** WebSockets, Server-Sent Events, or polling with React Query

---

## 14. Key Differences Summary

| **Aspect** | **Ember.js** | **React** |
|-----------|--------------|-----------|
| **Paradigm** | MVC (Model-View-Controller) | Component-based, unidirectional data flow |
| **Templates** | Handlebars (.hbs) | JSX (JavaScript + XML) |
| **State** | `@tracked` decorators | `useState`, `useReducer` hooks |
| **Computed** | `get` computed properties | `useMemo` hook |
| **Lifecycle** | Route/Component hooks | `useEffect` hook |
| **Routing** | Ember Router | React Router |
| **Data** | Ember Data | Fetch API, React Query, or Redux |
| **Services** | Dependency injection | Context API or custom hooks |
| **Build** | Ember CLI | Vite, Webpack, or Create React App |

---

## 15. Checklist for Conversion

- [ ] Analyze Ember project structure and dependencies
- [ ] Setup React project with appropriate tooling
- [ ] Convert all `.hbs` templates to JSX components
- [ ] Convert Handlebars syntax to JSX syntax
- [ ] Convert controllers to functional components with hooks
- [ ] Convert `@tracked` properties to `useState`
- [ ] Convert computed properties to `useMemo`
- [ ] Convert `@action` methods to regular functions
- [ ] Setup React Router and convert routes
- [ ] Convert route `model()` hooks to data fetching
- [ ] Convert services to hooks or Context API
- [ ] Replace Ember Data with API calls and state management
- [ ] Migrate stylesheets
- [ ] Update build configuration
- [ ] Convert tests to React Testing Library
- [ ] Update package.json scripts
- [ ] Test all functionality
- [ ] Update documentation

---

## 16. Additional Resources

- **React Router:** https://reactrouter.com/
- **React Query:** https://tanstack.com/query
- **React Testing Library:** https://testing-library.com/react
- **Vite:** https://vitejs.dev/
- **React Hooks Reference:** https://react.dev/reference/react

---

This guide should be used as a comprehensive reference when converting any Ember.js application to React. Adapt the patterns and structures based on your specific project requirements and team preferences.

