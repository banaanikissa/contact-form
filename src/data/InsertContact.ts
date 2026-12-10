"use server";

import { createClient, type Client } from "@libsql/client";
import { redirect } from "next/navigation";
import type { Contact } from "./schema";

export async function insertContact(formData: FormData) {
  const { name, email, reason, notes } = Object.fromEntries(
    formData,
  ) as Contact;
  let client: Client | undefined;
  let ok = true;
  try {
    client = createClient({
      url: process.env.DB_URL ?? "",
    });
    await client.execute({
      sql: "INSERT INTO contact(name, email, reason, notes) VALUES (?, ?, ?, ?)",
      args: [name, email, reason, notes],
    });
  } catch (error) {
    console.error("insertContact failed", error);
    ok = false;
  }
  client?.close();
  if (ok) {
    redirect(`/thanks?name=${encodeURIComponent(name)}`);
  }
}
