
"use client";

import React, { useMemo } from "react";
import { useStudents } from "@/hooks/useStudents";

const PerformanceChart = () => {

    const { students } = useStudents();

  /* ---------------- COURSE PERFORMANCE ---------------- */

    const coursePerformance = useMemo(() => {

     const courseMap = {};

     students.forEach((student) => {

      const course = student.Course;
      const marks = Number(student.Marks);

      if (!courseMap[course]) {
        courseMap[course] = {
          total: 0,
          count: 0,
        };
      }

      courseMap[course].total += marks;
      courseMap[course].count += 1;
    });

    /* Convert to Average % */

    return Object.keys(courseMap).map((course) => ({
      course,
      percentage:
        Math.round(
          courseMap[course].total /
          courseMap[course].count
        ),
    }));

  }, [students]);

  /* ---------------- UI ---------------- */

  return (
    <div className="w-full">
        
      <div className="bg-white rounded-2xl shadow-md p-6 w-full h-full">

        <h2 className="text-2xl font-bold mb-5">Course Performance</h2>

        <div className="space-y-5">

          {coursePerformance.map((item, index) => (

            <div key={index}>

              <div className="flex justify-between mb-2">
                <p>{item.course}</p>
                <p>{item.percentage}%</p>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-4">

                <div
                  className="bg-green-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${item.percentage}%` }}
                />

              </div>

            </div>

          ))}

        </div>
      </div>

    </div>
  );
};

export default PerformanceChart;