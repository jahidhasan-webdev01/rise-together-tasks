# TypeScript + Zod Interview Questions & Answers

## 1. What is `z.object()` in Zod?

**Answer:**
`z.object()` is used to define the structure of an object and validate its fields.

### Example

```ts
const PlayerSchema = z.object({
  name: z.string(),
  age: z.number(),
});
```

---

## 2. What is the purpose of `z.infer`?

**Answer:**
`z.infer` automatically generates a TypeScript type from a Zod schema. This helps keep validation rules and TypeScript types consistent.

### Example

```ts
type TPlayer = z.infer<typeof PlayerSchema>;
```

---

## 3. What is `safeParse()`?

**Answer:**
`safeParse()` validates data without throwing an error. It returns an object containing either the validated data or validation errors.

### Example

```ts
const result = PlayerSchema.safeParse(leomessi);
console.log(result);
```

### Benefit

* Prevents application crashes
* Makes error handling easier

---

## 4. Why is `refine()` used?

**Answer:**
`refine()` is used for custom validation logic that cannot be handled by built-in validators.

In this schema, it checks whether the password and confirm password fields match.

### Example

```ts
.refine((data) => data.password === data.confirmPassword, {
  message: "Password is not match!"
})
```

---

## 5. What does `z.enum()` do?

**Answer:**
`z.enum()` restricts a value to a predefined set of options.

### Example

```ts
position: z.enum([
  "Goalkeeper",
  "Defender",
  "Midfielder",
  "Forward"
]);
```

### Valid Values

* Goalkeeper
* Defender
* Midfielder
* Forward

Any other value will fail validation.
