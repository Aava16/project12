export default function App() {
  const subjects = [
    { name: "Mathematics", attendance: 85 },
    { name: "Data Structures", attendance: 72 },
    { name: "Operating Systems", attendance: 58 },
    { name: "Database Systems", attendance: 90 },
    { name: "Computer Networks", attendance: 65 },
  ];

 const getStyles = (attendance) => {
  if (attendance > 75)
    return {
      card: "bg-emerald-100 border-emerald-500",
      text: "text-emerald-700",
      progress: "bg-emerald-500",
    };

  if (attendance >= 60)
    return {
      card: "bg-yellow-100 border-yellow-500",
      text: "text-yellow-700",
      progress: "bg-yellow-500",
    };

  return {
    card: "bg-red-100 border-red-500",
    text: "text-red-700",
    progress: "bg-red-500",
  };
};

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-slate-900 text-white px-10 py-4 shadow-md">
  <div className="flex justify-between items-center">
    
    <h1 className="text-2xl font-bold text-teal-400">
      KL University
    </h1>

    {/* Horizontal Details */}
    <div className="flex gap-10 text-sm">
      <p>
        <span className="text-teal-400 font-semibold">Name:</span> Aalia Srivastava
      </p>

      <p>
        <span className="text-teal-400 font-semibold">Reg No:</span> 2500031775
      </p>

      <p>
        <span className="text-teal-400 font-semibold">Department:</span> CSE
      </p>
    </div>

  </div>
</nav>
      {/* Page Title */}
      <div className="px-10 py-12">
        <h2 className="text-4xl font-extrabold text-center text-slate-800 mb-12">
          Student Attendance Dashboard
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {subjects.map((subject, index) => {
            const styles = getStyles(subject.attendance);

            return (
              <div
                key={index}
                className={`p-6 rounded-2xl shadow-lg border-l-4 transition transform hover:-translate-y-2 hover:shadow-2xl duration-300 ${styles.card}`}
              >
                <h3 className="text-lg font-semibold text-slate-800">
                  {subject.name}
                </h3>

                <div className="flex justify-between items-center mt-4">
                  <p className={`text-3xl font-bold ${styles.text}`}>
                    {subject.attendance}%
                  </p>
                  <span className="text-sm text-slate-600">
                    Attendance
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white/50 rounded-full h-2 mt-4">
                  <div
                    className={`h-2 rounded-full ${styles.progress}`}
                    style={{ width: `${subject.attendance}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}