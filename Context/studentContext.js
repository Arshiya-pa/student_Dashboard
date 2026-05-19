"use client";

import { createContext, useReducer } from "react";
import { studentReducer,initialState,} from "@/reducer/studentReducer";


export const StudentContext = createContext();
export const StudentProvider = ({ children }) => {

  const [state, dispatch] = useReducer(
    studentReducer,
    initialState
  );

  return (
    <StudentContext.Provider  value={{state,dispatch,}}>
      {children}
    </StudentContext.Provider>
  );
};









// const initialState = {
//     students:[],      //This is default state. Initially Empty array

// };

//  const studentReducer = (state,action) =>{     //Reducer has 2 things: state:current state
//     switch(action.type){                                           // action:instruction
//         //Add Student
//         case "ADD_STUDENT":
//             return{
//                 ...state,         //Copies old state.
//                 students:[
//                   ...state.students,      //Copies existing students.
//                   action.payload          //add New student to state.
//                 ],
//             };
//           case "FETCH_STUDENTS" :
//           return{
//              ...state,
//              students:action.payload,
//           } 

//           case "DELETE_STUDENT" :
//           return{
//              ...state,
//              students:state.students.filter(
//               (student) => student._id!==action.payload)
//              } 

//             default: return state;      // return the new student data saved state
//     }
//  };

  // state :current data
  // dispatch: send action
  // studentReducer:reducer function
  // initialState: default state

   //dispatch() itself reloads UI automatically
//     export const StudentProvider = ({children}) => {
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

