
import { useState } from "react";
import {
  getSocialSettings,
  saveSocialSettings,
} from "../../services/socialMediaService";

const platforms = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "x", label: "X" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "youtube", label: "YouTube" },
];

function SocialMediaSettings() {
  const [settings, setSettings] = useState(getSocialSettings());
  const [message, setMessage] = useState("");

  const handleChange = (key, checked) => {
    const next = { ...settings, [key]: checked };
    setSettings(next);
    saveSocialSettings(next);
    setMessage("Demo platform preferences saved.");
  };

  return (
    <div className="max-w-3xl p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold">Social Media Settings</h1>
      <p className="text-slate-500 mt-2 mb-6">
        Choose the platforms available for the local publishing demo.
      </p>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 mb-5">
        These are frontend preferences only. No platform account is connected
        and no post will be published externally.
      </div>

      <div className="bg-white border rounded-xl divide-y">
        {platforms.map((platform) => (
          <label
            key={platform.key}
            className="flex items-center justify-between p-5 cursor-pointer"
          >
            <span className="font-semibold">{platform.label}</span>
            <input
              type="checkbox"
              checked={Boolean(settings[platform.key])}
              onChange={(e) => handleChange(platform.key, e.target.checked)}
              className="w-5 h-5 accent-red-600"
            />
          </label>
        ))}
      </div>

      {message && <p className="text-green-700 mt-4">{message}</p>}
    </div>
  );
}

export default SocialMediaSettings;
