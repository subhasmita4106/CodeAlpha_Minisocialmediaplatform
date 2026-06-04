import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Globe, MapPin, Users, Smile, Palette, Check, Image as ImageIcon } from 'lucide-react';

interface CreatePostViewProps {
  onPostSubmit: (caption: string, imageUrl: string, location?: string) => void;
  onCancel: () => void;
  profileAvatar: string;
  profileName: string;
}

const PRESET_MOCKED_IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQwbDZAuZhwyFmGlu7Mrebngof5Bp7ZeO6fBtyQyXQRs4CF5LNcvXqISIYlZc7Z2i4yhsthazPt__4WPtgun4TNI291cao35EXcFvbNxdpI8R4GlWRlNWhsbSa1GLZvGqxr23D0WQMILw0_W2wnx5myA0Lg2twQhegjNqcxkbG511CnzHdlmKi_WQvE5kSpRowO42Xs77P0hAP5zDbdFBn5d2w68Kc2fSbkvrr5c8eHCzTI3E8_rz1TgCgbmP-H0MKnCjv4_dBi1E';

const LOCATIONS = ['Chamonix, French Alps', 'Central Park, NY', 'Kyoto, Japan', 'Dolomites, Italy', 'Symphony Hall, Munich'];
const FRIENDS = ['Elena Rossi', 'Sarah Jenkins', 'Marcus Vance', 'Jordan Taylor', 'Maya Lin'];
const FEELINGS = [
  { emoji: '😊', label: 'Happy' },
  { emoji: '🏔️', label: 'Adventurous' },
  { emoji: '🎨', label: 'Creative' },
  { emoji: '☕', label: 'Productive' },
  { emoji: '✨', label: 'Inspired' }
];
const BACKGROUND_GRADIENTS = [
  'bg-transparent',
  'bg-gradient-to-tr from-blue-500/10 to-indigo-500/10',
  'bg-gradient-to-tr from-pink-500/10 to-rose-500/10',
  'bg-gradient-to-tr from-emerald-500/10 to-teal-500/10',
  'bg-gradient-to-tr from-purple-500/10 to-pink-500/10'
];

export default function CreatePostView({ onPostSubmit, onCancel, profileAvatar, profileName }: CreatePostViewProps) {
  const [caption, setCaption] = useState('');
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sub-features state
  const [audience, setAudience] = useState<'Public' | 'Friends' | 'Only Me'>('Public');
  const [showAudienceMenu, setShowAudienceMenu] = useState(false);
  
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);

  const [taggedFriends, setTaggedFriends] = useState<string[]>([]);
  const [showFriendsModal, setShowFriendsModal] = useState(false);

  const [selectedFeeling, setSelectedFeeling] = useState<{ emoji: string; label: string } | null>(null);
  const [showFeelingModal, setShowFeelingModal] = useState(false);

  const [bgIndex, setBgIndex] = useState(0);

  // Handle Drag Events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Convert uploaded file to data url
  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImageSrc(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Drop
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  // Handle File Input Change
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Handle Drop Zone click
  const handleZoneClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Preset quick insert
  const handleInsertPresetImage = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent file input prompt
    setImageSrc(PRESET_MOCKED_IMAGE);
  };

  const handlePost = () => {
    const finalImage = imageSrc || PRESET_MOCKED_IMAGE;
    let finalCaption = caption;
    if (selectedFeeling) {
      finalCaption = `${selectedFeeling.emoji} Feeling ${selectedFeeling.label}: ${finalCaption}`;
    }
    if (taggedFriends.length > 0) {
      finalCaption = `${finalCaption} — with ${taggedFriends.join(', ')}`;
    }
    onPostSubmit(finalCaption, finalImage, selectedLocation || undefined);
  };

  const toggleFriendTag = (friendName: string) => {
    if (taggedFriends.includes(friendName)) {
      setTaggedFriends(taggedFriends.filter(f => f !== friendName));
    } else {
      setTaggedFriends([...taggedFriends, friendName]);
    }
  };

  return (
    <div className="bg-white min-h-screen pb-24" id="create-post-container">
      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full z-45 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-xl mx-auto">
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-colors p-2 rounded-full cursor-pointer active:scale-95"
            id="create-close-btn"
            title="Cancel"
          >
            <X size={20} />
          </button>
          <h2 className="font-bold text-base text-gray-900">Create Post</h2>
          <button
            onClick={handlePost}
            disabled={!caption.trim() && !imageSrc}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-45 text-white px-5 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-all shadow-sm cursor-pointer"
            id="create-post-submit-btn"
          >
            Post
          </button>
        </div>
      </header>

      <main className="pt-20 px-6 max-w-lg mx-auto">
        {/* Profile Header Block */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100 shadow-xs">
            <img
              alt="Profile"
              className="w-full h-full object-cover"
              src={profileAvatar}
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900 leading-tight">
              {profileName}
            </p>
            <div className="relative">
              <button
                onClick={() => setShowAudienceMenu(!showAudienceMenu)}
                className="flex items-center gap-1 text-[11px] font-medium text-gray-500 hover:text-blue-600 mt-0.5 cursor-pointer"
              >
                <Globe size={12} />
                <span>{audience}</span>
                <span className="text-[9px]">▼</span>
              </button>

              <AnimatePresence>
                {showAudienceMenu && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowAudienceMenu(false)}></div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute left-0 mt-1 w-32 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden"
                    >
                      {(['Public', 'Friends', 'Only Me'] as const).map((opt) => (
                        <button
                          key={opt}
                          onClick={() => {
                            setAudience(opt);
                            setShowAudienceMenu(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-50 flex justify-between items-center cursor-pointer"
                        >
                          <span>{opt}</span>
                          {audience === opt && <Check size={12} className="text-blue-600" />}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {selectedLocation && (
            <div className="ml-auto bg-blue-50 text-blue-600 rounded-full px-2.5 py-1 text-[10px] font-medium flex items-center gap-1 border border-blue-100">
              <MapPin size={10} />
              <span>{selectedLocation.split(',')[0]}</span>
              <button onClick={() => setSelectedLocation(null)} className="hover:text-blue-800 ml-0.5 select-none text-[8px] cursor-pointer">×</button>
            </div>
          )}
        </div>

        {/* Text Compose Area */}
        <div className={`rounded-2xl p-3 border border-transparent transition-all mb-6 ${BACKGROUND_GRADIENTS[bgIndex]}`}>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full min-h-[140px] bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-sm text-gray-900 placeholder:text-gray-400 p-1 resize-none"
            placeholder={selectedFeeling ? `How's your feeling in the high altitudes?` : "What's on your mind?"}
          ></textarea>
        </div>

        {/* Media Preview / Drag Area */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={handleZoneClick}
          className={`relative rounded-[24px] border-2 border-dashed p-8 flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
            dragActive
              ? 'border-blue-500 bg-blue-50/40'
              : imageSrc
              ? 'border-transparent bg-gray-50'
              : 'border-gray-200 hover:border-blue-400 hover:bg-gray-50/50'
          }`}
          id="media-drop-zone"
        >
          {/* File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {!imageSrc ? (
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3">
                <ImageIcon size={26} />
              </div>
              <p className="font-semibold text-xs text-gray-800">Add photos or videos</p>
              <p className="text-[10px] text-gray-400 mt-0.5">or drag and drop them here</p>

              <button
                type="button"
                onClick={handleInsertPresetImage}
                className="mt-4 bg-gray-900 hover:bg-black text-white text-[10px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 active:scale-95 transition-all select-none"
              >
                <span>🚀 Use Misty Mountains Sample</span>
              </button>
            </div>
          ) : (
            <div className="w-full aspect-[4/3] rounded-2zl relative overflow-hidden bg-black select-none">
              <img
                src={imageSrc}
                alt="Selected preview"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setImageSrc(null);
                }}
                className="absolute top-2 right-2 bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white p-1.5 rounded-full transition-colors cursor-pointer"
                title="Remove image"
              >
                <X size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Enhancements Grid Section */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            onClick={() => setShowLocationModal(true)}
            className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 hover:shadow-xs transition-all rounded-xl cursor-pointer text-left active:scale-98"
          >
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-xs">
              <MapPin size={16} />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">Location</p>
              <p className="text-[10px] text-gray-400">Where are you?</p>
            </div>
          </button>

          <button
            onClick={() => setShowFriendsModal(true)}
            className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 hover:shadow-xs transition-all rounded-xl cursor-pointer text-left active:scale-98"
          >
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-green-600 shadow-xs">
              <Users size={16} />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">Tag Friends</p>
              <p className="text-[10px] text-gray-400">Who are you with?</p>
            </div>
          </button>
        </div>

        {/* More Options list stack */}
        <div className="flex flex-col gap-2 mt-4 pt-2">
          {/* Feeling Activity picker */}
          <div
            onClick={() => setShowFeelingModal(true)}
            className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Smile size={18} className="text-orange-500" />
              <div className="text-left">
                <span className="text-xs font-semibold text-gray-800 block">Feeling/Activity</span>
                {selectedFeeling && (
                  <span className="text-[11px] text-gray-600">
                    Feeling {selectedFeeling.emoji} {selectedFeeling.label}
                  </span>
                )}
              </div>
            </div>
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full select-none">
              {selectedFeeling ? 'Change' : 'Add'}
            </span>
          </div>

          {/* Background switcher */}
          <div
            onClick={() => setBgIndex((prev) => (prev + 1) % BACKGROUND_GRADIENTS.length)}
            className="flex items-center justify-between p-3.5 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <Palette size={18} className="text-purple-500" />
              <div className="text-left">
                <span className="text-xs font-semibold text-gray-800 block">Background Style</span>
                <span className="text-[10px] text-gray-400">Toggle accent gradient loops</span>
              </div>
            </div>
            <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full select-none">
              Swap Theme
            </span>
          </div>
        </div>
      </main>

      {/* Sub-modals inside compose screen */}
      {/* 1. Location selection modal */}
      <AnimatePresence>
        {showLocationModal && (
          <div className="fixed inset-0 z-55 flex items-end sm:items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-xs" onClick={() => setShowLocationModal(false)}></div>
            <motion.div
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 150, opacity: 0 }}
              className="bg-white rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-sm z-10 shadow-xl border border-gray-100"
            >
              <h3 className="font-bold text-sm text-gray-900 mb-3">Add Location</h3>
              <div className="space-y-1 max-h-52 overflow-y-auto pr-1 no-scrollbar">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setSelectedLocation(loc);
                      setShowLocationModal(false);
                    }}
                    className={`w-full text-left p-3 text-xs rounded-xl flex justify-between items-center hover:bg-gray-50 transition-colors cursor-pointer ${
                      selectedLocation === loc ? 'font-bold bg-blue-50/50 text-blue-600' : 'text-gray-700'
                    }`}
                  >
                    <span>{loc}</span>
                    {selectedLocation === loc && <Check size={14} />}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowLocationModal(false)}
                className="w-full text-center py-2.5 bg-gray-100 text-gray-600 font-semibold text-xs rounded-xl mt-4 max-w-full cursor-pointer hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Friends Tagging Modal */}
      <AnimatePresence>
        {showFriendsModal && (
          <div className="fixed inset-0 z-55 flex items-end sm:items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-xs" onClick={() => setShowFriendsModal(false)}></div>
            <motion.div
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 150, opacity: 0 }}
              className="bg-white rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-sm z-10 shadow-xl border border-gray-100"
            >
              <h3 className="font-bold text-sm text-gray-900 mb-3">Tag Friends</h3>
              <div className="space-y-1 max-h-52 overflow-y-auto pr-1 no-scrollbar">
                {FRIENDS.map((friend) => {
                  const isTagged = taggedFriends.includes(friend);
                  return (
                    <button
                      key={friend}
                      onClick={() => toggleFriendTag(friend)}
                      className={`w-full text-left p-3 text-xs rounded-xl flex justify-between items-center hover:bg-gray-50 transition-colors cursor-pointer ${
                        isTagged ? 'font-bold bg-green-50/50 text-green-600' : 'text-gray-700'
                      }`}
                    >
                      <span>{friend}</span>
                      {isTagged && <Check size={14} />}
                    </button>
                  );
                })}
              </div>
              <p className="text-[10px] text-gray-400 mt-2 text-center">
                {taggedFriends.length} friends selected to be tagged in caption.
              </p>
              <button
                onClick={() => setShowFriendsModal(false)}
                className="w-full text-center py-2.5 bg-gray-100 text-gray-600 font-semibold text-xs rounded-xl mt-4 max-w-full cursor-pointer hover:bg-gray-200 transition-colors"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Feeling status Modal */}
      <AnimatePresence>
        {showFeelingModal && (
          <div className="fixed inset-0 z-55 flex items-end sm:items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/30 backdrop-blur-xs" onClick={() => setShowFeelingModal(false)}></div>
            <motion.div
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 150, opacity: 0 }}
              className="bg-white rounded-t-3xl sm:rounded-3xl p-6 w-full max-w-sm z-10 shadow-xl border border-gray-100"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-sm text-gray-900">How are you feeling?</h3>
                {selectedFeeling && (
                  <button onClick={() => setSelectedFeeling(null)} className="text-[10px] font-semibold text-red-500 hover:underline cursor-pointer">
                    Clear State
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1 no-scrollbar">
                {FEELINGS.map((feel) => {
                  const isSel = selectedFeeling?.label === feel.label;
                  return (
                    <button
                      key={feel.label}
                      onClick={() => {
                        setSelectedFeeling(feel);
                        setShowFeelingModal(false);
                      }}
                      className={`p-3 text-xs rounded-xl flex items-center gap-2 hover:bg-gray-50 border transition-all cursor-pointer ${
                        isSel
                          ? 'font-bold bg-orange-50/50 border-orange-200 text-orange-700 shadow-xs'
                          : 'border-gray-100 text-gray-700 bg-white'
                      }`}
                    >
                      <span className="text-base select-none">{feel.emoji}</span>
                      <span>{feel.label}</span>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setShowFeelingModal(false)}
                className="w-full text-center py-2.5 bg-gray-100 text-gray-600 font-semibold text-xs rounded-xl mt-4 max-w-full cursor-pointer hover:bg-gray-200 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
