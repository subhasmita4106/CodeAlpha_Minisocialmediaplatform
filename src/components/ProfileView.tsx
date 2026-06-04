import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Plus, Grid, Video, Bookmark, X, Save, Eye, EyeOff, ShieldAlert, Heart, Trash2 } from 'lucide-react';
import { BENTO_PHOTOS } from '../data';

interface ProfileViewProps {
  profile: {
    name: string;
    username: string;
    avatar: string;
    bio: string;
    website: string;
    postsCount: number;
    followersCount: string;
    followingCount: number;
  };
  onProfileUpdate: (updated: { name: string; username: string; bio: string; website: string }) => void;
  onResetAllData: () => void;
}

const REELS_DATA = [
  { id: 'r-1', title: 'Mountain Sunset Loop', views: '15.2k', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7jeStaCqECpwWACanmoioR6OLecTfE26fQP6fu32mt8JUExkp49jnL4Tm7JyLnjjTU8gVlXSpTdIJc14W0MOuz2vT9ghTFZvxqtV0UYTCInH1Fb3IhymQqOP4Ru7RLcGT1WqiQA2yJpthGgcm21AMLeURrAzUNhabDzYY5DzTfpHuUPTxqct3FkHFbQqiZ6roXAFIQcPxXTnDvLX7D69snw0CyfukKBndO9gfy4tlcVziNJ5VR4yFZtjI5z_-ST7Qem63rfzfR8o' },
  { id: 'r-2', title: 'Studio Paint Session', views: '24.1k', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCjclU_Bz4jPHUz6MZVvJChzG6wLHvbeKG7ClYjc43x7DB-Uvt6Bnv6g01FAVk8daxC-j1YIN2fSkaEiaLhUNNTe7ygAjLVWyEiTsJQ8c6T8lwMcxdbyE9Kp7NB6Mt9xrH8pESnBQCNhuSReqBgStDFyl90pVcDc11W-v-d9Bot620vrKnEykb1T_WUVsRG3BRcwHvGHyMqTE8yCnAdZYr8nzWxSFXc84xPc7DUBE5g84e-NY3VYhzLznzfZvTuo2wC2f1rcnXdSEs' }
];

const SAVED_DATA = [
  { id: 's-1', title: 'Minimalist Desktop Idea', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj78PC2dfiZqRLNd6VSCvAYTT1sL5PJlFLN7pZ_JvmN917mPO8Ygdj-2HiQ0LTHt42DqsXxmw4zeMZM6YK0-gxaHyI5oy1Wf0tyu7PxZZ8H-wOrc6VHdxOQVnpHjIxUHGad3H4itZigVb8nzEBWLvdiOFa1rcsQyxQViFBR-LCdOVeuMn7WrBI5Wvvvq82MJWeE4cZdsK-X9TrOjgsCFPM0u1yI9CdIELXjvTf0sEs4BiUQ_1_Luf83KfWmyFzkIjxZARA5AcWxgM' }
];

export default function ProfileView({ profile, onProfileUpdate, onResetAllData }: ProfileViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'posts' | 'reels' | 'saved'>('posts');
  
  // Sheet toggles
  const [showEditSheet, setShowEditSheet] = useState(false);
  const [showSettingsSheet, setShowSettingsSheet] = useState(false);
  const [showLightbox, setShowLightbox] = useState<string | null>(null);

  // Edit form states
  const [editName, setEditName] = useState(profile.name);
  const [editUsername, setEditUsername] = useState(profile.username);
  const [editBio, setEditBio] = useState(profile.bio);
  const [editWebsite, setEditWebsite] = useState(profile.website);

  // Settings states
  const [isAccountPrivate, setIsAccountPrivate] = useState(false);
  const [isActiveStatusOn, setIsActiveStatusOn] = useState(true);

  // Image Highlight dialog mock
  const [showHighlightAlert, setShowHighlightAlert] = useState(false);
  const [highlightTitle, setHighlightTitle] = useState('');

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProfileUpdate({
      name: editName.trim(),
      username: editUsername.trim(),
      bio: editBio.trim(),
      website: editWebsite.trim()
    });
    setShowEditSheet(false);
  };

  const handleCreateHighlight = () => {
    setShowHighlightAlert(true);
    setHighlightTitle('');
  };

  const selectedPhotoDetails = BENTO_PHOTOS.find((p) => p.id === showLightbox);

  return (
    <div className="max-w-xl mx-auto px-6 pt-4 pb-24" id="profile-view-container">
      {/* Profile Header Details Layout */}
      <section className="py-6 flex flex-col md:flex-row items-center md:items-start gap-6 select-none">
        {/* Profile Avatar Frame with Dynamic Ring */}
        <div className="relative group flex-shrink-0">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full p-1 bg-gradient-to-tr from-blue-600 via-indigo-600 to-green-400 shadow-md transition-transform duration-300 group-hover:rotate-12">
            <img
              alt="Alex Rivera Profile Portrait"
              className="w-full h-full rounded-full object-cover border-4 border-white"
              src={profile.avatar}
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Circular badge for Add highlights/posts */}
          <button
            onClick={() => handleCreateHighlight()}
            className="absolute bottom-0 right-0 bg-blue-600 text-white p-1.5 rounded-full border-2 border-white shadow-md flex items-center justify-center hover:scale-110 active:scale-95 duration-150 cursor-pointer"
            id="profile-avatar-plus-btn"
          >
            <Plus size={14} strokeWidth={3} />
          </button>
        </div>

        {/* Profile Stats Actions Bio block */}
        <div className="flex-grow flex flex-col items-center md:items-start w-full">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4 w-full justify-between items-center text-center md:text-left">
            <div>
              <h2 className="font-sans font-bold text-xl text-gray-900 leading-tight">
                {profile.name}
              </h2>
              <p className="text-gray-400 text-xs mt-0.5">
                @{profile.username}
              </p>
            </div>

            {/* Quick action profile edit settings bar layout */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowEditSheet(true)}
                className="px-6 h-9 bg-blue-600 text-white hover:bg-blue-700 rounded-xl text-xs font-semibold hover:shadow-xs active:scale-95 transition-all duration-100 cursor-pointer select-none"
                id="profile-edit-profile-btn"
              >
                Edit Profile
              </button>
              <button
                onClick={() => setShowSettingsSheet(true)}
                className="w-9 h-9 bg-gray-100 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-xl flex items-center justify-center active:scale-95 transition-all duration-100 cursor-pointer"
                id="profile-settings-btn"
                title="Settings"
              >
                <Settings size={16} />
              </button>
            </div>
          </div>

          {/* Followers Stats counts bar style */}
          <div className="flex justify-around md:justify-start md:gap-8 w-full py-3 border-y border-gray-100 md:border-none mb-3">
            <div className="flex flex-col md:flex-row md:items-center md:gap-1 text-center md:text-left">
              <span className="font-sans font-bold text-sm text-gray-900">
                {profile.postsCount}
              </span>
              <span className="text-gray-450 text-xs">Posts</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:gap-1 text-center md:text-left">
              <span className="font-sans font-bold text-sm text-gray-900">
                {profile.followersCount}
              </span>
              <span className="text-gray-450 text-xs">Followers</span>
            </div>
            <div className="flex flex-col md:flex-row md:items-center md:gap-1 text-center md:text-left">
              <span className="font-sans font-bold text-sm text-gray-900">
                {profile.followingCount}
              </span>
              <span className="text-gray-450 text-xs">Following</span>
            </div>
          </div>

          {/* Biography summary copy */}
          <div className="text-center md:text-left">
            <p className="text-gray-700 text-xs max-w-sm font-medium leading-relaxed">
              {profile.bio}
            </p>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert(`Redirecting to public homepage: ${profile.website}`);
              }}
              className="text-blue-600 hover:text-blue-800 font-semibold text-xs mt-1 inline-block select-none font-mono"
            >
              {profile.website}
            </a>
          </div>
        </div>
      </section>

      {/* Highlights Row System - Horizontal Scrolling */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar py-3 mb-6 select-none border-t border-gray-50">
        <div
          onClick={handleCreateHighlight}
          className="flex flex-col items-center gap-1 flex-shrink-0"
        >
          <div className="w-14 h-14 rounded-full border border-gray-200 p-0.5 bg-white shadow-xs hover:border-blue-400 active:scale-95 duration-100 cursor-pointer flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
              <Plus size={20} />
            </div>
          </div>
          <span className="text-[10px] font-semibold text-gray-500">New</span>
        </div>

        {/* Existing Highlight Elements */}
        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <div className="w-14 h-14 rounded-full border border-gray-200 p-0.5 bg-white shadow-xs">
            <img
              alt="Travel Highlights"
              className="w-full h-full rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-kgay_CJvRe-YkdbKCh1zoiF9D1P77qQ1s4aLehLX16rq8RvwSa5-ybfqnZRgnUlK3MeWEB2Y82rnnnp11CnlTf_vgtYoqeSzw-ED9PAzf2slrudf7-I-bH7yMviMt2vbXvUm6xm8-rV8CQkd5ESEn56ZPFEhyDWNBayzZg_4O6Elqf0ioeQJ0HmpmmZTSuP-AqqKVzddyJ2jlLSUmjjxOPDW2LIOmlgbs-fWGEXzcI13B9rv_VadRvObBfrozV4ssyXf8pnpDig"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-[10px] font-semibold text-gray-500">Travels</span>
        </div>

        <div className="flex flex-col items-center gap-1 flex-shrink-0">
          <div className="w-14 h-14 rounded-full border border-gray-200 p-0.5 bg-white shadow-xs">
            <img
              alt="Art Highlights"
              className="w-full h-full rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjclU_Bz4jPHUz6MZVvJChzG6wLHvbeKG7ClYjc43x7DB-Uvt6Bnv6g01FAVk8daxC-j1YIN2fSkaEiaLhUNNTe7ygAjLVWyEiTsJQ8c6T8lwMcxdbyE9Kp7NB6Mt9xrH8pESnBQCNhuSReqBgStDFyl90pVcDc11W-v-d9Bot620vrKnEykb1T_WUVsRG3BRcwHvGHyMqTE8yCnAdZYr8nzWxSFXc84xPc7DUBE5g84e-NY3VYhzLznzfZvTuo2wC2f1rcnXdSEs"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-[10px] font-semibold text-gray-500">Artwork</span>
        </div>
      </div>

      {/* Tabs Menu buttons with beautiful high-contrast line accent */}
      <div className="flex border-b border-gray-150 mb-4 select-none">
        <button
          onClick={() => setActiveSubTab('posts')}
          className={`flex-1 pb-3 flex flex-col items-center gap-1.5 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
            activeSubTab === 'posts'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-400 hover:text-gray-700'
          }`}
        >
          <Grid size={15} />
          <span>Posts</span>
        </button>
        <button
          onClick={() => setActiveSubTab('reels')}
          className={`flex-1 pb-3 flex flex-col items-center gap-1.5 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
            activeSubTab === 'reels'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-400 hover:text-gray-700'
          }`}
        >
          <Video size={15} />
          <span>Reels</span>
        </button>
        <button
          onClick={() => setActiveSubTab('saved')}
          className={`flex-1 pb-3 flex flex-col items-center gap-1.5 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
            activeSubTab === 'saved'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-400 hover:text-gray-700'
          }`}
        >
          <Bookmark size={15} />
          <span>Saved</span>
        </button>
      </div>

      {/* Grid displays based on active tab */}
      <AnimatePresence mode="wait">
        {activeSubTab === 'posts' && (
          <motion.div
            key="posts"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-1 md:gap-3"
            id="profile-posts-tab"
          >
            {BENTO_PHOTOS.map((pic) => (
              <div
                key={pic.id}
                onClick={() => setShowLightbox(pic.id)}
                className={`relative group cursor-pointer overflow-hidden rounded-[14px] bg-gray-50 border border-gray-100/50 ${pic.gridSpan}`}
              >
                <img
                  alt={pic.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={pic.imageUrl}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-1.5 text-white text-[11px] font-bold">
                  <Heart size={14} className="fill-current text-white/90" />
                  <span>{pic.likes}</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeSubTab === 'reels' && (
          <motion.div
            key="reels"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 gap-3"
            id="profile-reels-tab"
          >
            {REELS_DATA.map((reel) => (
              <div
                key={reel.id}
                className="aspect-[9/16] relative group cursor-pointer rounded-2xl overflow-hidden bg-black shadow-sm"
              >
                <img
                  src={reel.url}
                  alt={reel.title}
                  className="w-full h-full object-cover opacity-85"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-3 left-3 right-3 z-10 text-white select-none">
                  <p className="text-xs font-bold truncate">{reel.title}</p>
                  <p className="text-[9px] text-white/80 mt-0.5">{reel.views} views</p>
                </div>
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white">
                    ▶
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeSubTab === 'saved' && (
          <motion.div
            key="saved"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-1 md:gap-3"
            id="profile-saved-tab"
          >
            {SAVED_DATA.map((saved) => (
              <div
                key={saved.id}
                className="aspect-square relative group cursor-pointer rounded-[14px] overflow-hidden bg-gray-100 border border-gray-150"
              >
                <img
                  src={saved.url}
                  alt={saved.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-sm p-1 rounded-full text-white">
                  <Bookmark size={10} className="fill-current" />
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sheet 1: Edit Profile Sliding Form Panel */}
      <AnimatePresence>
        {showEditSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowEditSheet(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            ></motion.div>

            {/* Content sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="bg-white rounded-t-3xl border-t border-gray-100 w-full max-w-lg shadow-xl z-10 px-6 py-6 pb-12 relative flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900 text-base">Edit Public Profile</h3>
                <button
                  onClick={() => setShowEditSheet(false)}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full duration-150 cursor-pointer"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Edit form */}
              <form onSubmit={handleEditSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-blue-500 text-gray-800 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Username handle
                  </label>
                  <input
                    type="text"
                    value={editUsername}
                    onChange={(e) => setEditUsername(e.target.value)}
                    required
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-blue-500 text-gray-800 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Biography info
                  </label>
                  <textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-blue-500 text-gray-800 min-h-[80px] outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                    Personal website
                  </label>
                  <input
                    type="text"
                    value={editWebsite}
                    onChange={(e) => setEditWebsite(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-xs focus:ring-1 focus:ring-blue-500 text-gray-800 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl text-xs font-semibold shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-colors mt-6"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sheet 2: Settings drawer sheet with custom action toggles */}
      <AnimatePresence>
        {showSettingsSheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSettingsSheet(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            ></motion.div>

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="bg-white rounded-t-3xl border-t border-gray-100 w-full max-w-lg shadow-xl z-10 px-6 py-6 pb-12 relative flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-900 text-base">Account Settings</h3>
                <button
                  onClick={() => setShowSettingsSheet(false)}
                  className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-full duration-150 cursor-pointer"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Toggles lists */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl">
                  <div>
                    <span className="text-xs font-semibold text-gray-800 block">Private Account</span>
                    <span className="text-[10px] text-gray-400">Only approved buddies see your media uploads</span>
                  </div>
                  <button
                    onClick={() => setIsAccountPrivate(!isAccountPrivate)}
                    className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none cursor-pointer flex items-center ${
                      isAccountPrivate ? 'bg-blue-600 justify-end' : 'bg-gray-300 justify-start'
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-xs"></div>
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl">
                  <div>
                    <span className="text-xs font-semibold text-gray-800 block">Show Active Status</span>
                    <span className="text-[10px] text-gray-400">Allows friends to see when you are active</span>
                  </div>
                  <button
                    onClick={() => setIsActiveStatusOn(!isActiveStatusOn)}
                    className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none cursor-pointer flex items-center ${
                      isActiveStatusOn ? 'bg-blue-600 justify-end' : 'bg-gray-300 justify-start'
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full bg-white shadow-xs"></div>
                  </button>
                </div>

                {/* Reset system data element */}
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <p className="text-[10px] text-gray-400 mb-3 leading-tight text-center">
                    Tapping the resetting button clears any state variables cached inside local storage, restoring posts, stories, notifications and connections to active preset baseline.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAllData();
                      setShowSettingsSheet(false);
                    }}
                    className="w-full bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                    Reset App Data Cache
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Grid Lightbox Image detail overlay visual popup */}
      <AnimatePresence>
        {showLightbox && selectedPhotoDetails && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
              onClick={() => setShowLightbox(null)}
            ></motion.div>

            <motion.div
              initial={{ scale: 0.9, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 15 }}
              className="bg-white rounded-[24px] max-w-sm w-full shadow-2xl z-10 overflow-hidden border border-gray-100 flex flex-col"
            >
              <div className="aspect-square bg-gray-900 w-full relative">
                <img
                  src={selectedPhotoDetails.imageUrl}
                  alt={selectedPhotoDetails.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={() => setShowLightbox(null)}
                  className="absolute top-3 right-3 bg-black/60 text-white p-1.5 rounded-full cursor-pointer transition-colors hover:bg-black/80"
                  title="Close"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Lightbox details */}
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h4 className="font-sans font-bold text-sm text-gray-900 mb-1 leading-none">
                    {selectedPhotoDetails.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 capitalize">
                    Published inside profile grid collection · posts
                  </p>
                </div>

                <div className="flex items-center gap-1 mt-4 pt-4 border-t border-gray-50 text-gray-600 font-bold text-xs select-none">
                  <Heart size={14} className="text-red-500 fill-red-500" />
                  <span>{selectedPhotoDetails.likes} Likes received</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Highlights Creator Interactive alert modal wrapper */}
      <AnimatePresence>
        {showHighlightAlert && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/35 backdrop-blur-xs" onClick={() => setShowHighlightAlert(false)}></div>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white p-6 rounded-3xl w-full max-w-xs z-10 shadow-xl border border-gray-100"
            >
              <h3 className="font-bold text-sm text-gray-900 mb-2">Create Highlight</h3>
              <p className="text-[11px] text-gray-400 mb-4 select-none">
                Group together your recent interactive stories into a beautiful public profile capsule!
              </p>

              <input
                type="text"
                placeholder="Highlight name (e.g. Summer)"
                value={highlightTitle}
                onChange={(e) => setHighlightTitle(e.target.value)}
                maxLength={10}
                className="w-full border border-gray-200 px-3 py-2 rounded-xl text-xs text-gray-850 placeholder:text-gray-400 outline-none focus:ring-1 focus:ring-blue-500 mb-4"
              />

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowHighlightAlert(false)}
                  className="flex-1 bg-gray-50 text-gray-600 font-semibold py-2 rounded-xl text-xs hover:bg-gray-100 select-none cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (highlightTitle.trim()) {
                      alert(`Mock Highlight "${highlightTitle}" Created!`);
                    }
                    setShowHighlightAlert(false);
                  }}
                  className="flex-grow bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Create
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
