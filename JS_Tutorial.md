# Complete JavaScript Tutorial — Beginner to Advanced

This document is a comprehensive JavaScript tutorial that takes you from absolute beginner topics through intermediate concepts and into advanced techniques used in modern JavaScript development. Each section includes explanations, examples, exercises, and links to further resources.

**How to use this tutorial**
- Read sections in order; skip ahead if you already know parts.
- Try the exercises after each section and check the solutions at the end.
- Run examples in a browser console or Node.js.

---

**Contents**
- Introduction & Setup
- JavaScript Basics
- Control Flow & Data Structures
- Functions & Scope
- Objects & Prototypes
- Asynchronous JavaScript
- DOM & Browser APIs
- Modules, Tooling & Build Systems
- Testing & Debugging
- Advanced Topics
- Security, Performance & Best Practices
- Exercises & Solutions
- Resources

---

**Introduction & Setup**

What is JavaScript?
- JavaScript (JS) is a high-level, interpreted programming language used in web development, server-side with Node.js, and many other environments.

Where you can run JavaScript
- Browsers (frontend): manipulate DOM, handle events, fetch network resources.
- Node.js (backend): write servers, CLIs, build tools.

Getting set up
- Browser console: open Developer Tools (F12) and use Console.
- Node.js: install from https://nodejs.org. Test with `node -v`.
- Optional editor: VS Code.

Hello World (browser):

```html
<!doctype html>
<html>
  <body>
    <script>
      console.log('Hello, JavaScript!')
      document.body.innerHTML = '<h1>Hello, JavaScript!</h1>'
    </script>
  </body>
</html>
```

Hello World (Node.js):

```js
// hello.js
console.log('Hello, JavaScript (Node)!')
```

Run: `node hello.js`

---

**JavaScript Basics**

Values and types
- Primitives: `undefined`, `null`, `boolean`, `number`, `string`, `bigint`, `symbol`
- Objects: arrays, functions, plain objects, dates, regexps

Variables
- `let` and `const` (block-scoped). Avoid `var` in modern code.

```js
const name = 'Alice'
let age = 30
age += 1
```

Basic operators
- Arithmetic: `+ - * / % **`
- Comparison: `===` (strict), `!==`, `==` (avoid), `< <= > >=`
- Logical: `&&`, `||`, `!`

Strings

```js
const s = `Hello, ${name}`
console.log(s.length)
console.log(s.toUpperCase())
```

Numbers & precision
- JS numbers are IEEE-754 doubles. Watch floating point issues.
- Use `Number.isFinite()`, `Number.isNaN()`; for precise decimals use libraries.

Arrays

```js
const arr = [1, 2, 3]
arr.push(4)
arr.map(x => x * 2)
```

Objects

```js
const user = { name: 'Alice', active: true }
user.email = 'alice@example.com'
```

---

**Control Flow & Data Structures**

Conditionals

```js
if (age >= 18) {
  console.log('adult')
} else {
  console.log('minor')
}

const status = age >= 18 ? 'adult' : 'minor'
```

Loops

```js
for (let i = 0; i < 5; i++) console.log(i)
for (const item of arr) console.log(item)
for (const key in user) console.log(key, user[key])
```

Common data structures
- Array methods: `map`, `filter`, `reduce`, `find`, `some`, `every`, `flatMap`
- Sets and Maps: `new Set()`, `new Map()` for unique items and key-value stores with non-string keys.

Example — unique words:

```js
const words = ['apple','orange','apple']
const unique = [...new Set(words)]
```

---

**Functions & Scope**

Function declarations and expressions

```js
function add(a, b) { return a + b }
const mult = (a, b) => a * b
```

Parameters and defaults

```js
function greet(name = 'stranger') {
  return `Hello, ${name}`
}
```

Rest & spread

```js
function sum(...nums) { return nums.reduce((s, n) => s + n, 0) }
const a = [1,2]
const b = [...a, 3]
```

Scope & closures
- Functions form closures, capturing surrounding variables.

```js
function makeCounter() {
  let count = 0
  return () => ++count
}
const c = makeCounter(); c(); // 1
```

Hoisting
- Function declarations are hoisted; `let`/`const` are not.

This section is critical: understand closures, lexical scope, and function context.

---

**Objects & Prototypes**

Objects

```js
const obj = { a: 1 }
Object.assign(obj, { b: 2 })
```

Prototypes and inheritance
- Every object has a prototype. Use `Object.create()` or `class` syntax.

```js
class Person {
  constructor(name) { this.name = name }
  greet() { return `Hi, I'm ${this.name}` }
}
const p = new Person('Sam')
```

Prototype-based behavior is the under-the-hood model behind `class`.

Object utilities
- `Object.keys`, `Object.values`, `Object.entries`, `Object.freeze`, `Object.seal`

---

**Asynchronous JavaScript**

Callbacks

```js
setTimeout(() => console.log('later'), 1000)
```

Promises

```js
const p = new Promise((resolve, reject) => {
  // async action
  setTimeout(() => resolve(42), 500)
})
p.then(value => console.log(value)).catch(err => console.error(err))
```

Async/await

```js
async function getData() {
  try {
    const res = await fetch('/api/data')
    const json = await res.json()
    return json
  } catch (err) {
    console.error(err)
  }
}
```

Event loop explained (brief)
- Microtasks (Promises) vs macrotasks (setTimeout). Promises run before the next macrotask.

Concurrency patterns
- Parallel vs sequential `await`s, `Promise.all`, `Promise.race`

Errors and cancellation
- Use `AbortController` for cancellable fetch requests; handle promise rejections.

---

**DOM & Browser APIs**

Selecting elements

```js
const el = document.querySelector('#id')
const buttons = document.querySelectorAll('.btn')
```

Event handling

```js
el.addEventListener('click', event => {
  console.log('clicked', event.target)
})
```

Manipulating DOM

```js
const p = document.createElement('p')
p.textContent = 'Hello'
document.body.appendChild(p)
```

Fetch API

```js
fetch('/api/items')
  .then(r => r.json())
  .then(data => console.log(data))
```

LocalStorage & sessions

```js
localStorage.setItem('token', 'abc')
const t = localStorage.getItem('token')
```

Other useful APIs: `History`, `Location`, `IntersectionObserver`, `WebSocket`, `ServiceWorker` (for PWA), `Canvas`, `Web Audio`.

---

**Modules, Tooling & Build Systems**

Modules
- Browser ES modules: `import` / `export`.

```js
// lib.js
export function sum(a,b){return a+b}

// main.js
import { sum } from './lib.js'
```

Node.js modules: CommonJS (`require`) vs ESM (`import`) — prefer ESM for modern code.

Package managers & bundlers
- `npm` / `pnpm` / `yarn`
- Bundlers: Webpack, Rollup, Vite — Vite is recommended for modern apps.

Transpilation & polyfills
- Babel, core-js for older browsers.

Linters & formatters
- ESLint and Prettier. Configure rules to maintain code quality.

---

**Testing & Debugging**

Debugging
- Browser DevTools: breakpoints, step-through, watch expressions.
- Node.js debugging with `node --inspect` and VS Code.

Testing frameworks
- Jest (unit tests), Mocha + Chai, Playwright or Cypress (end-to-end).

Example unit test (Jest):

```js
// sum.js
export const sum = (a,b) => a+b

// sum.test.js
import { sum } from './sum'
test('adds numbers', () => {
  expect(sum(1,2)).toBe(3)
})
```

Test coverage and CI
- Use `nyc` or built-in tools; run tests in CI (GitHub Actions).

---

**Advanced Topics**

Closures deep dive
- Use-cases: data privacy, factory functions, memoization.

Performance & memory
- Profiling in DevTools, avoid memory leaks (dangling timers, detached DOM references).

Event loop & concurrency model (detailed)
- Call stack → microtask queue → macrotask queue. `await` yields to microtasks.

Generators and iterators

```js
function* gen(){
  yield 1
  yield 2
}
const g = gen(); g.next() // {value:1, done:false}
```

Symbols and meta-programming
- Symbols as unique keys, `Symbol.iterator`, `Reflect`, `Proxy` for traps.

Proxies

```js
const p = new Proxy({}, { get(target, prop){
  console.log('access', prop)
  return target[prop]
}})
p.x
```

Functional programming patterns
- Immutability, pure functions, currying, composition.

Design patterns
- Module, Observer, Factory, Singleton (used carefully), Command.

Type systems & TypeScript
- TypeScript provides static types on top of JS; recommended for medium+ codebases.

Meta-programming & decorators
- Experimental decorators in some toolchains; use with caution.

---

**Security, Performance & Best Practices**

Security
- Avoid XSS: escape user content, use `textContent` instead of `innerHTML`.
- Use CSP headers, sanitize HTML, validate input on server.
- Avoid exposing secrets in frontend.

Performance
- Minify and bundle for production; lazy-load modules; use HTTP caching.
- Debounce/throttle events; use requestAnimationFrame for animation.

Best practices
- Use `const` by default; prefer small, testable functions; document APIs; write tests; prefer expressive naming.

---

**Exercises (selected)**

1) Beginner: Write a function `isPalindrome(str)` that returns `true` if `str` is palindrome ignoring case and non-alphanumeric characters.

2) Intermediate: Implement `deepClone(obj)` to create a deep copy (handle arrays, plain objects, primitives).

3) Advanced: Implement a small promise pool function `promisePool(tasks, n)` that runs at most `n` promises concurrently.

Solutions are provided at the end of this file.

---

**Resources**

- MDN Web Docs — JavaScript: https://developer.mozilla.org/en-US/docs/Web/JavaScript
- You Don't Know JS (book series) — deep dives
- Node.js docs — https://nodejs.org/en/docs/
- ES specification: https://tc39.es/ecma262/

---

**Exercise Solutions (brief)**

1) `isPalindrome`:

```js
function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '')
  return cleaned === cleaned.split('').reverse().join('')
}
```

2) `deepClone` (simple version):

```js
function deepClone(x) {
  if (x === null || typeof x !== 'object') return x
  if (Array.isArray(x)) return x.map(deepClone)
  const out = {}
  for (const [k, v] of Object.entries(x)) out[k] = deepClone(v)
  return out
}
```

Note: This handles plain objects and arrays. For Dates, RegExps, Maps, Sets, and circular refs, you'd extend logic.

3) `promisePool`:

```js
async function promisePool(tasks, n) {
  const results = []
  const executing = new Set()

  for (const task of tasks) {
    const p = Promise.resolve().then(() => task())
    results.push(p)
    executing.add(p)
    const cleanup = () => executing.delete(p)
    p.then(cleanup, cleanup)
    if (executing.size >= n) await Promise.race(executing)
  }
  return Promise.all(results)
}
```

---

**Next steps**
- Try building a small project: Todo app with plain JS, then port to a framework.
- Learn TypeScript for safer, large-scale code.
- Start writing tests and using a build tool like Vite.

---

If you'd like, I can:
- Split this into a multi-file course with examples per folder.
- Add runnable sandboxes and starter projects (browser + Node).
- Create printable PDF or slides from this content.

Happy coding!
