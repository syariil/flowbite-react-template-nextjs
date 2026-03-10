import { pools } from "@/lib/conncection";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const date = searchParams.get("dateActivity");
    const shift = searchParams.get("shift");

    const page = Number(searchParams.get("page")) || 0;
    const limit = Number(searchParams.get("limit")) || 0;

    const usePagination = page > 0 && limit > 0;

    const offset = usePagination ? (page - 1) * limit : 0;

    // ===============================
    // QUERY FILTER
    // ===============================

    if (date && shift) {
      let query = `
        SELECT id, nameChecker, nameDriver, dumpingPoint, unitCode, entryTime
        FROM barging
        WHERE confirmStatus = 0
        AND dateActivity = ?
        AND shift = ?
        ORDER BY entryTime ASC
      `;

      const params = [date, shift];

      if (usePagination) {
        query += ` LIMIT ? OFFSET ?`;
        params.push(limit, offset);
      }

      const [rows] = await pools.execute(query, params);

      // total data tanpa limit
      const [count] = await pools.execute(
        `SELECT COUNT(*) as total
         FROM barging
         WHERE confirmStatus = 0
         AND dateActivity = ?
         AND shift = ?`,
        [date, shift],
      );

      return Response.json({
        success: true,
        data: rows,
        total: count[0].total,
        page: usePagination ? page : null,
        limit: usePagination ? limit : null,
      });
    }

    // ===============================
    // TANPA FILTER
    // ===============================

    let query = `
  SELECT *
  FROM barging where confirmStatus = 1
  ORDER BY dateActivity DESC, entryTime DESC
`;

    if (usePagination) {
      query += ` LIMIT ${limit} OFFSET ${offset}`;

      const [rows] = await pools.query(query);

      const [count] = await pools.query(
        `SELECT COUNT(*) as total FROM barging`,
      );

      return Response.json({
        success: true,
        data: rows,
        total: count[0].total,
        page,
        limit,
      });
    }

    // jika tidak pakai pagination
    const [rows] = await pools.query(query);

    const [count] = await pools.query(`SELECT COUNT(*) as total FROM barging`);

    return Response.json({
      success: true,
      data: rows,
      total: count[0].total,
      page: null,
      limit: null,
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();

    if (!Array.isArray(data) || data.length === 0) {
      return Response.json({
        success: false,
        message: "Data kosong atau bukan array",
      });
    }

    // 🔥 format semua data dulu
    const values = data.map((item) => {
      const formattedEntryTime = new Date(item.entryTime)
        .toISOString()
        .slice(0, 19)
        .replace("T", " ");

      return [
        item.nameChecker, // perbaikan typo
        item.dateActivity,
        item.shift,
        item.nameDriver,
        item.unitCode,
        item.dumpingPoint,
        formattedEntryTime,
      ];
    });

    // 🚀 BULK INSERT
    await pools.query(
      `INSERT INTO barging
      (nameChecker, dateActivity, shift, nameDriver, unitCode, dumpingPoint, entryTime)
      VALUES ?`,
      [values],
    );

    return Response.json({
      success: true,
      message: `${values.length} data berhasil disimpan`,
    });
  } catch (error) {
    console.log("POST Error:", error);

    return Response.json({
      success: false,
      message: "Gagal menyimpan data",
      error: error.message,
    });
  }
}
