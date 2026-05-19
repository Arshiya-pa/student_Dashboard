
import { connectionDb } from "../../../dbConfig/dbConfig";
import Student from "../../../models/dbModel.js"
import { NextResponse } from "next/server";


export async function POST(request){
    try {
         await connectionDb()
         const{StudentID,StudentName,Course,Marks,Attendence} = await request.json()
         const studentData = await Student.findOne({StudentID})
         if(studentData){
            return NextResponse.json({
                message: "This ID is already exist"
            })
         }
       
          const newStudent = new Student({
             StudentID,
             StudentName,
             Course,
             Marks,
             Attendence})
             await newStudent.save()
             return NextResponse.json({message:"Student Registration completed"},{status:201})    
        
        } catch (error) {
            console.log(error);
         return NextResponse.json(
            {error:error.message},
            {status:500}
         )
    }
}