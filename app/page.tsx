import Sidebar from "@/components/Sidebar";
import Chat from "@/components/Chat";
import HealthCard from "@/components/HealthCard";
import AlertInbox from "@/components/AlertInbox";

export default function Home() {
  return (
    <main className="grid-bg">
      <div className="app">
        <Sidebar />
        <Chat />
        <aside className="col rail">
          <HealthCard />
          <AlertInbox />
        </aside>
      </div>
    </main>
  );
}
