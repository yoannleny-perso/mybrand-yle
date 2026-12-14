// One pass through the demo. These are illustrated examples, never live lookups.
const frames = [
  { scene: 0, duration: 9000 },
  { scene: 1, duration: 5500, probe: 0 },
  { scene: 1, duration: 6000, probe: 1 },
  { scene: 1, duration: 5500, probe: 2 },
  { scene: 2, duration: 6000, complete: false },
  { scene: 2, duration: 6500, complete: true },
];

export class PolarisTour extends HTMLElement {
  private cleanup?: () => void;

  connectedCallback() {
    this.cleanup?.();
    const steps = [...this.querySelectorAll<HTMLButtonElement>('[data-step]')];
    const scenes = this.querySelectorAll<HTMLElement>('.scene');
    const play = this.querySelector<HTMLButtonElement>('[data-play]')!;
    const probes = this.querySelectorAll<HTMLButtonElement>('[data-probe]');
    const answers = this.querySelectorAll<HTMLElement>('[data-evidence]');
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listeners = new AbortController();
    const { signal } = listeners;
    let playing = !media.matches;
    let finished = false;
    let inView = false;
    let progress: Animation | undefined;

    const sync = () => {
      const running = playing && inView && !document.hidden && !media.matches;
      this.toggleAttribute('data-playing', playing);
      this.style.setProperty('--motion', running ? 'running' : 'paused');
      play.ariaLabel = (finished ? play.dataset.replay : playing ? play.dataset.pause : play.dataset.play)!;
      play.title = play.ariaLabel;
      if (running) progress?.play();
      else if (!finished) progress?.pause();
    };
    const pause = () => { playing = false; sync(); };
    const show = (index: number) => {
      progress?.cancel();
      const { scene, duration, probe, complete } = frames[index];
      finished = false;
      steps.forEach((step, i) => {
        step.setAttribute('aria-pressed', String(i === scene));
        steps[i].toggleAttribute('data-past', i < scene);
        scenes[i].hidden = i !== scene;
      });
      if (probe !== undefined) {
        probes.forEach((button, i) => {
          button.setAttribute('aria-pressed', String(i === probe));
          answers[i].hidden = i !== probe;
        });
        scenes[1].dataset.verdict = answers[probe].classList.contains('excluded') ? 'reject' : 'accept';
      }
      if (complete !== undefined) {
        this.toggleAttribute('data-complete', complete);
        this.querySelector('[data-score]')!.textContent = complete ? '69' : '51';
        const profile = this.closest('article')?.querySelector<HTMLImageElement>('[data-profile]');
        if (profile) {
          profile.src = complete ? profile.dataset.full! : profile.dataset.partial!;
          profile.alt = complete ? profile.dataset.fullAlt! : profile.dataset.partialAlt!;
        }
      }

      // Use the progress line itself as the clock, so pause and resume stay in sync.
      const segments = frames.filter(frame => frame.scene === scene);
      const start = segments.indexOf(frames[index]);
      const scale = (offset: number) => 'scaleX(' + offset / segments.length + ')';
      progress = steps[scene].querySelector('.progress')!.animate(
        { transform: [scale(start), scale(start + 1)] },
        { duration, fill: 'both' },
      );
      progress.onfinish = () => {
        if (index + 1 < frames.length) show(index + 1);
        else { finished = true; pause(); }
      };
      sync();
    };

    for (const [i, step] of steps.entries()) {
      step.addEventListener('click', () => {
        pause();
        show(frames.findIndex(frame => frame.scene === i));
      }, { signal });
      step.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const index = event.key === 'Home' ? 0 : event.key === 'End' ? steps.length - 1
          : (i + (event.key === 'ArrowRight' ? 1 : -1) + steps.length) % steps.length;
        steps[index].focus();
        steps[index].click();
      }, { signal });
    }
    play.addEventListener('click', () => {
      playing = !playing;
      if (finished) show(0);
      else sync();
    }, { signal });
    probes.forEach((probe, i) => probe.addEventListener('click', () => {
      pause();
      show(frames.findIndex(frame => frame.probe === i));
    }, { signal }));
    this.querySelector('[data-week]')!.addEventListener('click', () => {
      pause();
      const addWeek = !this.hasAttribute('data-complete');
      show(frames.findIndex(frame => frame.complete === addWeek));
    }, { signal });
    this.addEventListener('focusin', event => {
      if (event.target !== play) pause();
    }, { signal });
    media.addEventListener('change', pause, { signal });
    document.addEventListener('visibilitychange', sync, { signal });
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .35;
      sync();
    }, { threshold: .35 });
    observer.observe(this);
    this.cleanup = () => { progress?.cancel(); listeners.abort(); observer.disconnect(); };
    show(0);
    this.setAttribute('data-ready', '');
  }

  disconnectedCallback() { this.cleanup?.(); }
}
