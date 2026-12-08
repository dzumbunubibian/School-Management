import Sidebar from "../../Components/Sidebar";
import RecordManager from "../../Components/RecordManager";

export default function StudentsPage() {
  return (
    <main className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <section className="min-w-0 flex-1">
        <header className="bg-indigo-950 px-8 py-5 text-white">
          <h1 className="text-2xl font-bold">
            School Management System
          </h1>
        </header>

        <RecordManager kind="students" />
      </section>
    </main>
  );
}