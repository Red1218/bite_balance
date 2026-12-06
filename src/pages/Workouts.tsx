import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BarChart3, ChevronLeft, ChevronRight, Loader2, Play, Plus } from 'lucide-react';
import MenuButton from '@/components/MenuButton';
import { useWorkoutDraft, useWorkouts } from '@/hooks/useWorkouts';
import { cn } from '@/lib/utils';
import { dayKey, draftFromRoutine, monthWeeks, nextRoutine, onDay, weekStreak, type Draft, type Routine } from '@/lib/workouts';

const shortDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

const emptyName = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Morning workout' : h < 17 ? 'Afternoon workout' : 'Evening workout';
};

// Home: this month's gym days on a calendar (tap a day to see or log it), then the routines to log.
const Workouts = () => {
  const navigate = useNavigate();
  const [draft, setDraft] = useWorkoutDraft();
  const { workouts, routines, loading, error } = useWorkouts();
  const [discarding, setDiscarding] = useState(false);
  const now = new Date();
  const [month, setMonth] = useState({ y: now.getFullYear(), m: now.getMonth() });

  const start = (d: Draft) => {
    setDraft(d);
    navigate('/workouts/log');
  };
  const startOn = (key: string) => start({ id: crypto.randomUUID(), name: emptyName(), startedAt: onDay(new Date().toISOString(), key), exercises: [] });
  const startRoutine = (r: Routine) => start(draftFromRoutine(crypto.randomUUID(), new Date().toISOString(), r));

  // The newest workout on each day, to open from the calendar. `workouts` is newest first.
  const byDay = new Map<string, string>();
  for (const w of workouts) {
    const k = dayKey(Date.parse(w.started_at));
    if (!byDay.has(k)) byDay.set(k, w.id);
  }
  const weeks = monthWeeks(workouts, month.y, month.m, now.getTime());
  const gymDays = weeks.flat().filter((d) => d.inMonth && d.trained).length;
  const isThisMonth = month.y === now.getFullYear() && month.m === now.getMonth();
  const streak = weekStreak(workouts, now.getTime());
  // shortcut: only the latest 60 workouts are loaded, so going back stops at the oldest one's month; load by month if that ever cuts off history.
  const oldest = workouts.length ? new Date(workouts[workouts.length - 1].started_at) : now;
  const canGoBack = month.y * 12 + month.m > oldest.getFullYear() * 12 + oldest.getMonth();
  const shift = (by: number) => setMonth(({ y, m }) => ({ y: y + Math.floor((m + by) / 12), m: (m + by + 12) % 12 }));
  const monthName = new Date(month.y, month.m, 1).toLocaleDateString('en-GB', { month: 'long', year: month.y === now.getFullYear() ? undefined : 'numeric' });

  const sorted = [...routines].sort((a, b) => a.position - b.position);
  const next = nextRoutine(routines, workouts);
  const lastDone = (r: Routine) => workouts.find((w) => w.routine_id === r.id)?.started_at;

  if (loading && workouts.length === 0 && !draft) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="flex h-14 items-center gap-1">
        <MenuButton />
        <h1 className="ml-2 flex-1 font-display text-2xl font-semibold tracking-tight">Workouts</h1>
        <Link to="/workouts/stats" aria-label="Gym stats" className="flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground">
          <BarChart3 className="h-5 w-5" />
        </Link>
      </div>

      {error && <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-3 text-sm text-destructive">{error}</div>}

      {draft && (
        <section className="space-y-3 rounded-[28px] bg-chart-fiber/15 p-[18px]">
          <span className="text-[13px] font-bold text-chart-fiber">In progress</span>
          <div className="font-display text-[28px] font-bold leading-none">{draft.name}</div>
          <div className="text-[13px] text-muted-foreground">
            {shortDate(draft.startedAt)}, {draft.exercises.length} {draft.exercises.length === 1 ? 'exercise' : 'exercises'}
          </div>
          <button type="button" onClick={() => navigate('/workouts/log')} className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-chart-fiber text-[17px] font-bold text-background">
            <Play className="h-[18px] w-[18px] fill-current" /> Resume workout
          </button>
          <button
            type="button"
            onClick={() => (discarding ? (setDraft(null), setDiscarding(false)) : setDiscarding(true))}
            className={cn('h-11 w-full rounded-full text-sm font-semibold', discarding ? 'bg-destructive text-destructive-foreground' : 'text-destructive')}
          >
            {discarding ? 'Tap again to discard it' : 'Discard workout'}
          </button>
        </section>
      )}

      <section className="space-y-2 rounded-3xl bg-card px-3.5 pb-3.5 pt-2">
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Previous month" disabled={!canGoBack} onClick={() => shift(-1)} className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full disabled:opacity-30">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <h2 className="min-w-0 flex-1 truncate font-display text-lg font-bold">{monthName}</h2>
          {isThisMonth ? (
            <span className="text-sm text-muted-foreground">
              <b className="text-chart-fiber">{gymDays}</b> gym {gymDays === 1 ? 'day' : 'days'}
              {streak > 0 && (
                <>
                  {' '}· <b className="text-chart-steps">{streak}-week</b> streak
                </>
              )}
            </span>
          ) : (
            <>
              <span className="text-sm text-muted-foreground">
                <b className="text-chart-fiber">{gymDays}</b> gym {gymDays === 1 ? 'day' : 'days'}
              </span>
              <button type="button" aria-label="Next month" onClick={() => shift(1)} className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full">
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
        <div className="grid grid-cols-7 gap-[5px]">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} aria-hidden className="text-center text-xs text-muted-foreground">
              {d}
            </span>
          ))}
          {weeks.flat().map((d) => {
            const workoutId = byDay.get(d.key);
            const canLog = !d.future && !draft;
            const label = new Date(`${d.key}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
            return (
              <button
                key={d.key}
                type="button"
                disabled={!workoutId && !canLog}
                aria-label={workoutId ? `${label}, open workout` : canLog ? `${label}, log a workout` : label}
                onClick={() => (workoutId ? navigate(`/workouts/${workoutId}`) : startOn(d.key))}
                className={cn(
                  'h-10 rounded-[10px] text-sm tabular-nums disabled:cursor-default',
                  d.trained ? 'bg-chart-fiber font-bold text-background' : d.future ? 'border border-dashed border-border text-muted-foreground/60' : 'bg-muted',
                  !d.inMonth && !d.trained && 'bg-transparent text-muted-foreground/40',
                  d.today && 'ring-2 ring-primary ring-offset-1 ring-offset-card font-bold'
                )}
              >
                {d.date}
              </button>
            );
          })}
        </div>
        <p className="text-[13px] text-muted-foreground">
          {draft ? 'Tap a green day to see that workout.' : 'Tap a green day to see that workout, or any other day to log one on it.'}
        </p>
      </section>

      <div className="space-y-1">
        <h2 className="pb-1 pt-1 font-display text-xl font-semibold">Routines</h2>
        {sorted.length === 0 && <p className="pb-2 text-sm text-muted-foreground">Save a set list you repeat, like Push, Pull or Legs, and log it in one tap.</p>}
        <div className="divide-y divide-border">
          {sorted.map((r, i) => {
            const isNext = r.id === next?.id;
            const done = lastDone(r);
            return (
              <div key={r.id} className="flex min-h-[56px] items-center gap-3">
                <button type="button" onClick={() => navigate(`/workouts/routines/${r.id}`)} className="flex min-h-[56px] min-w-0 flex-1 items-center gap-3 text-left" aria-label={`Edit ${r.name}`}>
                  <span className="w-5 flex-none text-sm font-bold text-muted-foreground tabular-nums">{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold">{r.name}</span>
                    <span className={cn('block text-xs', isNext ? 'font-semibold text-primary' : 'text-muted-foreground')}>
                      {isNext ? 'Next up' : done ? `Last done ${shortDate(done)}` : 'Not done yet'}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!!draft}
                  onClick={() => startRoutine(r)}
                  aria-label={`Log ${r.name}`}
                  className={cn('h-10 flex-none rounded-full px-4 text-sm font-bold disabled:opacity-40', isNext ? 'bg-primary text-primary-foreground' : 'bg-muted')}
                >
                  Log
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" disabled={!!draft} onClick={() => startOn(dayKey(Date.now()))} className="h-[52px] rounded-full bg-muted text-sm font-bold disabled:opacity-40">
          Empty workout
        </button>
        <button type="button" onClick={() => navigate('/workouts/routines/new')} className="flex h-[52px] items-center justify-center gap-1.5 rounded-full bg-muted text-sm font-bold">
          <Plus className="h-4 w-4" strokeWidth={2.6} /> New routine
        </button>
      </div>
    </div>
  );
};

export default Workouts;
