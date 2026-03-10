import Dexie from "dexie";

export const db = new Dexie("checkerDB");

db.version(1).stores({
  configC:
    "id, nameChecker, dateActivity, shift, gate1, gate2, gate3, gate4, updated_at",

  driver: "++id, nameDriver, unitCode, created_at, updated_at",

  entryTime: "++id, dtiverId, entryTime, syncStatus, updated_at",
});

db.version(2)
  .stores({
    configC:
      "id, nameChecker, dateActivity, shift, gate1, gate2, gate3, gate4, updated_at",

    driver: "++id, nameDriver, unitCode, created_at, updated_at",

    entryTime:
      "++id, driverId, entryTime, dumping_point, syncStatus, updated_at",
  })
  .upgrade(async (tx) => {
    await tx
      .table("entryTime")
      .toCollection()
      .modify((item) => {
        // perbaiki typo
        item.driverId = item.dtiverId;

        // hapus field lama
        delete item.dtiverId;

        // tambah field baru default
        item.dumping_point = item.dumping_point ?? null;
      });
  });
