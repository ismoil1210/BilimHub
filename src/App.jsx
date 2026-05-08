import { useState } from "react";
import Layout from "./components/Layout";
import AsosiyLenta from "./pages/AsosiyLenta";
import MeningKurslarim from "./pages/MeningKurslarim";
import KurslarniKashfEting from "./pages/KurslarniKashfEting";
import ShaxsiyChatlar from "./pages/ShaxsiyChatlar";
import MuhokamaChatlar from "./pages/MuhokamaChatlar";
import AIYordamchi from "./pages/AIYordamchi";

export default function App() {
  const [activePage, setActivePage] = useState("lenta");

  const pages = {
    lenta: <AsosiyLenta />,
    kurslarim: <MeningKurslarim />,
    kashf: <KurslarniKashfEting />,
    chatlar: <ShaxsiyChatlar />,
    muhokama: <MuhokamaChatlar />,
    ai: <AIYordamchi />,
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-body">
      <Layout activePage={activePage} setActivePage={setActivePage}>
        {pages[activePage]}
      </Layout>
    </div>
  );
}
