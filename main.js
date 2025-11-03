console.log("JavaScript berhasil terhubung!");
alert("JS sudah jalan!");

// ============================
// Langkah 2 - Variabel
// ============================
const appName = "Electrical Engineering Score Analyzer";
let version = 1.0;
const author = "Nopal";

console.log(`Aplikasi: ${appName} v${version} oleh ${author}`);

try {
  author = "Test";
} catch (err) {
  console.log("Error saat mengubah const:", err.message);
}

// ============================
// Langkah 3 - Fungsi
// ============================
function greet(name) {
  return `Halo, ${name}!`;
}

const sayHello = name => `Selamat datang, ${name}!`;

console.log(greet("Rina"));
console.log(sayHello("Doni"));

// ============================
// Langkah 4 - Array & Object
// ============================
const students = [
  { name: "Rina", score: 88 },
  { name: "Doni", score: 72 },
  { name: "Ayu", score: 95 },
  { name: "Bima", score: 67 },
  { name: "Lala", score: 82 },
];

for (const s of students) {
  console.log(s.name);
}

// ============================
// Langkah 5 - Destructuring & Spread
// ============================
const { name, score } = students[0];
console.log(`Mahasiswa pertama: ${name} (${score})`);

const newStudents = [...students, { name: "Eka", score: 90 }];
console.log("Array baru:", newStudents);

// ============================
// Langkah 6 - Map, Filter, Reduce
// ============================
const passed = students.filter(s => s.score >= 80);
console.log("Mahasiswa lulus:", passed);

const names = students.map(s => s.name.toUpperCase());
console.log("Nama uppercase:", names);

const avg = students.reduce((total, s) => total + s.score, 0) / students.length;
console.log("Rata-rata nilai:", avg.toFixed(2));

// ============================
// Langkah 7 - Utility Function
// ============================
const getAverage = arr => arr.reduce((sum, s) => sum + s.score, 0) / arr.length;
const getPassed = arr => arr.filter(s => s.score >= 80);
const getTopStudent = arr => arr.reduce((best, s) => s.score > best.score ? s : best);

console.log("Nilai rata-rata:", getAverage(students));
console.log("Lulus:", getPassed(students).map(s => s.name).join(", "));
console.log("Mahasiswa terbaik:", getTopStudent(students).name);

// ============================
// Langkah 8 - Ringkasan Template Literal
// ============================
const avgScore = getAverage(students).toFixed(2);
const topStudent = getTopStudent(students);

console.log(`
==== Ringkasan Nilai ====
Rata-rata: ${avgScore}
Terbaik: ${topStudent.name} (${topStudent.score})
Jumlah Lulus: ${getPassed(students).length}/${students.length}
`);


// ============================
// BONUS - Ranking
// ============================
const rankStudents = arr => [...arr].sort((a, b) => b.score - a.score);
const top3 = rankStudents(students).slice(0, 3);
console.log("3 Besar Mahasiswa:", top3);

// ============================
// BONUS - Nilai Huruf
// ============================
const toLetter = score => {
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 65) return "C";
  if (score >= 55) return "D";
  return "E";
};

const studentsWithGrade = students.map(s => ({ ...s, grade: toLetter(s.score) }));
console.log("Data dengan nilai huruf:", studentsWithGrade);

// ============================
// BONUS - Destructuring pada Function
// ============================
const getTopStudentNew = ([first, ...rest]) =>
  rest.reduce((best, s) => s.score > best.score ? s : best, first);

console.log("Top student (versi destructuring fn):", getTopStudentNew(students));

// ============================
// BONUS - Optional Chaining / Nullish Coalescing
// ============================
const sampleStudent = { name: "Rina", advisor: null };
console.log("Email dosen pembimbing:", sampleStudent.advisor?.email ?? "Belum ada pembimbing");
