# TypeScript Interview Questions & Answers

## 1. What is TypeScript?

**Answer:**
TypeScript is a superset of JavaScript that adds static type checking. It helps developers catch errors during development and write more maintainable code.

```ts
const name: string = "Jahid";
```

---

## 2. What is Type Annotation?

**Answer:**
Type Annotation is the process of explicitly defining the type of a variable, function parameter, or return value.

```ts
const age: number = 25;
const isStudent: boolean = true;
```

---

## 3. What are Primitive Data Types in TypeScript?

**Answer:**
Common primitive data types are:

* `string`
* `number`
* `boolean`
* `null`
* `undefined`
* `bigint`
* `symbol`

### Example

```ts
const companyName: string = "Rise Together";
const yearNow: number = 2026;
const isProfessional: boolean = true;
```

---

## 4. How do you define an Array type in TypeScript?

**Answer:**
You can define the type of elements that an array can store.

```ts
const players: string[] = ["Messi", "Ronaldo"];
const scores: number[] = [1, 2, 3];
```

This ensures that only values of the specified type can be added to the array.

---

## 5. What is the purpose of the `readonly` keyword?

**Answer:**
The `readonly` keyword prevents a property from being modified after it has been assigned.

```ts
interface User {
  readonly email: string;
}

user.email = "new@email.com"; // Error
```

---

## 6. What is an Optional Property?

**Answer:**
An optional property may or may not exist in an object. It is defined using the `?` symbol.

```ts
interface User {
  name: string;
  nid?: string;
}

const user: User = {
  name: "Jahid",
};
```

The object is valid even without the `nid` property.

---

## 7. What is a Type Alias?

**Answer:**
A Type Alias allows you to create a custom type using the `type` keyword.

```ts
type Player = {
  name: string;
  age: number;
  hasWonWorldCup: boolean;
};
```

### Usage

```ts
const messi: Player = {
  name: "Messi",
  age: 39,
  hasWonWorldCup: true,
};
```

---

## 8. What is an Interface?

**Answer:**
An Interface is used to define the structure of an object.

```ts
interface User {
  name: string;
  id: string;
}
```

### Usage

```ts
const user: User = {
  name: "Jahid",
  id: "101",
};
```

---

## 9. What does the `extends` keyword do?

**Answer:**
The `extends` keyword allows one interface to inherit properties from another interface.

```ts
interface User {
  name: string;
}

interface Student extends User {
  cgpa: number;
}
```

Now `Student` contains both `name` and `cgpa`.

```ts
const student: Student = {
  name: "Jahid",
  cgpa: 3.8,
};
```

---

## 10. What are Generics?

**Answer:**
Generics allow you to write reusable and type-safe code that works with different data types.

```ts
const getValue = <T>(value: T): T => {
  return value;
};
```

### Usage

```ts
getValue("Hello");
getValue(100);
getValue(true);
```

The same function can work with strings, numbers, booleans, and many other types.