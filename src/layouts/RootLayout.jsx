import { Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Any Header Here */}

      <main className="p-6">
        <Outlet />
      </main>

      {/* Any Footer Here */}
    </div>
  );
}
