import { Dashboard } from "@/components/Dashboard";

export default function Home() {
  return (
    <div className="h-full">
      <div className="px-6 py-4 border-b bg-white dark:bg-slate-900 hidden md:block">
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <Dashboard />
    </div>
  );
}
