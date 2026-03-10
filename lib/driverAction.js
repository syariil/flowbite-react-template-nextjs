import { db } from "./db";

export async function addDriver(driver) {
  const timestamp = Date.now();

  const id = await db.driver.add({
    ...driver,
    updated_at: timestamp,
  });

  return id;
}

export async function getAllDrivers() {
  return await db.driver.toArray();
}
