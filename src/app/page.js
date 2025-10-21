export default function Page() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-sm w-full text-center md:max-w-md lg:max-w-lg">
        <img
          src="/Screenshot 2025-10-12 202213.png"
          alt="Profile"
          className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full mx-auto ring-4 ring-white shadow-md"
        />
        <h1 className="mt-4 text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900">Alfonz Viene R. Toong</h1>
        <p className="mt-2 text-sm md:text-base text-gray-500">
          HCDC STUDENT.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <a href="https://github.com/Sheeeeshable101" className="px-3 py-2 border rounded-full hover:bg-gray-900 hover:text-white transition">GitHub</a>
          <a href="https://x.com/home" className="px-3 py-2 border rounded-full hover:bg-sky-500 hover:text-white transition">X</a>
          <a href="https://web.facebook.com/?_rdc=1&_rdr#" className="px-3 py-2 border rounded-full hover:bg-blue-700 hover:text-white transition">facebook</a>
        </div>
      </div>
    </main>
  );
}
