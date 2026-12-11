// Topic 01: CRUD. Run: docker compose exec mongo mongosh learning /scripts/01-crud/crud.js
db.students.drop();

db.students.insertMany([
  { name: "Aruzhan", group: "SE-2526", scores: [95, 88], city: "Astana" },
  { name: "Daniyar", group: "SE-2526", scores: [72, 81], city: "Almaty" },
  { name: "Madina",  group: "SE-2527", scores: [64, 70], city: "Astana" }
]);

print("All students from Astana:");
printjson(db.students.find({ city: "Astana" }, { _id: 0, name: 1, group: 1 }).toArray());

db.students.updateOne({ name: "Madina" }, { $push: { scores: 90 } });
print("Madina after update:");
printjson(db.students.findOne({ name: "Madina" }, { _id: 0, name: 1, scores: 1 }));

db.students.deleteOne({ name: "Daniyar" });
print("Students left: " + db.students.countDocuments());
