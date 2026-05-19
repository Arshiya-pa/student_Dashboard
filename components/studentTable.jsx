"use client"
import React, { useEffect,useState } from 'react'
import { useStudents } from "@/hooks/useStudents";

  const studentTable = () => {

  const {students, getStudents, deleteStudent,updateStudent} = useStudents();
   
       const [editId, setEditId] = useState(null);
       const [editData, setEditData] = useState({});     
       const [search, setSearch] = useState("");  

         useEffect(()=>{
             getStudents();
         },[]);
      
         console.log(students);
         
         /*......EDIT CLICK....*/
         const handleEdit = (student) =>{
          setEditId(student._id);
          setEditData(student);
         };
      
         /*.....INPUT CHANGE.....*/
         const handleChange = (e) =>{
          setEditData({
            ...editData,
            [e.target.name]:e.target.value
          })
         };
         
        /*...... SAVE UPDATES.......*/
         const handleSave = async ()=>{
          await updateStudent(editId,editData);
          setEditId(null);
          await getStudents();
         }

         const filteredStudents = students?.filter((student) =>
          student.StudentName.toLowerCase().includes(
             search.toLowerCase()
          )
       );

       return (
         <div className="bg-white rounded-2xl shadow-md mt-8 p-6 overflow-x-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Student Marks Records</h2>

             <input
              type="text"
              placeholder="Search student..."
              className="border p-3 rounded-xl outline-none w-64"
              value={search}
              onChange={(e) =>
              setSearch(e.target.value)
             }/>
            </div>

          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-pink-100 text-center">
                <th className="p-4">ID</th>
                <th className="p-4">Name</th>
                <th className="p-4">Course</th>
                <th className="p-4">Marks</th>
                <th className="p-4">Attendence(%)</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>  
            
          <tbody>
          {filteredStudents?.map((student) => (
            <tr key={student._id} className="border-b text-center">

              {/* ID */}
               <td className="p-4">
                {editId === student._id ? (
                  <input
                    name="StudentID"
                    value={editData.StudentID}
                    onChange={handleChange}
                    className="border p-1 rounded"
                  />
                ) : (
                  student.StudentID
                )}
              </td>

              {/* NAME */}
              <td className="p-4">
                {editId === student._id ? (
                  <input
                    name="StudentName"
                    value={editData.StudentName}
                    onChange={handleChange}
                    className="border p-1 rounded"
                  />
                ) : (
                  student.StudentName
                )}
              </td>

              {/* COURSE */}
              <td className="p-4">
                {editId === student._id ? (
                  <input
                    name="Course"
                    value={editData.Course}
                    onChange={handleChange}
                    className="border p-1 rounded"
                  />
                ) : (
                  student.Course
                )}
              </td>

              {/* MARKS */}
              <td className="p-4">
                {editId === student._id ? (
                  <input
                    name="Marks"
                    value={editData.Marks}
                    onChange={handleChange}
                    className="border p-1 rounded w-20"
                  />
                ) : (
                  student.Marks
                )}
              </td>

              {/* ATTENDANCE */}
              <td className="p-4">
                {editId === student._id ? (
                  <input
                    name="Attendence"
                    value={editData.Attendence}
                    onChange={handleChange}
                    className="border p-1 rounded w-20"
                  />
                ) : (
                  student.Attendence
                )}
              </td>

              {/* ACTIONS */}
              <td className="p-4 space-x-2">
                {editId === student._id ? (
                  <button
                    onClick={handleSave}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg"
                  >
                    Save
                  </button>
                 ) : (
                  <button
                    onClick={() => handleEdit(student)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>
                )}
                
                <button onClick={() => deleteStudent(student._id)} className="bg-red-500 text-white px-4 py-2 rounded-lg">Delete</button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default studentTable;



           
          

                      {/* <button className="bg-yellow-400 hover:bg-yellow-500
                       text-black font-semibold px-4 py-2 rounded-full shadow">
                        Edit
                       </button> */}
                        {/* <button onClick={() => {
                          setEditId(student._id);
                          setEditData(student);}}
                        className="bg-yellow-400 px-4 py-2 rounded-full">Edit</button>
                       
                      <button onClick={() => deleteStudent(student._id)}
                      className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-4 py-2 rounded-full shadow">
                        ✕ Delete
                      </button>

                    </div>                  
                </td> */}
   


