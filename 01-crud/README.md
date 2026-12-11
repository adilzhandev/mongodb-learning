# 01 · CRUD

- A document is JSON-like (BSON); fields can be arrays and nested objects.
- `find(filter, projection)` — projection `{ _id: 0, name: 1 }` picks fields.
- Update operators: `$set`, `$inc`, `$push`, `$pull`.

## Exercises
- [ ] Find students with any score above 90 (`$gt` on an array field).
- [ ] Add a field `active: true` to every student with `updateMany`.
