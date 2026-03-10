import { pools } from "@/lib/conncection";

export async function GET() {
  try {
    const [rows] = await pools.execute(`SELECT * FROM config_ccr WHERE id = 1`);

    if (rows.length === 0) {
      await pools.execute(`
        INSERT INTO config_ccr
        (id, dateActivity, shift, tonnage, planUnit, planVessel, planTonnage)
        VALUES (1, CURDATE(), 'DAY', 0, 0, 0, 0)
      `);

      const [newRows] = await pools.execute(
        `SELECT * FROM config_ccr WHERE id = 1`,
      );

      return Response.json({
        success: true,
        data: newRows[0],
      });
    }

    return Response.json({
      success: true,
      data: rows[0],
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    const { dateActivity, shift, tonnage, planUnit, planVessel, planTonnage } =
      body;

    await pools.execute(
      `UPDATE config_ccr
       SET dateActivity = ?,
           shift = ?,
           tonnage = ?,
           planUnit = ?,
           planVessel = ?,
           planTonnage = ?
       WHERE id = 1`,
      [dateActivity, shift, tonnage, planUnit, planVessel, planTonnage],
    );

    return Response.json({
      success: true,
      message: "Config updated",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
