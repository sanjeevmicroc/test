import { NextRequest, NextResponse } from "next/server";
import { db } from "mysqlconnet";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      id,
      action,
      attended_on,
      completed_on,
      completed_by,
      repaired_details,
    } = body;

    // Format date as YYYYMMDDHHMMSS
    const formatDateTime = (dateStr: string) => {
      if (!dateStr) return '';
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      return `${year}${month}${day}${hours}${minutes}${seconds}`;
    };

    // Format date as YYYYMMDD for Created_On
    const formatDate = (dateStr: string) => {
      if (!dateStr) return '';
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}${month}${day}`;
    };

    if (action === 'under_repair') {
      // Update for Under Repair button
      const attendedDate = formatDate(attended_on);
      const updatedOn = formatDateTime(new Date().toISOString());

      await db.execute(
        `UPDATE maint_request
         SET Created_On = ?,
             Flag = 1,
             Repaired_By = '',
             Repaired_On = '',
             Updated_on = ?,
             Under_Repair = 'Y'
         WHERE Id = ?`,
        [attendedDate, updatedOn, id]
      );

      return NextResponse.json({ success: true });
    }

    if (action === 'completed') {
      // Update for Completed button
      const attendedDate = formatDate(attended_on);
      const completedDate = formatDate(completed_on);
      const updatedOn = formatDateTime(new Date().toISOString());

      await db.execute(
        `UPDATE maint_request
         SET Created_On = ?,
             Repaired_On = ?,
             Repaired_By = ?,
             Flag = 2,
             Updated_on = ?,
             Under_Repair = 'N',
             Repaired_Details = ?
         WHERE Id = ?`,
        [attendedDate, completedDate, completed_by, updatedOn, repaired_details, id]
      );

      return NextResponse.json({ success: true });
    }

    // Default update (for backwards compatibility)
    const { status, comments, approved_by, repaired_by } = body;

    await db.execute(
      `UPDATE maintenance_request
       SET Status = ?, Comments = ?, Repaired_Details = ?,
           Approved_By = ?, Repaired_By = ?
       WHERE Id = ?`,
      [status, comments, repaired_details, approved_by, repaired_by, id]
    );

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Database error:", error);
    return NextResponse.json(
      { success: false, error: error.message || String(error) },
      { status: 500 }
    );
  }
}