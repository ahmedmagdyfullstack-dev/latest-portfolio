import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type AudioContextValue = {
  enabled: boolean;
  ready: boolean;
  toggleAudio: () => Promise<void>;
  playHover: () => void;
  playClick: () => void;
};

const AUDIO_STORAGE_KEY = "portfolio-audio-enabled";
const AMBIENT_PROGRESSION = [
  [220, 277.18, 329.63],
  [196, 246.94, 293.66],
  [174.61, 220, 261.63],
  [196, 246.94, 311.13],
];

const PortfolioAudioContext = createContext<AudioContextValue | null>(null);

const createNoiseBuffer = (context: AudioContext) => {
  const buffer = context.createBuffer(
    1,
    context.sampleRate * 1.5,
    context.sampleRate
  );
  const channelData = buffer.getChannelData(0);

  for (let index = 0; index < channelData.length; index += 1) {
    channelData[index] = Math.random() * 2 - 1;
  }

  return buffer;
};

export const AudioProvider = ({ children }: PropsWithChildren) => {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(AUDIO_STORAGE_KEY) === "true";
  });
  const [ready, setReady] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const fxGainRef = useRef<GainNode | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const ambientLoopRef = useRef<number | null>(null);
  const progressionIndexRef = useRef(0);
  const hoverAtRef = useRef(0);
  const lastHoverTargetRef = useRef<Element | null>(null);

  const ensureAudioGraph = () => {
    if (audioContextRef.current) {
      return audioContextRef.current;
    }

    const ContextConstructor =
      window.AudioContext ||
      (window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }).webkitAudioContext;

    if (!ContextConstructor) {
      return null;
    }

    const context = new ContextConstructor();
    const masterGain = context.createGain();
    const ambientGain = context.createGain();
    const fxGain = context.createGain();

    masterGain.gain.value = 0.65;
    ambientGain.gain.value = 0;
    fxGain.gain.value = 0.18;

    ambientGain.connect(masterGain);
    fxGain.connect(masterGain);
    masterGain.connect(context.destination);

    audioContextRef.current = context;
    masterGainRef.current = masterGain;
    ambientGainRef.current = ambientGain;
    fxGainRef.current = fxGain;
    noiseBufferRef.current = createNoiseBuffer(context);
    setReady(true);

    return context;
  };

  const scheduleTone = ({
    frequency,
    startTime,
    duration,
    gain,
    type = "sine",
    detune = 0,
  }: {
    frequency: number;
    startTime: number;
    duration: number;
    gain: number;
    type?: OscillatorType;
    detune?: number;
  }) => {
    const context = audioContextRef.current;
    const targetGain = ambientGainRef.current ?? fxGainRef.current;

    if (!context || !targetGain) {
      return;
    }

    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    oscillator.detune.value = detune;

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.18);
    gainNode.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + duration
    );

    oscillator.connect(gainNode);
    gainNode.connect(targetGain);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration + 0.05);
  };

  const playNoiseWash = (startTime: number, duration: number) => {
    const context = audioContextRef.current;
    const ambientGain = ambientGainRef.current;
    const noiseBuffer = noiseBufferRef.current;

    if (!context || !ambientGain || !noiseBuffer) {
      return;
    }

    const noiseSource = context.createBufferSource();
    const noiseGain = context.createGain();
    const noiseFilter = context.createBiquadFilter();

    noiseSource.buffer = noiseBuffer;
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.setValueAtTime(900, startTime);
    noiseGain.gain.setValueAtTime(0.0001, startTime);
    noiseGain.gain.linearRampToValueAtTime(0.018, startTime + 0.65);
    noiseGain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + duration
    );

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ambientGain);

    noiseSource.start(startTime);
    noiseSource.stop(startTime + duration + 0.1);
  };

  const playAmbientPhrase = () => {
    const context = audioContextRef.current;
    const ambientGain = ambientGainRef.current;

    if (!context || !ambientGain) {
      return;
    }

    const progression =
      AMBIENT_PROGRESSION[
        progressionIndexRef.current % AMBIENT_PROGRESSION.length
      ];
    const startTime = context.currentTime + 0.05;
    const duration = 4.25;

    progression.forEach((frequency, index) => {
      scheduleTone({
        frequency,
        startTime: startTime + index * 0.04,
        duration,
        gain: index === 0 ? 0.024 : 0.018,
        type: index === 2 ? "triangle" : "sine",
        detune: index === 1 ? -4 : 0,
      });
      scheduleTone({
        frequency: frequency * 2,
        startTime: startTime + 0.12 + index * 0.03,
        duration: 2.6,
        gain: 0.0045,
        type: "triangle",
        detune: index === 0 ? 6 : 0,
      });
    });

    playNoiseWash(startTime, duration);
    progressionIndexRef.current += 1;
  };

  const startAmbient = () => {
    const context = ensureAudioGraph();
    const ambientGain = ambientGainRef.current;

    if (!context || !ambientGain || ambientLoopRef.current !== null) {
      return;
    }

    ambientGain.gain.cancelScheduledValues(context.currentTime);
    ambientGain.gain.setValueAtTime(ambientGain.gain.value, context.currentTime);
    ambientGain.gain.linearRampToValueAtTime(0.42, context.currentTime + 1.4);

    playAmbientPhrase();
    ambientLoopRef.current = window.setInterval(playAmbientPhrase, 3800);
  };

  const stopAmbient = () => {
    const context = audioContextRef.current;
    const ambientGain = ambientGainRef.current;

    if (ambientLoopRef.current !== null) {
      window.clearInterval(ambientLoopRef.current);
      ambientLoopRef.current = null;
    }

    if (!context || !ambientGain) {
      return;
    }

    ambientGain.gain.cancelScheduledValues(context.currentTime);
    ambientGain.gain.setValueAtTime(ambientGain.gain.value, context.currentTime);
    ambientGain.gain.linearRampToValueAtTime(0.0001, context.currentTime + 0.4);
  };

  const playHover = () => {
    const context = audioContextRef.current;
    const fxGain = fxGainRef.current;

    if (!enabled || !context || !fxGain || context.state !== "running") {
      return;
    }

    const startTime = context.currentTime + 0.01;
    const oscillator = context.createOscillator();
    const oscillator2 = context.createOscillator();
    const gainNode = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(680, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(960, startTime + 0.12);

    oscillator2.type = "sine";
    oscillator2.frequency.setValueAtTime(1020, startTime);
    oscillator2.frequency.exponentialRampToValueAtTime(1420, startTime + 0.08);

    filter.type = "highpass";
    filter.frequency.value = 420;

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.018);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

    oscillator.connect(filter);
    oscillator2.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(fxGain);

    oscillator.start(startTime);
    oscillator2.start(startTime);
    oscillator.stop(startTime + 0.18);
    oscillator2.stop(startTime + 0.12);
  };

  const playClick = () => {
    const context = audioContextRef.current;
    const fxGain = fxGainRef.current;

    if (!enabled || !context || !fxGain || context.state !== "running") {
      return;
    }

    const startTime = context.currentTime + 0.01;
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(240, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(420, startTime + 0.06);
    oscillator.frequency.exponentialRampToValueAtTime(300, startTime + 0.13);

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(0.18, startTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.18);

    oscillator.connect(gainNode);
    gainNode.connect(fxGain);

    oscillator.start(startTime);
    oscillator.stop(startTime + 0.2);
  };

  const activateAudio = async () => {
    const context = ensureAudioGraph();

    if (!context) {
      return;
    }

    if (context.state !== "running") {
      await context.resume();
    }

    startAmbient();
  };

  const toggleAudio = async () => {
    const nextEnabled = !enabled;
    setEnabled(nextEnabled);
    window.localStorage.setItem(AUDIO_STORAGE_KEY, `${nextEnabled}`);

    if (!nextEnabled) {
      stopAmbient();
      return;
    }

    await activateAudio();
    playClick();
  };

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const unlockAudio = () => {
      activateAudio();
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) {
      lastHoverTargetRef.current = null;
      return;
    }

    const handlePointerOver = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest(
        "a, button, [data-cursor]"
      );

      if (!target) {
        return;
      }

      const currentTime = Date.now();
      if (
        target === lastHoverTargetRef.current ||
        currentTime - hoverAtRef.current < 90
      ) {
        return;
      }

      hoverAtRef.current = currentTime;
      lastHoverTargetRef.current = target;
      playHover();
    };

    const handleClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest("a, button");

      if (!target) {
        return;
      }

      playClick();
    };

    const handlePointerLeave = () => {
      lastHoverTargetRef.current = null;
    };

    document.addEventListener("mouseover", handlePointerOver);
    document.addEventListener("click", handleClick, true);
    document.addEventListener("pointerdown", handlePointerLeave, true);

    return () => {
      document.removeEventListener("mouseover", handlePointerOver);
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("pointerdown", handlePointerLeave, true);
    };
  }, [enabled]);

  useEffect(() => {
    return () => {
      stopAmbient();
      audioContextRef.current?.close();
    };
  }, []);

  return (
    <PortfolioAudioContext.Provider
      value={{ enabled, ready, toggleAudio, playHover, playClick }}
    >
      {children}
    </PortfolioAudioContext.Provider>
  );
};

export const usePortfolioAudio = () => {
  const context = useContext(PortfolioAudioContext);

  if (!context) {
    throw new Error("usePortfolioAudio must be used inside AudioProvider");
  }

  return context;
};
