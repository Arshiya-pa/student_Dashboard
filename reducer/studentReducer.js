
export const initialState = {
  students: [], // Default state
  loading: false,
  error: null,
};

export const studentReducer = (state, action) => {
  switch (action.type) {

    // Add Student
    case "ADD_STUDENT":
      return {
        ...state,
        students: [
          ...state.students,
          action.payload,
        ],
      };

    // Fetch Students
    case "FETCH_STUDENTS":
      return {
        ...state,
        students: action.payload,
      };

    // Delete Student
    case "DELETE_STUDENT":
      return {
        ...state,
        students: state.students.filter(
          (student) => student._id !== action.payload
        ),
    };

     case "UPDATE_STUDENT":
      return {
        ...state,
         students: state.students.map((student) =>
         student._id === action.payload._id
        ? action.payload
        : student
        ),
      };

    default:
      return state;
  }
};

/* ...... Update Student Working..........*/
// Using map(), the code loops through the students array.
// If the student's _id matches action.payload._id, it replaces the old student with the updated student (action.payload).
// If the _id does not match, it keeps the existing student unchanged.
// So this code updates only one specific student inside the array while keeping all other students the same.



