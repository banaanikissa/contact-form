import { createClient } from "@libsql/client";

const client = createClient({ url: "file:src/data/forms.db" });
const result = await client.execute("SELECT * FROM contact");
console.table(result.rows);
client.close();
