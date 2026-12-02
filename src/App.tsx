import { useEffect, useState } from 'react';
import {
  BadgeId,
  Difficulty,
  Language,
  StationId,
  StudentProfile,
  TestResultRecord,
} from './types';
import {
  clearProfileStorage,
  createDefaultProfile,
  loadProfile,
  saveProfile,
} from './utils/storage';
import { sound } from './utils/sound';
import { UI_TEXT } from './i18n/translations';
import { Header } from './components/Header';
import { StartScreen } from './components/StartScreen';
import { LearningMap } from './components/LearningMap';
import { SettingsModal } from './components/SettingsModal';
import { TheoryLessons } from './components/TheoryLessons';
import { PracticeSection } from './components/PracticeSection';
import { GamesSection } from './components/GamesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FinalTestSection } from './components/FinalTestSection';
import { ResultsCertificateSection } from './components/ResultsCertificateSection';
import { CelebrationBurst } from './components/CelebrationBurst';

export default function App() {
  const [savedOnBoot] = useState<StudentProfile | null>(() => loadProfile());
  const [profile, setProfile] = useState<StudentProfile>(
    () => savedOnBoot ?? createDefaultProfile(),
  );
  const [hasEnteredApp, setHasEnteredApp] = useState(false);
  const [activeStation, setActiveStation] = useState<StationId | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [openTeamDirectly, setOpenTeamDirectly] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const triggerCelebrate = () => setBurstKey((k) => k + 1);

  // Sync HTML theme class, font scale, sound mute, and document title
  useEffect(() => {
    const root = document.documentElement;
    if (profile.theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');

    if (profile.fontScale === 'large') root.classList.add('font-large');
    else root.classList.remove('font-large');

    sound.setMuted(profile.muted);
    document.title = `${UI_TEXT.appName[profile.language]} — ${UI_TEXT.appSubtitle[profile.language]}`;
  }, [profile.theme, profile.fontScale, profile.muted, profile.language]);

  const updateProfile = (
    updater:
      | Partial<StudentProfile>
      | ((prev: StudentProfile) => StudentProfile),
  ) => {
    setProfile((prev) => {
      const next =
        typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      if (next.name.trim().length >= 2) {
        saveProfile(next);
      }
      return next;
    });
  };

  const awardBadgeIfNew = (
    currentBadges: BadgeId[],
    badge: BadgeId | undefined,
  ): { badges: BadgeId[]; added: boolean } => {
    if (!badge || currentBadges.includes(badge)) {
      return { badges: currentBadges, added: false };
    }
    return { badges: [...currentBadges, badge], added: true };
  };

  const handleStartNew = (name: string, className: string) => {
    const fresh = createDefaultProfile(name, className, profile.language);
    fresh.theme = profile.theme;
    fresh.muted = profile.muted;
    fresh.fontScale = profile.fontScale;
    fresh.prefer2D = profile.prefer2D;
    saveProfile(fresh);
    setProfile(fresh);
    setHasEnteredApp(true);
    setActiveStation(null);
    sound.playSplash();
  };

  const handleContinueSaved = () => {
    setHasEnteredApp(true);
    setActiveStation(null);
    sound.playSplash();
  };

  const handleChangeLang = (lang: Language) => {
    updateProfile({ language: lang });
  };

  const handleCompleteLesson = (lessonNum: number) => {
    let earnedNew = false;
    updateProfile((prev) => {
      if (prev.completedLessons.includes(lessonNum)) {
        return prev;
      }
      earnedNew = true;
      const nextLessons = [...prev.completedLessons, lessonNum];
      const badgeCheck =
        nextLessons.includes(1) && nextLessons.includes(2)
          ? awardBadgeIfNew(prev.badges, 'cube_master')
          : { badges: prev.badges, added: false };
      return {
        ...prev,
        completedLessons: nextLessons,
        stars: prev.stars + 3,
        badges: badgeCheck.badges,
      };
    });
    if (earnedNew) triggerCelebrate();
  };

  const handlePracticeSolved = (withoutHint: boolean, diff: Difficulty) => {
    const reward = diff === 'easy' ? 2 : diff === 'medium' ? 3 : 4;
    let unlockedBadge = false;
    updateProfile((prev) => {
      const nextNoHint = withoutHint
        ? prev.practiceNoHintCount + 1
        : prev.practiceNoHintCount;
      const badgeCheck =
        nextNoHint >= 5
          ? awardBadgeIfNew(prev.badges, 'no_hints_hero')
          : { badges: prev.badges, added: false };
      if (badgeCheck.added) unlockedBadge = true;
      return {
        ...prev,
        stars: prev.stars + reward,
        practiceSolved: prev.practiceSolved + 1,
        practiceNoHintCount: nextNoHint,
        badges: badgeCheck.badges,
      };
    });
    if (unlockedBadge) triggerCelebrate();
  };

  const handleGameReward = (
    gameId: string,
    stars: number,
    badge?: BadgeId,
    converterScore?: number,
  ) => {
    let unlockedBadge = false;
    updateProfile((prev) => {
      const badgeCheck = awardBadgeIfNew(prev.badges, badge);
      if (badgeCheck.added) unlockedBadge = true;
      return {
        ...prev,
        stars: prev.stars + stars,
        gamesPlayed: {
          ...prev.gamesPlayed,
          [gameId]: (prev.gamesPlayed[gameId] ?? 0) + 1,
        },
        bestConverterScore:
          converterScore !== undefined
            ? Math.max(prev.bestConverterScore, converterScore)
            : prev.bestConverterScore,
        badges: badgeCheck.badges,
      };
    });
    if (unlockedBadge) triggerCelebrate();
  };

  const handleCompleteCase = (caseId: string) => {
    let celebrate = false;
    updateProfile((prev) => {
      if (prev.completedCases.includes(caseId)) return prev;
      celebrate = true;
      const nextCases = [...prev.completedCases, caseId];
      const badgeCheck =
        nextCases.length >= 2
          ? awardBadgeIfNew(prev.badges, 'case_explorer')
          : { badges: prev.badges, added: false };
      return {
        ...prev,
        completedCases: nextCases,
        stars: prev.stars + 5,
        badges: badgeCheck.badges,
      };
    });
    if (celebrate) triggerCelebrate();
  };

  const handleFinishTest = (record: TestResultRecord) => {
    updateProfile((prev) => {
      const badgeCheck =
        record.percent >= 86
          ? awardBadgeIfNew(prev.badges, 'test_champion')
          : { badges: prev.badges, added: false };
      const bonusStars = record.percent >= 86 ? 10 : record.percent >= 56 ? 5 : 2;
      return {
        ...prev,
        stars: prev.stars + bonusStars,
        testHistory: [...prev.testHistory, record],
        badges: badgeCheck.badges,
      };
    });
    if (record.percent >= 56) triggerCelebrate();
  };

  const handleResetAll = () => {
    clearProfileStorage();
    const fresh = createDefaultProfile('', '', profile.language);
    fresh.theme = profile.theme;
    setProfile(fresh);
    setHasEnteredApp(false);
    setActiveStation(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-cyan-50/40 to-sky-100/60 text-slate-900 dark:from-[#071629] dark:via-[#0a1d36] dark:to-[#071629] dark:text-slate-100">
      <CelebrationBurst triggerKey={burstKey} />

      <Header
        lang={profile.language}
        onChangeLang={handleChangeLang}
        theme={profile.theme}
        onToggleTheme={() =>
          updateProfile({ theme: profile.theme === 'dark' ? 'light' : 'dark' })
        }
        muted={profile.muted}
        onToggleMute={() => updateProfile({ muted: !profile.muted })}
        showBackToMap={hasEnteredApp && activeStation !== null}
        onBackToMap={() => setActiveStation(null)}
        onOpenSettings={() => setSettingsOpen(true)}
        studentName={hasEnteredApp ? profile.name : undefined}
      />

      <main className="pb-10">
        {!hasEnteredApp ? (
          <StartScreen
            lang={profile.language}
            savedProfile={savedOnBoot}
            onContinueSaved={handleContinueSaved}
            onStartNew={handleStartNew}
          />
        ) : activeStation === null ? (
          <LearningMap
            profile={profile}
            onSelectStation={(st) => {
              setActiveStation(st);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSolveDailyTeaser={() => {
              const todayKey = new Date().toISOString().slice(0, 10);
              updateProfile((prev) => ({
                ...prev,
                stars: prev.stars + 2,
                dailyTeaserSolvedDate: todayKey,
              }));
              triggerCelebrate();
            }}
          />
        ) : activeStation === 'learn' ? (
          <TheoryLessons
            profile={profile}
            onCompleteLesson={handleCompleteLesson}
            onToggle2D={() => updateProfile({ prefer2D: !profile.prefer2D })}
          />
        ) : activeStation === 'practice' ? (
          <PracticeSection
            profile={profile}
            onSolved={handlePracticeSolved}
            onUseHintStar={() =>
              updateProfile((prev) => ({ ...prev, stars: Math.max(0, prev.stars - 1) }))
            }
            onToggle2D={() => updateProfile({ prefer2D: !profile.prefer2D })}
          />
        ) : activeStation === 'games' ? (
          <GamesSection
            profile={profile}
            openTeamDirectly={openTeamDirectly}
            onClearDirectTeam={() => setOpenTeamDirectly(false)}
            onGameReward={handleGameReward}
            onToggle2D={() => updateProfile({ prefer2D: !profile.prefer2D })}
          />
        ) : activeStation === 'cases' ? (
          <CaseStudiesSection
            profile={profile}
            onCompleteCase={handleCompleteCase}
            onSaveReflection={(caseId, text) =>
              updateProfile((prev) => ({
                ...prev,
                reflections: { ...prev.reflections, [caseId]: text },
              }))
            }
            onToggle2D={() => updateProfile({ prefer2D: !profile.prefer2D })}
          />
        ) : activeStation === 'test' ? (
          <FinalTestSection
            profile={profile}
            onFinishTest={handleFinishTest}
            onGoToCertificate={() => setActiveStation('results')}
          />
        ) : (
          <ResultsCertificateSection profile={profile} />
        )}
      </main>

      {settingsOpen && (
        <SettingsModal
          profile={profile}
          onClose={() => setSettingsOpen(false)}
          onUpdateProfile={(patch) => updateProfile(patch)}
          onResetAll={handleResetAll}
          onLaunchTeamMode={() => {
            if (!hasEnteredApp && savedOnBoot?.name) {
              setHasEnteredApp(true);
            } else if (!hasEnteredApp) {
              handleStartNew('Teacher', '');
            }
            setOpenTeamDirectly(true);
            setActiveStation('games');
          }}
        />
      )}
    </div>
  );
}
