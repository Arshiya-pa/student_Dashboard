import React from 'react'
import AddStudentModel from '@/components/addStudentModel';
import StudentTable from '@/components/studentTable';
import AnalyticsCards from '@/components/analyticsCards';
import PerformanceChart from '@/components/performanceChart';

const page = () => {
  return (
   
    <div className="min-h-screen bg-gray-100 flex ">

      {/* Sidebar */}
      <div className="w-72 bg-pink-800 text-white p-6 hidden md:block">

        <h1 className="text-3xl font-bold text-orange-300 mb-10">
          Student Dashboard
        </h1>

        <ul className="space-y-5 text-lg">

          <li className="bg-pink-700 p-3 rounded-xl cursor-pointer">
            Dashboard
          </li>

          <li className="hover:bg-pink-700 p-3 rounded-xl transition cursor-pointer">
            Students
          </li>

          <li className="hover:bg-pink-700 p-3 rounded-xl transition cursor-pointer">
            Marks Analytics
          </li>

          <li className="hover:bg-pink-700 p-3 rounded-xl transition cursor-pointer">
            Attendance
          </li>

          <li className="hover:bg-pink-700 p-3 rounded-xl transition cursor-pointer">
            Reports
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">

        {/* Header */}
        <div className="bg-white p-5 rounded-2xl shadow-md flex justify-between items-center">

          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Marks Analytics Dashboard
            </h2>

            <p className="text-gray-500 mt-1">
              Monitor student performance and analytics.
            </p>
          </div>

          <div className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-semibold transition">
             Student DashBoard
          </div>
        </div>

        {/* Analytics Cards */}
          <AnalyticsCards/>

        {/* Student Table */}
          <StudentTable/>
        
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* performance Analytics */}
             <PerformanceChart />
             
             {/* Add Student Form */}
             <AddStudentModel />
         </div>
     </div>   
  </div>
    
  );
}
export default page
