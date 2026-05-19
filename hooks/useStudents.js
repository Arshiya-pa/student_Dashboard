"use client";

import { useContext } from "react";
import axios from "axios";
import { StudentContext } from "@/Context/studentContext";

export const useStudents = () => {

  const { state, dispatch } = useContext(StudentContext);

  // Add Student
  const addStudent = async (studentData) => {

    try {
        const res = await axios.post("/api/addStudent",studentData);

      if (res.data.success) {
         dispatch({
          type: "ADD_STUDENT",
          payload: res.data.student,
         });

      }
    } catch (error) {
      console.log(error);
    }
  };

  // Get Students
  const getStudents = async () => {

    try {
      const res = await axios.get("/api/getStudents");

      if (res.data.success) {
          dispatch({
          type: "FETCH_STUDENTS",
          payload: res.data.students,
         });

      }

    } catch (error) {
      console.log(error);
    }
  };

  // Delete Student
  const deleteStudent = async (id) => {

    try {

      const res = await axios.delete(
        `/api/deleteStudent?id=${id}`
      );

      if (res.data.success) {

        dispatch({
          type: "DELETE_STUDENT",
          payload: id,
        });

      }

    } catch (error) {
      console.log(error);
    }
  };

  //update students
  const updateStudent = async (id, updatedData) => {

   try {
    const res = await axios.put(`/api/updateStudent?id=${id}`,updatedData);

    if (res.data.success) {
       dispatch({
        type: "UPDATE_STUDENT",
        payload: res.data.student,
       });
    }
   } catch (error) {
    console.log(error);
   }
 };

  return {
    students: state.students,
    addStudent,
    getStudents,
    deleteStudent,
    updateStudent,
  };
};
















// "use client";
// import { useContext } from "react";
// import { StudentContext} from "@/Context/studentContext";
// import { studentReducer } from "@/reducer/studentReducer";
// import axios from "axios";


//     export const useStudents = ({children}) => {
//       const [state,dispatch] = useReducer(studentReducer,initialState);  

//       //Add student Function
//         const addStudent = async(studentData)=>{
//         try {
//             const res = await axios.post("/api/addStudent",studentData)
//             console.log(res.data);
//             if (res.data.success) {
//                  dispatch({                       //dispatch means Reducer lek action ayakkuka
//                     type: "ADD_STUDENT",          // This tells reducer:"ADD_STUDENT action run cheyyu" reduceril check cheyyum
//                     payload:                        //Payload means: Data carry cheyyunnath
//                     res.data.student,
                      
//                  });
//                   await getStudents();
                 
//              }
//               } catch (error) {
//                console.log(error);
//            }
//        };

//        // Get Student from db
//        const getStudents = async() =>{
//         try {
//           const res = await axios.get("/api/getStudents");
//           console.log(res.data)

//           if(res.data.success){
//             dispatch({
//                type:"FETCH_STUDENTS",
//                payload:res.data.students
//             });
              
//           }
//         } catch (error) {
//           console.log(error);
//         }
//        }

//         //Delete student from db and form
//         const deleteStudent = async(id) => {
//          console.log(id)
//         try {
//          //    const res = await axios.delete(
//          //   `/api/deleteStudent/${id}`);
//              const res = await axios.delete(`/api/deleteStudent?id=${id}`)
//              console.log(res.data);
//              if (res.data.success) {
//                  dispatch({                       
//                     type: "DELETE_STUDENT",         
//                     payload:id,                        
//                  });
//                }
//             } catch (error) {
//                console.log(error);
//            }
//        };


//         return (
//          <StudentContext.Provider       //Creates a global provider for sharing data.
//             value={{ students:state.students,addStudent,getStudents,deleteStudent}}>
//                {children}
//          </StudentContext.Provider>
//    );
//  }


// //StudentContext.Provider: Creates a global provider for sharing data.
// //value={{}}:Contains the data and functions to share globally.
// //students: state.students: Shares the students array from reducer state.
// //addStudent: Shares the addStudent function.










// //create a custom hook useStudents
// // const useStudents = () => {
// //     return useContext(StudentContext);  //Returns the values shared inside the Context.
  
// // };

// //export default useStudents;

// // The useContext(StudentContext) hook can access these shared values.
// // returns:  // to any component using useStudents().