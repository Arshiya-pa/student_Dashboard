import { connectionDb } from "../../../dbConfig/dbConfig";
import Student from "../../../models/dbModel.js"
import { NextResponse } from "next/server";


export async function DELETE(req) {

   try {
       await connectionDb()
       const { searchParams } = new URL(req.url);
       const id = searchParams.get("id");

       await Student.findByIdAndDelete(id);
       return NextResponse.json({
         success: true
       });

      } catch (error) {
           console.log(error);

       return NextResponse.json({
         success: false,
         message: error.message
      });

   }
}



