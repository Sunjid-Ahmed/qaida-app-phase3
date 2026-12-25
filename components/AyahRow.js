import { useRef, useState } from "react";

export default function AyahRow({
  ayah,
  tajweedHtml,
  scriptMode,
  activeWordIndex,
  isActiveAyah,
  onPlayAyah,
  onPlayWord,
}) {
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
      className={`rounded-xl border p-4 mb-3 ${
        isActiveAyah
          ? "border-gold bg-gold-soft/30 dark:bg-teal/30"
          : "border-teal/20 dark:border-gold-soft/20"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs opacity-50 mt-1">{ayah.verseNumber}</span>

        {scriptMode === "tajweed" ? (
          <div
            className="arabic-text text-3xl leading-loose flex-1 text-right"
            dangerouslySetInnerHTML={{ __html: tajweedHtml || ayah.textIndopak }}
          />
        ) : (
          <div className="arabic-text text-3xl leading-loose flex-1 text-right flex flex-wrap justify-end gap-x-1">
            {ayah.words.map((w) => (
              <button
                key={w.position}
                onClick={() => onPlayWord(w.position)}
                className={`rounded px-0.5 ${
                  isActiveAyah && activeWordIndex === w.position
                    ? "bg-gold text-ink dark:bg-gold dark:text-ink"
                    : ""
                }`}
              >
                {w.textIndopak}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="text-sm mt-2 opacity-90" dir="auto">
        {ayah.translationHtml}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          onClick={onPlayAyah}
          className="px-3 py-1.5 rounded-full bg-teal text-parchment text-sm dark:bg-gold dark:text-ink"
        >
          ▶ পুরো আয়াত শুনুন
        </button>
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
