"use client"

import React from 'react'
import { useMemo } from 'react';
import { useStudents } from "@/hooks/useStudents";

const analyticsCards = () => {

    const {students} = useStudents();

    // Total Marks
     const totalMarks = useMemo(() => {

      return students.reduce(
         (total, student) =>
            total + student.Marks,
         0
      );

      }, [students]);

   // Average Marks
   const averageMarks = useMemo(() => {

      if (students.length === 0)
         return 0;

      return (
         totalMarks / students.length
      ).toFixed(2);

   }, [students, totalMarks]);

   // Highest Mark
   const highestMark = useMemo(() => {

      return Math.max(
         ...students.map(
            (student) => student.Marks
         )
      );

   }, [students]);

   // Lowest Mark
   const lowestMark = useMemo(() => {

      return Math.min(
         ...students.map(
            (student) => student.Marks
         )
      );

   }, [students]);

   return (

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

         <div className="bg-white p-6 rounded-2xl shadow-md mt-2">
            <h2>Total Marks</h2>

            <p className="text-4xl font-bold text-blue-600">
               {totalMarks}
            </p>
         </div>

         <div className="bg-white p-6 rounded-2xl shadow-md mt-2">
            <h2>Average Marks</h2>

            <p className="text-4xl font-bold text-green-600 mt-2">
               {averageMarks}
            </p>
         </div>

         <div className="bg-white p-6 rounded-2xl shadow-md mt-2">
            <h2>Highest Mark</h2>

            <p className="text-4xl font-bold text-pink-600">
               {highestMark}
            </p>
         </div>

         <div className="bg-white p-6 rounded-2xl shadow-md mt-2">
            <h2>Lowest Mark</h2>

            <p className="text-4xl font-bold text-orange-500">
               {lowestMark}
            </p>
         </div>

      </div>
   );
};

export default analyticsCards
