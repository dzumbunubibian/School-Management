
"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ChangeEvent } from "react";
import axios from "axios";
import api from "../lib/api";

type Props = {
  kind: "students" | "teachers";
};

type RecordItem = {
  student_id?: number;
  teacher_id?: number;
  first_name: string | null;
  surname: string | null;
  age?: number | null;
  subject?: string | null;
  email: string | null;
};

export default function RecordManager({ kind }: Props) {
  const [records, setRecords] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    first_name: "",
    surname: "",
    age: "",
    subject: "",
    email: "",
  });

  const title = kind === "students" ? "Students" : "Teachers";

  
  async function loadRecords() {
    try {
      setError("");

      const response = await api.get(`/${kind}`);

      setRecords(response.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || err.message);
      } else {
        setError("Could not load records");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecords();
  }, [kind]);

  
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  }

  function resetForm() {
    setForm({
      first_name: "",
      surname: "",
      age: "",
      subject: "",
      email: "",
    });

    setEditingId(null);
  }

  
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload =
      kind === "students"
        ? {
            first_name: form.first_name,
            surname: form.surname,
            age: form.age ? Number(form.age) : null,
            email: form.email,
          }
        : {
            first_name: form.first_name,
            surname: form.surname,
            subject: form.subject,
            email: form.email,
          };

    try {
      setError("");

      if (editingId !== null) {
        await api.put(`/${kind}/${editingId}`, payload);
      } else {
        await api.post(`/${kind}`, payload);
      }

      resetForm();
      await loadRecords();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || err.message);
      } else {
        setError("Could not save record");
      }
    }
  }

  function handleEdit(record: RecordItem) {
    const id =
      kind === "students" ? record.student_id : record.teacher_id;

    if (id === undefined) return;

    setEditingId(id);

    setForm({
      first_name: record.first_name ?? "",
      surname: record.surname ?? "",
      age: record.age?.toString() ?? "",
      subject: record.subject ?? "",
      email: record.email ?? "",
    });
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      `Are you sure you want to delete this ${kind === "students" ? "student" : "teacher"}?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await api.delete(`/${kind}/${id}`);

      await loadRecords();
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || err.message);
      } else {
        setError("Could not delete record");
      }
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-indigo-950">
          {title} Management
        </h2>

        <p className="mt-1 text-slate-500">
          Add, view, update and delete {title.toLowerCase()} records.
        </p>
      </div>

      
      <form
        onSubmit={handleSubmit}
        className="mb-8 grid gap-4 rounded-xl border border-violet-100 bg-white p-6 shadow-sm md:grid-cols-2"
      >
        <input
          name="first_name"
          value={form.first_name}
          onChange={handleChange}
          placeholder="First name"
          required
          className="rounded-lg border border-slate-200 p-3 text-slate-800 outline-none focus:border-violet-500"
        />

        <input
          name="surname"
          value={form.surname}
          onChange={handleChange}
          placeholder="Surname"
          required
          className="rounded-lg border border-slate-200 p-3 text-slate-800 outline-none focus:border-violet-500"
        />

        {kind === "students" ? (
          <input
            name="age"
            type="number"
            min="1"
            value={form.age}
            onChange={handleChange}
            placeholder="Age"
            className="rounded-lg border border-slate-200 p-3 text-slate-800 outline-none focus:border-violet-500"
          />
        ) : (
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="rounded-lg border border-slate-200 p-3 text-slate-800 outline-none focus:border-violet-500"
          />
        )}

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="rounded-lg border border-slate-200 p-3 text-slate-800 outline-none focus:border-violet-500"
        />

        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            className="rounded-lg bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-700"
          >
            {editingId !== null ? "Update" : "Add"} {kind === "students" ? "Student" : "Teacher"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg bg-slate-200 px-6 py-3 text-slate-800 hover:bg-slate-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      
      {error && (
        <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
          {error}
        </p>
      )}

      
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        {loading ? (
          <p className="p-6 text-slate-600">
            Loading {title.toLowerCase()}...
          </p>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-indigo-950 text-white">
              <tr>
                <th className="p-4">ID</th>
                <th className="p-4">First Name</th>
                <th className="p-4">Surname</th>
                <th className="p-4">
                  {kind === "students" ? "Age" : "Subject"}
                </th>
                <th className="p-4">Email</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => {
                const id =
                  kind === "students"
                    ? record.student_id
                    : record.teacher_id;

                return (
                  <tr
                    key={id}
                    className="border-b border-slate-100 text-slate-700 hover:bg-violet-50"
                  >
                    <td className="p-4">{id}</td>
                    <td className="p-4">{record.first_name}</td>
                    <td className="p-4">{record.surname}</td>
                    <td className="p-4">
                      {kind === "students"
                        ? record.age ?? "-"
                        : record.subject ?? "-"}
                    </td>
                    <td className="p-4">{record.email ?? "-"}</td>

                    <td className="p-4">
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleEdit(record)}
                          className="font-semibold text-violet-600 hover:text-violet-800"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            id !== undefined && handleDelete(id)
                          }
                          className="font-semibold text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {records.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="p-6 text-center text-slate-500"
                  >
                    No {title.toLowerCase()} found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
