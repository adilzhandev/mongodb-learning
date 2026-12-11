<div align="center">

# 🍃 MongoDB Learning

**Documents, queries, indexes and aggregations — practiced on a real dataset.**

![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

![Progress](https://img.shields.io/badge/progress-1%2F8-2DA44E?style=flat-square)

</div>

---

## 🎯 Goal

My personal learning log. Every topic gets its own folder with small, runnable examples and notes
in my own words. I tick a topic off only when I can explain it and build something with it.

## 🚀 Run the first example

Requires **Docker**. Start MongoDB and open a shell:

```bash
docker compose up -d
docker compose exec mongo mongosh learning /scripts/01-crud/crud.js
```

Or connect with MongoDB Compass to `mongodb://localhost:27017`.

## 🗺 Roadmap

| # | Topic | What I build | Status |
| --- | --- | --- | --- |
| 01 | CRUD | insertOne/Many, find, updateOne, deleteOne | ⬜ |
| 02 | Query operators | $gt, $in, $regex, $elemMatch, projections | ⬜ |
| 03 | Data modeling | Embedding vs referencing, one-to-many | ⬜ |
| 04 | Indexes | Single, compound, explain() and query plans | ⬜ |
| 05 | Aggregation | $match, $group, $sort, $lookup, $unwind | ⬜ |
| 06 | Validation | JSON Schema validation on a collection | ⬜ |
| 07 | Transactions | Multi-document transactions on a replica set | ⬜ |
| 08 | From code | Use MongoDB from Java (Spring Data) and Node.js | ⬜ |

Status: ⬜ not started · 🟨 in progress · ✅ done

## 📁 How each topic folder looks

```text
NN-topic/
├── README.md     notes: key ideas, gotchas, questions
└── ...           code that runs
```

## 📚 Resources

- [MongoDB manual](https://www.mongodb.com/docs/manual/)
- [MongoDB University — free courses](https://learn.mongodb.com/)
- [mongosh reference](https://www.mongodb.com/docs/mongodb-shell/)

## 👤 Author

<img src="https://github.com/adilzhandev.png" width="40" align="left">

**[Adilzhan Kuandykov](https://github.com/adilzhandev)** · Astana IT University
