interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
  length: number;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== 'undefined' && getSpeechRecognitionCtor() !== null;
}

export interface ListenOptions {
  lang?: string;
  /**
   * Keep the microphone alive across browser silence timeouts by auto-restarting
   * the recognition session, so a long or slow utterance is never cut off.
   * Default: true
   */
  continuous?: boolean;
  /**
   * Hard ceiling for one listening session (ms). Generous so tailors can speak
   * an entire order, but prevents a runaway microphone. Default: 5 minutes.
   */
  maxSessionMs?: number;
  /** Fired for each live chunk; `fullSoFar` is everything heard this session. */
  onInterim?: (text: string, fullSoFar: string) => void;
  /** Fired with each captured phrase (never duplicated). */
  onFinal: (text: string) => void;
  onError: (reason: string) => void;
  onEnd?: () => void;
}

const DEFAULT_MAX_SESSION_MS = 5 * 60 * 1000;
const MAX_RESTARTS = 200;
const FATAL_ERRORS = new Set([
  'not-allowed',
  'service-not-allowed',
  'audio-capture',
  'language-not-supported',
]);

export function startListening(options: ListenOptions): () => void {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    options.onError('Browser speech recognition is unavailable. Use text or demo chips below.');
    return () => {};
  }

  const maxSessionMs = options.maxSessionMs ?? DEFAULT_MAX_SESSION_MS;
  const startedAt = Date.now();

  let stopped = false;
  let ended = false;
  let restarts = 0;
  /** Everything heard during this whole listening session (survives restarts). */
  let sessionText = '';
  /** Phrase captured since the last delivery. */
  let pendingText = '';
  /** Index of the last final result already folded into pendingText. */
  let deliveredIndex = 0;

  const finish = (errorWhenEmpty?: string) => {
    if (ended) return;
    ended = true;
    const pending = pendingText.trim();
    pendingText = '';
    if (pending) {
      options.onFinal(pending);
    } else if (errorWhenEmpty) {
      options.onError(errorWhenEmpty);
    }
    if (options.onEnd) options.onEnd();
  };

  const recognition = new Ctor();
  recognition.lang = options.lang ?? 'en-IN';
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.continuous = options.continuous !== false;

  recognition.onresult = (event) => {
    let appended = '';
    let interimText = '';

    for (let i = 0; i < event.results.length; i++) {
      const result = event.results[i];
      const chunk = (result[0]?.transcript ?? '').trim();
      if (result.isFinal) {
        // Only fold in finals we have not seen yet — the browser re-sends the
        // whole result list on every event, which would otherwise duplicate text.
        if (i >= deliveredIndex && chunk) {
          appended += (appended ? ' ' : '') + chunk;
          deliveredIndex = i + 1;
        }
      } else if (i >= deliveredIndex) {
        interimText += chunk;
      }
    }

    if (appended) {
      pendingText = pendingText ? `${pendingText} ${appended}` : appended;
      sessionText = sessionText ? `${sessionText} ${appended}` : appended;
      if (options.onInterim) options.onInterim(appended, sessionText.trim());
    } else if (interimText && options.onInterim) {
      const full = sessionText ? `${sessionText} ${interimText}` : interimText;
      options.onInterim(interimText, full.trim());
    }
  };

  recognition.onerror = (event) => {
    const error = event.error || '';
    if (stopped || ended) return;
    // Silence and user aborts are normal in continuous mode — onend restarts us.
    if (error === 'no-speech' || error === 'aborted') return;
    if (FATAL_ERRORS.has(error)) {
      try {
        recognition.stop();
      } catch {
        // Already stopped
      }
      finish(
        error === 'not-allowed'
          ? 'Microphone permission denied. Allow the mic and try again.'
          : `Speech recognition error: ${error}`
      );
    }
    // Anything else (e.g. network) is treated as transient: onend will retry.
  };

  recognition.onend = () => {
    if (ended) return;

    if (stopped) {
      finish('No speech detected. Please try again or use text fallback.');
      return;
    }

    // The browser ended the session (usually after a silence gap): hand what we
    // already captured to the app so parsing happens hands-free, then resume.
    const pending = pendingText.trim();
    pendingText = '';
    deliveredIndex = 0;
    if (pending) options.onFinal(pending);

    if (Date.now() - startedAt >= maxSessionMs || restarts >= MAX_RESTARTS) {
      finish();
      return;
    }

    restarts += 1;
    try {
      recognition.start();
    } catch {
      finish();
    }
  };

  try {
    recognition.start();
  } catch {
    options.onError('Microphone could not start. Please try again or use text fallback.');
    ended = true;
    if (options.onEnd) options.onEnd();
  }

  return () => {
    if (ended) return;
    stopped = true;
    try {
      recognition.stop(); // triggers onend → finish() delivers accumulated text
    } catch {
      finish('No speech detected. Please try again or use text fallback.');
    }
    // Safety net in case the browser never fires onend after stop().
    window.setTimeout(() => {
      if (!ended) finish('No speech detected. Please try again or use text fallback.');
    }, 2000);
  };
}

export function speakConfirmation(text: string, enabled: boolean, lang: string = 'en-IN'): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful no-op if speech synthesis is blocked
  }
}
