import Create from "./components/Create";
import Read from "./components/Read";

const App = () => {
  return (
    <main className="min-h-screen bg-[#111827] px-4 py-8 text-white sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-12 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">
            Task<span className="text-pink-400">ly.</span>
          </h1>

          <span className="rounded-full border border-gray-700 px-4 py-2 text-xs text-gray-400">
            Stay productive
          </span>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Create />
          <Read />
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          Dishant Suthar
        </footer>
      </div>
    </main>
  );
};

export default App;
