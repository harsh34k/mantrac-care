// import { Router } from "express";
// import { createNewTask, deleteNewTask, getallTasks, updateNewTask } from "../controllers/tasks.controller.js"

// const router = Router();

// router.route("/").get(getallTasks);
// router.route("/").post(createNewTask);
// router.route("/:id").patch(updateNewTask);
// router.route("/:id").delete(deleteNewTask);

// export default router;



//sql



import express from "express";
import pool from "../db/index.js";

const router = express.Router();

// CREATE task
router.post("/", async (req, res) => {
    const { title, description } = req.body;
    const result = await pool.query(
        "INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *",
        [title, description]
    );
    res.json(result.rows[0]);
});

// READ all tasks
router.get("/", async (req, res) => {
    const result = await pool.query("SELECT * FROM tasks ORDER BY created_at DESC");
    res.json(result.rows);
});

// UPDATE task
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { title, description, is_completed } = req.body;
    const result = await pool.query(
        "UPDATE tasks SET title=$1, description=$2, is_completed=$3 WHERE id=$4 RETURNING *",
        [title, description, is_completed, id]
    );
    res.json(result.rows[0]);
});

// DELETE task
router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    await pool.query("DELETE FROM tasks WHERE id=$1", [id]);
    res.json({ message: "Task deleted" });
});

export default router;
































// import express from "express";
// import pool from "../db.js";

// const router = express.Router();

// /**
//  * 1. CREATE (INSERT)
//  */
// router.post("/", async (req, res) => {
//     const { name, age, city } = req.body;
//     try {
//         const result = await pool.query(
//             "INSERT INTO users (name, age, city) VALUES ($1, $2, $3) RETURNING *",
//             [name, age, city]
//         );
//         res.json(result.rows[0]);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /**
//  * 2. READ (SELECT with WHERE, ORDER BY, LIMIT)
//  */
// router.get("/", async (req, res) => {
//     const { city, limit } = req.query;
//     try {
//         const result = await pool.query(
//             `SELECT * FROM users
//        ${city ? "WHERE city = $1" : ""}
//        ORDER BY age DESC
//        LIMIT ${limit || 10}`,
//             city ? [city] : []
//         );
//         res.json(result.rows);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /**
//  * 3. UPDATE
//  */
// router.patch("/:id", async (req, res) => {
//     const { id } = req.params;
//     const { name, age, city } = req.body;
//     try {
//         const result = await pool.query(
//             "UPDATE users SET name = $1, age = $2, city = $3 WHERE id = $4 RETURNING *",
//             [name, age, city, id]
//         );
//         res.json(result.rows[0]);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /**
//  * 4. DELETE
//  */
// router.delete("/:id", async (req, res) => {
//     const { id } = req.params;
//     try {
//         await pool.query("DELETE FROM users WHERE id = $1", [id]);
//         res.json({ message: "User deleted" });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /**
//  * 5. JOIN Example (Users with Orders)
//  */
// router.get("/with-orders", async (req, res) => {
//     try {
//         const result = await pool.query(`
//       SELECT users.name, orders.product, orders.amount
//       FROM users
//       INNER JOIN orders ON users.id = orders.user_id
//     `);
//         res.json(result.rows);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /**
//  * 6. Aggregation Example (COUNT, SUM, GROUP BY)
//  */
// router.get("/stats", async (req, res) => {
//     try {
//         const result = await pool.query(`
//       SELECT city, COUNT(*) AS total_users, AVG(age) AS avg_age
//       FROM users
//       GROUP BY city
//       ORDER BY total_users DESC
//     `);
//         res.json(result.rows);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /**
//  * 7. Transaction Example
//  */
// router.post("/transfer", async (req, res) => {
//     const client = await pool.connect();
//     const { fromUser, toUser, amount } = req.body;

//     try {
//         await client.query("BEGIN");

//         await client.query(
//             "UPDATE accounts SET balance = balance - $1 WHERE user_id = $2",
//             [amount, fromUser]
//         );

//         await client.query(
//             "UPDATE accounts SET balance = balance + $1 WHERE user_id = $2",
//             [amount, toUser]
//         );

//         await client.query("COMMIT");
//         res.json({ message: "Transfer successful" });
//     } catch (err) {
//         await client.query("ROLLBACK");
//         res.status(500).json({ error: "Transaction failed: " + err.message });
//     } finally {
//         client.release();
//     }
// });

// export default router;
