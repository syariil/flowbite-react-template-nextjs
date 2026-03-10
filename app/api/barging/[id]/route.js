import { pools } from "@/lib/conncection";

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    const { id } = await params;

    const {
      nameDriver,
      unitCode,
      entryTime,
      dateActivity,
      loadingPoint,
      unitLoading,
      tonnage,
      shift,
      dumpingPoint,
    } = body;

    const dateFromated = new Date(dateActivity).toISOString().split("T")[0];

    await pools.execute(
      `UPDATE barging 
       SET 
        nameDriver = ?,
        unitCode = ?,
        entryTime = ?,
        dateActivity = ?,
        loadingPoint = ?,
        unitLoading = ?,
        tonnage = ?,
        shift = ?,
        dumpingPoint = ?
       WHERE id = ?`,
      [
        nameDriver,
        unitCode,
        entryTime,
        dateFromated,
        loadingPoint,
        unitLoading,
        tonnage,
        shift,
        dumpingPoint,
        id,
      ],
    );

    return Response.json({
      success: true,
      message: "Data updated",
    });
  } catch (error) {
    console.log("error: ", error.message);
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;

    await pools.execute(`DELETE FROM barging WHERE id = ?`, [id]);

    return Response.json({
      success: true,
      message: "Data deleted",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
