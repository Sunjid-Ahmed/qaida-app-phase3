import { useState } from "react";
import { useAuth } from "../components/AuthContext";
import { signInWithEmail, signOut } from "../lib/syncProgress";

export default function Account() {
  const { user, configured, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  if (!configured) {
    return (
      <div>
        <h1 className="text-xl font-semibold mb-3">অ্যাকাউন্ট</h1>
        <p className="text-sm opacity-80">
          এখনো Supabase কনফিগার করা হয়নি, তাই প্রোগ্রেস আপাতত আপনার ব্রাউজারেই
          (localStorage) সেভ হচ্ছে — এটা কাজ করার জন্য সাইন ইন করার দরকার নেই।
          একাধিক ডিভাইসে প্রোগ্রেস সিঙ্ক করতে চাইলে README_BN.md-এর Phase 2
          অংশে Supabase সেটআপ ধাপ অনুসরণ করুন।
        </p>
      </div>
    );
  }

  if (loading) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmail(email);
      setSent(true);
    } catch (err) {
      setError("সাইন ইন লিংক পাঠানো যায়নি। আবার চেষ্টা করুন।");
    }
  }

  if (user) {
    return (
      <div>
        <h1 className="text-xl font-semibold mb-3">অ্যাকাউন্ট</h1>
        <p className="text-sm mb-4">সাইন ইন করা আছে: {user.email}</p>
        <button
          onClick={() => signOut()}
          className="px-4 py-2 rounded-full border border-teal/40 dark:border-gold-soft/40 text-sm"
        >
          লগ আউট
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-semibold mb-3">সাইন ইন করুন</h1>
      <p className="text-sm opacity-70 mb-4">
        ইমেইল দিন — একটি সাইন-ইন লিংক পাঠানো হবে (পাসওয়ার্ড লাগবে না)। এতে
        আপনার প্রোগ্রেস, বুকমার্ক ও স্ট্রিক সব ডিভাইসে সিঙ্ক থাকবে।
      </p>
      {sent ? (
        <p className="text-sm text-teal dark:text-gold-soft">
          লিংক পাঠানো হয়েছে — আপনার ইমেইল চেক করুন।
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-lg border border-teal/30 dark:border-gold-soft/30 bg-transparent px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-full bg-teal text-parchment dark:bg-gold dark:text-ink text-sm"
          >
            লিংক পাঠান
          </button>
        </form>
      )}
      {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
    </div>
  );
}
