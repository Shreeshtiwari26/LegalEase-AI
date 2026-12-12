import React, { useState } from "react";
import toast from "react-hot-toast";
import { User, Mail, Save } from "lucide-react";
import MainLayout from "../components/layout/MainLayout.jsx";
import Card from "../components/common/Card.jsx";
import Button from "../components/common/Button.jsx";
import useAuth from "../hooks/useAuth.js";
import * as authService from "../services/authService.js";
import { getInitials } from "../utils/formatters.js";

const colorOptions = ["#6366f1", "#8b5cf6", "#ec4899", "#06b6d4", "#10b981", "#f59e0b"];

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [avatarColor, setAvatarColor] = useState(user?.avatarColor || "#6366f1");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await authService.updateProfile({ name, avatarColor });
      updateUser(data.user);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-2xl font-bold text-white">Your Profile</h1>

        <Card>
          <div className="mb-6 flex items-center gap-4">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white"
              style={{ backgroundColor: avatarColor }}
            >
              {getInitials(name || user?.name)}
            </div>
            <div>
              <p className="font-semibold text-slate-100">{user?.name}</p>
              <p className="text-sm text-slate-500">{user?.email}</p>
            </div>
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input value={name} onChange={(e) => setName(e.target.value)} className="input-field pl-10" />
            </div>
          </div>

          <div className="mb-5">
            <label className="mb-1.5 block text-sm font-medium text-slate-300">Email</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input value={user?.email} disabled className="input-field pl-10 opacity-60" />
            </div>
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-slate-300">Avatar Color</label>
            <div className="flex gap-2">
              {colorOptions.map((c) => (
                <button
                  key={c}
                  onClick={() => setAvatarColor(c)}
                  className={`h-8 w-8 rounded-full transition-all ${avatarColor === c ? "ring-2 ring-white ring-offset-2 ring-offset-surface-card" : ""}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          <Button onClick={handleSave} loading={saving} icon={Save}>
            Save Changes
          </Button>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Profile;
