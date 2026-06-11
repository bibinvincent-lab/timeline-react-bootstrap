const mysql = require("mysql2/promise");
const data = require("/home/kba/Documents/Projects/timeline-react-bootstrap/src/data/timeline.json");
async function main() {
  const conn = await mysql.createConnection({
    host: "localhost",
    user: "kba",
    password: "kba123",
    database: "timeline_app",
  });

  for (const item of data) {
    await conn.execute(
      `
      INSERT INTO timeline
      (
        id,
        slug,
        title,
        subtitle,
        date,
        category,
        status,
        description,
        overview,
        story
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        item.id,
        item.slug,
        item.title,
        item.subtitle,
        item.date,
        item.category,
        item.status,
        item.description,
        item.overview,
        item.story,
      ]
    );
  }

  console.log("Import completed");
  await conn.end();
}

main().catch(console.error);