import { pools } from "@/lib/conncection";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const date = searchParams.get("date");
    const shift = searchParams.get("shift");

    // SUMMARY
    const [summary] = await pools.query(
      `SELECT 
      COUNT(*) as totalVessel,
      SUM(COALESCE(tonnage,0)) as totalTonnage,
      COUNT(DISTINCT unitCode) as unitRunning,
      GROUP_CONCAT(DISTINCT unitCode ORDER BY unitCode) as units
      FROM barging
      WHERE dateActivity = ?
      AND shift = ?
      AND confirmStatus = 1`,
      [date, shift],
    );

    // DRIVER PRODUCTIVITY
    const [drivers] = await pools.query(
      `SELECT
      nameChecker as driver,
      HOUR(entryTime) as hour,
      COUNT(*) as vessel
      FROM barging
      WHERE dateActivity = ?
      AND shift = ?
      AND confirmStatus = 1
      GROUP BY nameChecker, hour
      ORDER BY nameChecker, hour`,
      [date, shift],
    );

    return Response.json({
      ...summary[0],
      units: summary[0].units ? summary[0].units.split(",") : [],
      driverProductivity: drivers,
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
