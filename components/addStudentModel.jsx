"use client"
import React from 'react'
import { useState } from 'react'
import { useStudents } from "@/hooks/useStudents";


 const addStudentModel = () => {

   const { addStudent,getStudents } = useStudents();

   const [studentData,setStudentData] = useState({
      StudentID: "",
      StudentName: "",
      Course: "",
      Marks: "",
      Attendence: "",

   });

       const handleSubmit = async (e) => {
        e.preventDefault();
        await addStudent(studentData);
  
         setStudentData({
          StudentID: "",
          StudentName: "",
          Course: "",
          Marks: "",
          Attendence: "",
         
      });
       await getStudents();
   };

   return (

       <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-md p-6 "
    >
        
          <div className="bg-white rounded-2xl shadow-md p-6 w-full">
            <h1 className="text-3xl font-bold text-center text-[#5b1733] mb-8">ADD STUDENTS</h1>
              <div className="grid grid-cols-2 gap-5">
    
          {/* Student ID */}
              <div>
                <label className="font-semibold text-[#5b1733]">StudentID</label>
                <input type="number" className="w-full border border-black rounded-lg p-3 mt-2"
                value={studentData.StudentID} onChange={(e) => setStudentData({ ...studentData,
                 StudentID:e.target.value})}/>
              </div>

          {/* Student Name */}
             <div>
               <label className="font-semibold text-[#5b1733]">StudentName</label>
               <input type="text" className="w-full border border-black rounded-lg p-3 mt-2"
               value={studentData.StudentName} onChange={(e) => setStudentData({ ...studentData,
                StudentName:e.target.value})}/>
             </div>

           {/* Course */}
                <div>
                    <label className="font-semibold text-[#5b1733]">Course</label>
                    <select className="w-full border border-black rounded-lg p-3 mt-2"
                    value={studentData.Course} onChange={(e) => setStudentData({...studentData,Course:(e.target.value)})}>
                        <option>Select Course</option>
                        <option>Bharatanatyam</option>
                        <option>Mohiniyattam</option>
                        <option>Kuchipudi</option>
                        <option>Kathak</option>
                    </select>
                </div>

           {/* Marks */}
             <div>
               <label className="font-semibold text-[#5b1733]">Marks</label>
               <input type="number" className="w-full border border-black rounded-lg p-3 mt-2"
               value={studentData.Marks} onChange={(e) => setStudentData({ ...studentData,
                Marks:e.target.value})}/>
             </div>

           {/* Attendance */}
             <div className="col-span-2">
               <label className="font-semibold text-[#5b1733]">Attendence</label>
               <input type="text" className="w-full border border-black rounded-lg p-3 mt-2"
               value={studentData.Attendence} onChange={(e) => setStudentData({ ...studentData,
                Attendence:e.target.value})}/>
             </div>
             <div/>

            {/* Button */}
          <button
            type="submit"
            className="col-span-2 w-full bg-yellow-500 text-white font-bold py-3 rounded-full mt-8">
            ADD STUDENT
         </button>
         </div>
              </div>
         </form>
  );
};
  


export default addStudentModel;