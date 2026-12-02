import React from 'react';
import { Award, Download, Printer, Star } from 'lucide-react';
import { BadgeId, Language, StudentProfile } from '../types';
import { BADGE_META } from '../i18n/translations';
import { Mascot } from './Mascot';

interface ResultsCertificateSectionProps {
  profile: StudentProfile;
}

export const ResultsCertificateSection: React.FC<ResultsCertificateSectionProps> = ({
  profile,
}) => {
  const lang: Language = profile.language;

  const latestTest =
    profile.testHistory.length > 0
      ? profile.testHistory[profile.testHistory.length - 1]
      : null;

  const bestTest =
    profile.testHistory.length > 0
      ? [...profile.testHistory].sort((a, b) => b.percent - a.percent)[0]
      : null;

  const displayTest = bestTest ?? latestTest;
  const dateStr = displayTest
    ? new Date(displayTest.dateISO).toLocaleDateString()
    : new Date().toLocaleDateString();

  const certHeading = {
    uz: 'FAXRIIY SERTIFIKAT',
    ru: 'ПОЧЁТНЫЙ СЕРТИФИКАТ',
    en: 'CERTIFICATE OF ACHIEVEMENT',
  }[lang];

  const certBody = displayTest
    ? {
        uz: `"Hajm va sig'im" (5-sinf matematika) kursini muvaffaqiyatli yakunlab, yakuniy testda ${displayTest.percent}% (${displayTest.score}/${displayTest.total}) natija ko'rsatdi. Baho: ${displayTest.grade}.`,
        ru: `Успешно прошёл(а) курс «Объём и вместимость» (5 класс) и набрал(а) ${displayTest.percent}% (${displayTest.score}/${displayTest.total}) на итоговом тесте. Оценка: ${displayTest.grade}.`,
        en: `Successfully completed the Grade 5 Volume & Capacity adventure and achieved ${displayTest.percent}% (${displayTest.score}/${displayTest.total}) on the Final Test. Grade: ${displayTest.grade}.`,
      }[lang]
    : {
        uz: `"Hajm va sig'im" (5-sinf matematika) sarguzashtida faol qatnashib, ${profile.stars} ta yulduz to'pladi!`,
        ru: `Активно участвовал(а) в курсе «Объём и вместимость» (5 класс) и собрал(а) ${profile.stars} звёзд!`,
        en: `Actively explored the Grade 5 Volume & Capacity adventure and earned ${profile.stars} stars!`,
      }[lang];

  const downloadPngCertificate = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 820;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 1200, 820);
    grad.addColorStop(0, '#F0F9FF');
    grad.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 820);

    // Double ornamental border
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 14;
    ctx.strokeRect(32, 32, 1136, 756);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 1096, 716);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0369A1';
    ctx.font = 'bold 52px sans-serif';
    ctx.fillText(certHeading, 600, 165);

    ctx.fillStyle = '#0C2340';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(
      `${profile.name}${profile.className ? ` (${profile.className})` : ''}`,
      600,
      305,
    );

    // Wrap body text cleanly
    ctx.fillStyle = '#1E293B';
    ctx.font = '600 30px sans-serif';
    const words = certBody.split(' ');
    let line = '';
    let y = 395;
    for (const w of words) {
      const test = `${line}${w} `;
      if (ctx.measureText(test).width > 920) {
        ctx.fillText(line.trim(), 600, y);
        line = `${w} `;
        y += 46;
      } else {
        line = test;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), 600, y);

    ctx.fillStyle = '#0284C7';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(`⭐ ${profile.stars}   ·   🏆 ${profile.badges.length}/7   ·   📅 ${dateStr}`, 600, 675);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `certificate-${profile.name.toLowerCase().replace(/\s+/g, '-')}.png`;
    a.click();
  };

  const allBadgeIds = Object.keys(BADGE_META) as BadgeId[];

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
      {/* Stats & Badges Dashboard (hidden on print) */}
      <div className="no-print space-y-6">
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-amber-200 bg-white p-4 dark:border-amber-900/60 dark:bg-slate-900">
            <div className="text-xs font-bold text-slate-500">
              { { uz: 'Jami yulduzlar', ru: 'Всего звёзд', en: 'Total Stars' }[lang] }
            </div>
            <div className="font-math mt-1 flex items-center gap-1.5 text-3xl font-extrabold text-amber-600">
              <Star className="h-6 w-6 fill-amber-400 text-amber-500" />
              {profile.stars}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-white p-4 dark:border-sky-800 dark:bg-slate-900">
            <div className="text-xs font-bold text-slate-500">
              { { uz: 'Tugallangan darslar', ru: 'Пройдено уроков', en: 'Lessons Done' }[lang] }
            </div>
            <div className="font-math mt-1 text-3xl font-extrabold text-sky-700 dark:text-sky-300">
              {profile.completedLessons.length}/5
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-white p-4 dark:border-emerald-900 dark:bg-slate-900">
            <div className="text-xs font-bold text-slate-500">
              { { uz: 'Yechilgan mashqlar', ru: 'Решено задач', en: 'Practice Solved' }[lang] }
            </div>
            <div className="font-math mt-1 text-3xl font-extrabold text-emerald-600">
              {profile.practiceSolved}
            </div>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-white p-4 dark:border-indigo-900 dark:bg-slate-900">
            <div className="text-xs font-bold text-slate-500">
              { { uz: 'Poyga rekordi', ru: 'Рекорд гонки', en: 'Race Best' }[lang] }
            </div>
            <div className="font-math mt-1 text-3xl font-extrabold text-indigo-600 dark:text-indigo-300">
              {profile.bestConverterScore}
            </div>
          </div>
        </div>

        {/* Badges */}
        <section className="rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900">
          <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
            🏅 { { uz: 'Nishonlar kolleksiyasi', ru: 'Коллекция значков', en: 'Badge Collection' }[lang] }
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {allBadgeIds.map((bid) => {
              const earned = profile.badges.includes(bid);
              const meta = BADGE_META[bid];
              return (
                <div
                  key={bid}
                  className={`rounded-2xl border p-4 transition-all ${
                    earned
                      ? 'border-amber-300 bg-amber-50/70 dark:border-amber-700 dark:bg-amber-950/30'
                      : 'border-slate-200 bg-slate-50/70 opacity-55 dark:border-slate-800 dark:bg-slate-800/50'
                  }`}
                >
                  <div className="text-3xl">{meta.icon}</div>
                  <div className="mt-2 font-display text-base font-extrabold text-slate-900 dark:text-white">
                    {meta.title[lang]}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {meta.desc[lang]}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Test History */}
        {profile.testHistory.length > 0 && (
          <section className="rounded-3xl border border-sky-200 bg-white p-6 shadow-sm dark:border-sky-800 dark:bg-slate-900">
            <h2 className="font-display text-xl font-extrabold text-slate-900 dark:text-white">
              📊 { { uz: 'Testlar tarixi', ru: 'История тестов', en: 'Test History' }[lang] }
            </h2>
            <div className="mt-3 space-y-2">
              {[...profile.testHistory].reverse().map((t) => (
                <div
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50 px-4 py-2.5 text-sm font-bold dark:border-slate-800 dark:bg-slate-800"
                >
                  <span>{new Date(t.dateISO).toLocaleString()}</span>
                  <span className="font-math text-sky-700 dark:text-sky-300">
                    {t.score}/{t.total} ({t.percent}%) ·{' '}
                    { { uz: 'Baho:', ru: 'Оценка:', en: 'Grade:' }[lang] } {t.grade}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Printable Certificate */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white">
            🎓 { { uz: 'Sertifikat', ru: 'Сертификат', en: 'Certificate' }[lang] }
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={downloadPngCertificate}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-4 text-sm font-extrabold text-white hover:bg-sky-500"
            >
              <Download className="h-4 w-4" />
              PNG
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-extrabold text-white hover:bg-emerald-500"
            >
              <Printer className="h-4 w-4" />
              { { uz: 'Chop etish / PDF', ru: 'Печать / PDF', en: 'Print / PDF' }[lang] }
            </button>
          </div>
        </div>

        <div className="print-certificate relative overflow-hidden rounded-3xl border-8 border-double border-sky-500 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-8 text-center text-slate-900 shadow-lg sm:p-12">
          <div className="mx-auto flex max-w-2xl flex-col items-center">
            <div className="flex items-center gap-3">
              <Award className="h-10 w-10 text-amber-500" />
              <Mascot size={64} mood="cheering" />
              <Award className="h-10 w-10 text-amber-500" />
            </div>

            <div className="font-display mt-3 text-3xl font-extrabold tracking-wide text-sky-800 sm:text-4xl">
              {certHeading}
            </div>

            <div className="mt-5 font-display text-4xl font-extrabold text-slate-900 sm:text-5xl">
              {profile.name}
              {profile.className ? ` · ${profile.className}` : ''}
            </div>

            <p className="mt-4 text-lg leading-relaxed font-semibold text-slate-700">
              {certBody}
            </p>

            <div className="font-math mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-sky-200 pt-5 text-sm font-bold text-sky-900">
              <span>⭐ {profile.stars}</span>
              <span>🏅 {profile.badges.length}/7</span>
              <span>📅 {dateStr}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
