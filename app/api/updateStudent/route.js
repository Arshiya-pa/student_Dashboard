

import { connectionDb } from "../../../dbConfig/dbConfig";
import Student from "../../../models/dbModel.js"
import { NextResponse } from "next/server";


export async function PUT(req) {
  try {
      await connectionDb()
      const { searchParams } = new URL(req.url);
      const id = searchParams.get("id");
    
      const body = await req.json();
    
      const updatedStudent = await Student.findByIdAndUpdate(
        id,
        body,
        { new: true }
      );

      return Response.json({
        success: true,
       student: updatedStudent,
      });
}
    catch (error) {
            console.log(error);
         return NextResponse.json(
            {error:error.message},
            {status:500}
          )
        }
  
}