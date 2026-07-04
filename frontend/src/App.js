import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import CharacterDetail from "@/pages/CharacterDetail";
import Compare from "@/pages/Compare";
import Favorites from "@/pages/Favorites";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="App min-h-screen text-white relative" data-testid="app-root">
      {/* Global starry background overlay */}
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none -z-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 0%, rgba(212,175,55,0.08), transparent 55%), radial-gradient(ellipse at 80% 20%, rgba(51,80,150,0.18), transparent 55%), url('https://images.unsplash.com/photo-1483401757487-2ced3fa77952?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHxkYXJrJTIwZmFudGFzeSUyMHN0YXJyeSUyMG5pZ2h0JTIwc2t5JTIwZ2FsYXh5JTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3ODMxNDE2NTZ8MA&ixlib=rb-4.1.0&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
        }}
      />
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none -z-10"
        style={{ background: "linear-gradient(180deg, rgba(10,15,29,0.6) 0%, rgba(10,15,29,0.95) 100%)" }}
      />
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/character/:id" element={<CharacterDetail />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
        <footer className="mt-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs uppercase tracking-widest">
            <p>GenshinComp · Community fan tool</p>
            <p>Not affiliated with HoYoverse · Character art © HoYoverse</p>
          </div>
        </footer>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
