import { pools } from "@/lib/conncection";

export async function PUT(request) {
  try {
    const body = await request.json();
    const {
      loadingPoint,
      unitLoading,
      driverName,
      unitCode,
      dateActivity,
      tonnage,
      shift,
      mode,
    } = body;

    if (mode === "single") {
      await pools.execute(
        `UPDATE barging
         SET confirmStatus = 1,
         loadingPoint = ?,
         unitLoading = ?,
         tonnage = ?
         WHERE nameDriver = ?
         AND unitCode = ?
         AND dateActivity = ?
         AND shift = ?
         AND confirmStatus = 0`,
        [
          loadingPoint,
          unitLoading,
          tonnage,
          driverName,
          unitCode,
          dateActivity,
          shift,
        ],
      );
    }

    if (mode === "all") {
      await pools.execute(
        `UPDATE barging
         SET confirmStatus = 1
         WHERE dateActivity = ?
         AND shift = ?
         AND confirmStatus = 0`,
        [dateActivity, shift],
      );
    }

    return Response.json({
      success: true,
      message: "Confirm success",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
