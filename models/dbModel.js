import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    StudentID: Number,
    StudentName:String,
    Course:String,
    Marks:Number,
    Attendence:String

})
  const Student = mongoose.models.Student || mongoose.model("Student",studentSchema)
   export default Student;

