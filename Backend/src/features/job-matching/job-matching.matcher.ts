// Bentuk minimal data yang dibutuhkan penghitung skor.
type MatchableJob = {
  maxSalary: number;
  salaryType: string;
  level: string;
  skills: { name: string }[];
};

type MatchableProfile = {
  skills: string[];
  yearsExperience: number;
  minSalary: number;
};

// Bobot tiap komponen (total 100)
const WEIGHTS = { skills: 50, salary: 35, experience: 15 } as const;

// Perkiraan jam kerja per bulan, dipakai kalau gaji lowongan dihitung per jam
const HOURS_PER_MONTH = 160;

// Mengubah gaji ke ukuran per bulan supaya bisa dibandingkan dengan gaji minimum user.
// salaryType teks bebas, jadi dikenali dari kata kuncinya.
export function toMonthlySalary(amount: number, salaryType: string) {
  const type = salaryType.toLowerCase();
  if (/year|annual|tahun/.test(type)) return amount / 12;
  if (/hour|jam/.test(type)) return amount * HOURS_PER_MONTH;
  return amount; // selain itu dianggap sudah per bulan
}

// Perkiraan pengalaman yang diminta dari teks level. null = tidak dikenali.
function requiredYearsForLevel(level: string): number | null {
  const text = level.toLowerCase();
  if (/lead|principal|staff|manager|head/.test(text)) return 7;
  if (/senior|\bsr\b/.test(text)) return 5;
  if (/mid|associate/.test(text)) return 2;
  if (/junior|\bjr\b/.test(text)) return 1;
  if (/intern|entry|fresh/.test(text)) return 0;
  return null;
}

export function scoreJob(job: MatchableJob, profile: MatchableProfile) {
  // --- Skill: perbandingan tanpa membedakan huruf besar/kecil ---
  const userSkills = new Set(profile.skills.map((skill) => skill.toLowerCase()));
  const matchedSkills = job.skills
    .filter((skill) => userSkills.has(skill.name.toLowerCase()))
    .map((skill) => skill.name);
  const missingSkills = job.skills
    .filter((skill) => !userSkills.has(skill.name.toLowerCase()))
    .map((skill) => skill.name);
  // Lowongan tanpa daftar skill: tidak bisa dinilai, jadi netral (0.5)
  const skillRatio =
    job.skills.length === 0 ? 0.5 : matchedSkills.length / job.skills.length;

  // --- Gaji: gaji maksimum lowongan vs gaji minimum user (keduanya per bulan) ---
  const monthlyMax = toMonthlySalary(job.maxSalary, job.salaryType);
  let salaryRatio: number;
  let meetsMinSalary: boolean | null;
  if (job.maxSalary <= 0) {
    salaryRatio = 0.5; // lowongan tidak mencantumkan gaji: netral
    meetsMinSalary = null; // tidak diketahui
  } else if (profile.minSalary <= 0) {
    salaryRatio = 1; // user tidak punya batas minimum
    meetsMinSalary = true;
  } else {
    salaryRatio = Math.min(1, monthlyMax / profile.minSalary); // makin jauh di bawah minimum, makin kecil
    meetsMinSalary = monthlyMax >= profile.minSalary;
  }

  // --- Pengalaman ---
  const requiredYears = requiredYearsForLevel(job.level);
  const experienceRatio =
    requiredYears === null || requiredYears === 0
      ? 1 
      : Math.min(1, profile.yearsExperience / requiredYears);

  const matchScore = Math.round(
    skillRatio * WEIGHTS.skills +
      salaryRatio * WEIGHTS.salary +
      experienceRatio * WEIGHTS.experience,
  );

  return { matchScore, matchedSkills, missingSkills, meetsMinSalary };
}