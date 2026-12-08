"use client";

import { useEffect, useState } from "react";
import api from "../lib/api";
import Sidebar from "../Components/Sidebar";

type Student = {
  student_id: number;
  first_name: string | null;
  surname: string | null;
};

type Teacher = {
  teacher_id: number;
  first_name: string;
  surname: string;
};

export default function Dashboard() {
  const [students, setStudents] = useState<Student[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        setError("");

        const [studentsResponse, teachersResponse] =
          await Promise.all([
            api.get<Student[]>("/students"),
            api.get<Teacher[]>("/teachers"),
          ]);

        setStudents(studentsResponse.data);
        setTeachers(teachersResponse.data);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("Unable to fetch dashboard data. Check your backend.");
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalRecords = totalStudents + totalTeachers;

  return (
    <main className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <section className="min-w-0 flex-1 p-8">
        <h1 className="mb-2 text-3xl font-bold text-indigo-950">
          Dashboard
        </h1>

        <p className="mb-8 text-slate-500">
          School Management System overview
        </p>

        {loading ? (
          <p className="text-indigo-950">Fetching dashboard data...</p>
        ) : error ? (
          <p className="rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl bg-indigo-950 p-6 text-white shadow">
                <p className="text-indigo-200">Total Students</p>
                <h2 className="mt-3 text-4xl font-bold">
                  {totalStudents}
                </h2>
              </div>

              <div className="rounded-xl bg-violet-600 p-6 text-white shadow">
                <p className="text-violet-100">Total Teachers</p>
                <h2 className="mt-3 text-4xl font-bold">
                  {totalTeachers}
                </h2>
              </div>

              <div className="rounded-xl border border-violet-100 bg-white p-6 shadow">
                <p className="text-slate-500">Total Records</p>
                <h2 className="mt-3 text-4xl font-bold text-indigo-950">
                  {totalRecords}
                </h2>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-white p-6 shadow">
                <h2 className="mb-4 text-xl font-bold text-indigo-950">
                  Recent Students
                </h2>

                {students.slice(-5).reverse().map((student) => (
                  <p
                    key={student.student_id}
                    className="border-b border-slate-100 py-3 text-slate-700"
                  >
                    {student.first_name} {student.surname}
                  </p>
                ))}

                {students.length === 0 && (
                  <p className="text-slate-500">No students found.</p>
                )}
              </div>

              <div className="rounded-xl bg-white p-6 shadow">
                <h2 className="mb-4 text-xl font-bold text-indigo-950">
                  Recent Teachers
                </h2>

                {teachers.slice(-5).reverse().map((teacher) => (
                  <p
                    key={teacher.teacher_id}
                    className="border-b border-slate-100 py-3 text-slate-700"
                  >
                    {teacher.first_name} {teacher.surname}
                  </p>
                ))}

                {teachers.length === 0 && (
                  <p className="text-slate-500">No teachers found.</p>
                )}
              </div>
            </div>
          </>
        )}
      </section>
    </main>
  );
}