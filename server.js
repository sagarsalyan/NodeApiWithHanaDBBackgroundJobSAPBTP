const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

const { v4: uuidv4 } = require("uuid");
const { getConnection, prepareAndExec  } = require("./db");



app.use(express.json());   // MUST be here




// ---------------------------------------------------------------------
// ROUTE 1 – Submit job
// ---------------------------------------------------------------------
app.post("/api/submit", async (req, res) => {
  const { name } = req.body;

  if (!name)
    return res.status(400).json({ error: "Name is required" });

  const id = uuidv4();

  // Insert PENDING
  const conn = getConnection();
  const insertSQL = `
      INSERT INTO "EEBCCD3B4A1E4A4B835B404E3671B756"."TASKS" (ID, NAME, STATUS)
      VALUES (?, ?, 'PENDING')
    `;

  await prepareAndExec(conn, insertSQL, [id, name]);
  conn.disconnect();

  // Respond instantly
  res.json({ id, message: "Job accepted and scheduled." });

  // Background job
  setTimeout(async () => {
    const conn2 = getConnection();

    const updateSQL = `
      UPDATE "EEBCCD3B4A1E4A4B835B404E3671B756"."TASKS"
      SET STATUS = 'DONE', RESULT = ?
      WHERE ID = ?
    `;

    const result = `Completed processing for ${name}`;

    await prepareAndExec(conn2, updateSQL, [result, id]);
    conn2.disconnect();
  }, 15000);
});

// ---------------------------------------------------------------------
// ROUTE 2 – Check status
// ---------------------------------------------------------------------
app.get("/api/status/:id", async (req, res) => {
  const { id } = req.params;

  const conn = getConnection();
  const sql = `
    SELECT ID, NAME, STATUS, RESULT
    FROM "EEBCCD3B4A1E4A4B835B404E3671B756"."TASKS"
    WHERE ID = ?
  `;

  const rows = await prepareAndExec(conn, sql, [id]);
  conn.disconnect();

  if (!rows || rows.length === 0) {
    return res.status(404).json({ error: "ID not found" });
  }

  res.json(rows[0]);
});




app.get("/", (req, res) => {
  res.send("Running!!");
});

// POST route that accepts an object
app.post("/processjob", (req, res) => {
    const body = req.body;

    console.log("Received object:", body);

    res.json({
        message: "Object received successfully",
        received: body
    });
});


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});