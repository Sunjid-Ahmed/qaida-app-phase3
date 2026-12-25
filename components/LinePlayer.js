import { useRef, useState } from "react";

export default function LinePlayer({ line, hasAudio, isActive, isPlaying, isPaused, showPronunciation = true, onPlay }) {
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  async function toggleRecording() {
    if (recording) {
      mediaRecorderRef.current?.stop();
      setRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
    } catch {
      alert("মাইক্রোফোন অনুমতি পাওয়া যায়নি।");
    }
  }

  return (
    <div
      id={`qaida-line-${line.id}`}
      className={`islamic-card reader-card ayah-anchor rounded-3xl border p-4 mb-3 transition-all ${
        isActive
          ? "is-active border-gold bg-gold-soft/30 dark:bg-teal/30"
          : "border-teal/20 dark:border-gold-soft/20"
      }`}
    >
      <span className="corner-motif corner-motif-left" aria-hidden="true">✦</span>
      <span className="corner-motif corner-motif-right" aria-hidden="true">✦</span>
      <div className="flex flex-col items-center text-center gap-1">
        <div className="arabic-text text-4xl">{line.arabic}</div>
        {showPronunciation && (
          <div className="font-semibold">
            <span className="text-xs opacity-60 font-normal">উচ্চারণ: </span>
            {line.banglaPronunciation}
          </div>
        )}
        {line.makhrajNoteBn && (
          <div className="text-xs opacity-70 max-w-[320px]">{line.makhrajNoteBn}</div>
        )}
        {line.shapes && (
          <div className="mt-2 flex items-stretch justify-center gap-2" dir="rtl">
            {[
              ["শুরুতে", line.shapes.initial],
              ["মাঝে", line.shapes.medial],
              ["শেষে", line.shapes.final],
            ].map(([label, form]) => (
              <div
                key={label}
                className="rounded-2xl border border-teal/20 dark:border-gold-soft/20 px-4 py-2 min-w-[76px]"
              >
                <div className="arabic-text text-3xl leading-snug">{form}</div>
                <div className="text-[11px] opacity-60" dir="ltr">{label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {hasAudio && (
          <button
            onClick={onPlay}
            className="px-3 py-1.5 rounded-full bg-teal text-parchment text-sm dark:bg-gold dark:text-ink"
          >
            {isPlaying ? "⏸ বিরতি দিন" : isPaused ? "▶ আবার চালান" : "▶ শুনুন"}
          </button>
        )}

        <button
          onClick={toggleRecording}
          className={`px-3 py-1.5 rounded-full text-sm border ${
            recording ? "bg-red-500 text-white border-red-500" : "border-teal/40 dark:border-gold-soft/40"
          }`}
        >
          {recording ? "■ থামান" : "🎙 আমার কণ্ঠ রেকর্ড করুন"}
        </button>

        {recordedUrl && <audio controls src={recordedUrl} className="h-8" />}
      </div>
    </div>
  );
}
