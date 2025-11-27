import { useState } from 'react';
import './App.css';

const PARTICIPANTS = [
  "BHAVESH",
  "HARI",
  "TEJA",
  "RAGHAVA",
  "SHYAM",
  "VENKATESH"
];

function App() {
  const [teams, setTeams] = useState({ A: [], B: [] });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [generatedDate, setGeneratedDate] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const getNextSaturday = () => {
    const d = new Date();
    const day = d.getDay();
    const daysUntilSaturday = (6 - day + 7) % 7;

    const nextSat = new Date(d);
    nextSat.setDate(d.getDate() + daysUntilSaturday);

    return nextSat;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleGenerateClick = () => {
    setIsModalOpen(true);
    setPassword("");
    setShowPassword(false);
    setError("");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === "smashkarts") {
      setIsModalOpen(false);
      generateTeams();
    } else {
      setError("Incorrect password! Hint: The game name.");
    }
  };

  const generateTeams = () => {
    setIsGenerating(true);

    // Show loader for 3 seconds
    setTimeout(() => {
      // Fisher-Yates shuffle for better randomness
      const shuffled = [...PARTICIPANTS];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }

      setTeams({
        A: shuffled.slice(0, 3),
        B: shuffled.slice(3, 6)
      });

      const nextSat = getNextSaturday();
      setGeneratedDate(formatDate(nextSat));
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-800 font-sans selection:bg-purple-300 selection:text-purple-900 flex flex-col items-center py-6 sm:py-8 md:py-12 px-4">

      {/* Header */}
      <header className="mb-8 sm:mb-10 md:mb-12 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-2 sm:mb-3 md:mb-4 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 text-transparent bg-clip-text drop-shadow-sm">
          SmashKarts Teams
        </h1>
        <p className="text-gray-600 text-sm sm:text-base md:text-lg">Random Team Generator</p>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-5xl flex-grow flex flex-col items-center">

        {generatedDate && !isGenerating && (
          <div className="mb-6 sm:mb-8 px-4 sm:px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full border-2 border-purple-200 text-gray-700 text-xs sm:text-sm md:text-base font-medium shadow-sm">
            Teams for: <span className="text-purple-600 font-semibold">{generatedDate}</span>
          </div>
        )}

        {isGenerating ? (
          <div className="flex flex-col items-center justify-center h-64 sm:h-80 md:h-96">
            <div className="relative">
              {/* Spinner */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              {/* Inner spinner */}
              <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 md:top-3 md:left-3 w-12 h-12 sm:w-15 sm:h-15 md:w-18 md:h-18 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
            </div>
            <p className="mt-6 sm:mt-8 text-lg sm:text-xl md:text-2xl font-semibold text-purple-600 animate-pulse">
              Generating Teams...
            </p>
            <p className="mt-2 text-sm sm:text-base text-gray-500">
              Please wait
            </p>
          </div>
        ) : teams.A.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 w-full">

            {/* Team A - Red */}
            <div className="relative group">
              <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-red-400 to-orange-400 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-white border-2 border-red-300 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 h-full flex flex-col items-center shadow-lg">
                <h2 className="text-2xl sm:text-3xl font-bold text-red-600 mb-4 sm:mb-6 uppercase tracking-wider border-b-2 border-red-200 pb-2 w-full text-center">
                  Team A
                </h2>
                <ul className="space-y-3 sm:space-y-4 w-full">
                  {teams.A.map((member, idx) => (
                    <li key={idx} className="bg-red-50 p-3 sm:p-4 rounded-lg sm:rounded-xl text-center text-base sm:text-lg md:text-xl font-semibold text-gray-800 border border-red-200 shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Team B - Blue */}
            <div className="relative group">
              <div className="absolute -inset-0.5 sm:-inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-xl sm:rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-white border-2 border-blue-300 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 h-full flex flex-col items-center shadow-lg">
                <h2 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-4 sm:mb-6 uppercase tracking-wider border-b-2 border-blue-200 pb-2 w-full text-center">
                  Team B
                </h2>
                <ul className="space-y-3 sm:space-y-4 w-full">
                  {teams.B.map((member, idx) => (
                    <li key={idx} className="bg-blue-50 p-3 sm:p-4 rounded-lg sm:rounded-xl text-center text-base sm:text-lg md:text-xl font-semibold text-gray-800 border border-blue-200 shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        ) : (
          <div className="w-full max-w-2xl">
            <div className="bg-white/80 backdrop-blur-sm border-2 border-purple-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-700 mb-4 sm:mb-6 text-center">All Participants</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {PARTICIPANTS.map((member, idx) => (
                  <li key={idx} className="bg-gradient-to-br from-purple-50 to-blue-50 p-3 sm:p-4 rounded-lg sm:rounded-xl text-center text-base sm:text-lg font-semibold text-gray-800 border border-purple-200 shadow-sm hover:scale-105 hover:shadow-md transition-all duration-300">
                    {idx + 1}. {member}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {!isGenerating && (
          <div className="mt-8 sm:mt-12 md:mt-16">
            <button
              onClick={handleGenerateClick}
              className="px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-base sm:text-lg md:text-xl font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
              {teams.A.length > 0 ? 'Regenerate Teams' : 'Generate Teams'}
            </button>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="mt-8 sm:mt-10 md:mt-12 text-gray-500 text-xs sm:text-sm">
        &copy; {new Date().getFullYear()} SmashKarts League
      </footer>

      {/* Password Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border-2 border-purple-200 rounded-xl sm:rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl transform scale-100 animate-in zoom-in-95 duration-200">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Admin Access</h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">Enter password to unlock generation.</p>

            <form onSubmit={handlePasswordSubmit}>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-gray-50 border-2 border-gray-300 rounded-lg px-4 py-2 sm:py-3 pr-12 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-4 transition-all text-sm sm:text-base"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 sm:top-3.5 text-gray-500 hover:text-gray-700 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    // Eye slash icon (hide password)
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    // Eye icon (show password)
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {error && (
                <p className="text-red-600 text-xs sm:text-sm mb-4">{error}</p>
              )}

              <div className="flex justify-end gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 sm:px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 sm:px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg transition-colors text-sm sm:text-base"
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
