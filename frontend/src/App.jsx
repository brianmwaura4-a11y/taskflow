function App() {
  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-purple-700">
          TaskFlow
        </h1>

        <p className="mt-4 text-gray-600">
          Organize your day. Achieve your goals.
        </p>

        <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
