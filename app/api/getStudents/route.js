
import { connectionDb } from "../../../dbConfig/dbConfig";
import Student from "../../../models/dbModel.js"
import { NextResponse } from "next/server";


export async function GET(request){
    try {
         await connectionDb()
         const students = await Student.find();
         
         return NextResponse.json({
            success:true,
            students,
         })
        
        } catch (error) {
            console.log(error);
         return NextResponse.json(
            {error:error.message},
            {status:500}
         )
    }
}