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
    // QUERY DENGAN FILTER date & shift
    // ===============================
    if (date && shift) {
      let query = `
        SELECT id, nameChecker, nameDriver, unitCode,
               loadingPoint, dumpingPoint, unitLoading,
               material, entryTime, dateActivity, shift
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
    // TANPA FILTER — semua data confirmed
    // ===============================
    let query = `
      SELECT *
      FROM barging
      WHERE confirmStatus = 1
      ORDER BY dateActivity DESC, entryTime DESC
    `;

    if (usePagination) {
      query += ` LIMIT ${limit} OFFSET ${offset}`;
    }

    const [rows] = await pools.query(query);
    const [count] = await pools.query(`SELECT COUNT(*) as total FROM barging`);

    return Response.json({
      success: true,
      data: rows,
      total: count[0].total,
      page: usePagination ? page : null,
      limit: usePagination ? limit : null,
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

    // ✅ Validasi field wajib per item
    for (const item of data) {
      if (
        !item.nameChecker ||
        !item.dateActivity ||
        !item.shift ||
        !item.nameDriver ||
        !item.unitCode ||
        !item.entryTime
      ) {
        return Response.json({
          success: false,
          message: `Data tidak lengkap: ${JSON.stringify(item)}`,
        });
      }
    }

    // ✅ Format & mapping semua data
    const values = data.map((item) => {
      // dateActivity sudah dalam format "yyyy-MM-dd" dari Flutter
      // tidak perlu konversi lagi
      const dateFormatted = item.dateActivity;

      // entryTime sudah dalam format "HH:mm:ss" dari Flutter (_formatTime)
      // tidak perlu tambah :00 lagi
      const timeFormatted = item.entryTime;

      return [
        item.nameChecker, // nameChecker
        dateFormatted, // dateActivity (DATE)
        item.shift, // shift
        item.nameDriver, // nameDriver
        item.unitCode, // unitCode
        item.loadingPoint ?? null, // loadingPoint
        item.dumpingPoint ?? null, // dumpingPoint
        item.unitLoading ?? null, // unitLoading
        item.unitDumping ?? null, // ✅ unitDumping
        item.material ?? null, // material
        timeFormatted, // entryTime (TIME)
      ];
    });

    // 🚀 BULK INSERT
    await pools.query(
      `INSERT INTO barging
        (nameChecker, dateActivity, shift, nameDriver, unitCode,
         loadingPoint, dumpingPoint, unitLoading, unitDumping, material, entryTime)
       VALUES ?`,
      [values],
    );

    return Response.json({
      success: true,
      message: `${values.length} data berhasil disimpan`,
    });
  } catch (error) {
    console.error("POST Error:", error);
    return Response.json({
      success: false,
      message: "Gagal menyimpan data",
      error: error.message,
    });
  }
}
