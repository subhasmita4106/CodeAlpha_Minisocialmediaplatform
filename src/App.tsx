import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Compass, Activity, CheckCircle2 } from 'lucide-react';

// Subcomponents
import Header from './components/Header';
import StoriesRow from './components/StoriesRow';
import PostCard from './components/PostCard';
import CreatePostView from './components/CreatePostView';
import AlertsView from './components/AlertsView';
import ProfileView from './components/ProfileView';
import Navbar from './components/Navbar';

// Types and baseline defaults
import { TabType, Post, Story, NotificationItem, SuggestedUser } from './types';
import {
  DEFAULT_STORIES,
  DEFAULT_POSTS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_SUGGESTED_USERS,
  PROFILE_INFO
} from './data';

const LOCAL_STORAGE_KEY = 'connect_app_storage_state_v1';

export default function App() {
  // Master states
  const [stories, setStories] = useState<Story[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [suggested, setSuggested] = useState<SuggestedUser[]>([]);
  const [profile, setProfile] = useState(PROFILE_INFO);

  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [showSearchOverlay, setShowSearchOverlay] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<Post[]>([]);

  // Pop temporary feedback banner/toast
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Initialize and load localStorage
  useEffect(() => {
    try {
      const savedState = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedState) {
        const parsedState = JSON.parse(savedState);
        setStories(parsedState.stories);
        setPosts(parsedState.posts);
        setNotifications(parsedState.notifications);
        setSuggested(parsedState.suggested);
        setProfile(parsedState.profile);
      } else {
        // Fall back to pristine defaults
        setStories(DEFAULT_STORIES);
        setPosts(DEFAULT_POSTS);
        setNotifications(DEFAULT_NOTIFICATIONS);
        setSuggested(DEFAULT_SUGGESTED_USERS);
        setProfile(PROFILE_INFO);
      }
    } catch (err) {
      console.warn('Local storage reading failed.', err);
    }
  }, []);

  // Save changes to localStorage on state changes
  const persistState = (
    newStories: Story[],
    newPosts: Post[],
    newNotifications: NotificationItem[],
    newSuggested: SuggestedUser[],
    newProfile: typeof PROFILE_INFO
  ) => {
    try {
      const stateToCache = {
        stories: newStories,
        posts: newPosts,
        notifications: newNotifications,
        suggested: newSuggested,
        profile: newProfile
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToCache));
    } catch (err) {
      console.error('Saving to localStorage failed', err);
    }
  };

  // Toast trigger helper
  const triggerToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => {
      setFeedbackToast(null);
    }, 3000);
  };

  // Like Toggle
  const handleLike = (postId: string) => {
    const updatedPosts = posts.map((p) => {
      if (p.id === postId) {
        const liked = !p.hasLiked;
        return {
          ...p,
          hasLiked: liked,
          likes: liked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    });
    setPosts(updatedPosts);
    persistState(stories, updatedPosts, notifications, suggested, profile);
  };

  // Add Comment
  const handleAddComment = (postId: string, text: string) => {
    const updatedPosts = posts.map((p) => {
      if (p.id === postId) {
        const newC = {
          id: `comment-${Date.now()}`,
          username: profile.username,
          text: text,
          time: '1s ago'
        };
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          commentsList: [...p.commentsList, newC]
        };
      }
      return p;
    });
    setPosts(updatedPosts);
    persistState(stories, updatedPosts, notifications, suggested, profile);
    triggerToast('Comment published successfully!');
  };

  // Submit New Post
  const handlePostSubmit = (caption: string, imageUrl: string, location?: string) => {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorName: profile.name,
      authorUsername: profile.username,
      authorAvatar: profile.avatar,
      timeAgo: 'Just now',
      imageUrl: imageUrl,
      likes: 0,
      commentsCount: 0,
      commentsList: [],
      caption: location ? `📍 ${location} · ${caption}` : caption,
      hasLiked: false,
      aspectRatio: 'aspect-square'
    };

    const updatedPosts = [newPost, ...posts];
    const updatedProfile = {
      ...profile,
      postsCount: profile.postsCount + 1
    };

    setPosts(updatedPosts);
    setProfile(updatedProfile);
    setActiveTab('home');

    persistState(stories, updatedPosts, notifications, suggested, updatedProfile);
    triggerToast('Moments published successfully!');
  };

  // Story click/view listener
  const handleStoryView = (id: string) => {
    const updatedStories = stories.map((s) => {
      if (s.id === id) {
        return { ...s, viewed: true };
      }
      return s;
    });
    setStories(updatedStories);
    persistState(updatedStories, posts, notifications, suggested, profile);
  };

  // Switch all alarms as read state
  const handleMarkAllAsRead = () => {
    const updatedAlerts = notifications.map((n) => ({ ...n, isRead: true }));
    setNotifications(updatedAlerts);
    persistState(stories, posts, updatedAlerts, suggested, profile);
    triggerToast('Marked all as read!');
  };

  // Hover dim notifications on click
  const handleNotificationClick = (id: string) => {
    const updatedAlerts = notifications.map((n) => {
      if (n.id === id) {
        return { ...n, isRead: true };
      }
      return n;
    });
    setNotifications(updatedAlerts);
    persistState(stories, posts, updatedAlerts, suggested, profile);
  };

  // Follow Button states togglers inside notifications list
  const handleFollowToggle = (id: string) => {
    const updatedAlerts = notifications.map((n) => {
      if (n.id === id) {
        const nextFol = !n.following;
        triggerToast(nextFol ? `Following ${n.user.name}` : `Unfollowed ${n.user.name}`);
        return { ...n, following: nextFol };
      }
      return n;
    });
    setNotifications(updatedAlerts);
    persistState(stories, posts, updatedAlerts, suggested, profile);
  };

  // Core Connections Toggler with horizontal suggestions list
  const handleConnectToggle = (id: string) => {
    const updatedSug = suggested.map((su) => {
      if (su.id === id) {
        const nextConn = !su.connected;
        triggerToast(nextConn ? `Connected with ${su.name}!` : `Connection with ${su.name} cancelled.`);
        return { ...su, connected: nextConn };
      }
      return su;
    });
    setSuggested(updatedSug);
    persistState(stories, posts, notifications, updatedSug, profile);
  };

  // Profile Edit submits
  const handleProfileUpdate = (updated: { name: string; username: string; bio: string; website: string }) => {
    const updatedProfile = {
      ...profile,
      name: updated.name,
      username: updated.username,
      bio: updated.bio,
      website: updated.website
    };
    setProfile(updatedProfile);
    persistState(stories, posts, notifications, suggested, updatedProfile);
    triggerToast('Profile updated successfully!');
  };

  // Master Reset action
  const handleResetAllData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setStories(DEFAULT_STORIES);
    setPosts(DEFAULT_POSTS);
    setNotifications(DEFAULT_NOTIFICATIONS);
    setSuggested(DEFAULT_SUGGESTED_USERS);
    setProfile(PROFILE_INFO);
    setActiveTab('home');
    triggerToast('LocalStorage cleared. Defaults restored!');
  };

  // Typing search query dispatcher
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResult([]);
      return;
    }
    const filtered = posts.filter(
      (p) =>
        p.caption.toLowerCase().includes(query.toLowerCase()) ||
        p.authorName.toLowerCase().includes(query.toLowerCase()) ||
        p.authorUsername.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResult(filtered);
  };

  // Calc unread alert dot state
  const hasUnreadAlerts = notifications.some((n) => !n.isRead);

  return (
    <div className="bg-[#fcf8fb] min-h-screen text-gray-900 font-sans selection:bg-blue-100 antialiased">
      {/* Dynamic Header (hidden ONLY on Create Tab composed page to suppress margins) */}
      {activeTab !== 'create' && (
        <Header
          onSearchClick={() => setShowSearchOverlay(true)}
          onProfileClick={() => setActiveTab('profile')}
        />
      )}

      {/* Main Container Views Switch */}
      <div className={`${activeTab !== 'create' ? 'pt-20 pb-28' : ''}`}>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="max-w-xl mx-auto px-6 space-y-6"
            >
              {/* Stories section list */}
              <StoriesRow stories={stories} onStoryView={handleStoryView} />

              {/* Home Feed List Stack */}
              <div className="space-y-6">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onAddComment={handleAddComment}
                    currentUserAvatar={profile.avatar}
                  />
                ))}

                {posts.length === 0 && (
                  <div className="text-center py-12 text-gray-400">
                    <p className="text-sm">No feeds available. Compose your first moments!</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ ease: 'easeOut', duration: 0.35 }}
            >
              <CreatePostView
                onPostSubmit={handlePostSubmit}
                onCancel={() => setActiveTab('home')}
                profileAvatar={profile.avatar}
                profileName={profile.name}
              />
            </motion.div>
          )}

          {activeTab === 'alerts' && (
            <motion.div
              key="alerts"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <AlertsView
                notifications={notifications}
                suggestedUsers={suggested}
                onMarkAllAsRead={handleMarkAllAsRead}
                onNotificationClick={handleNotificationClick}
                onFollowToggle={handleFollowToggle}
                onConnectToggle={handleConnectToggle}
              />
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <ProfileView
                profile={profile}
                onProfileUpdate={handleProfileUpdate}
                onResetAllData={handleResetAllData}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Persistent Bottom sticky Tab navigation */}
      {activeTab !== 'create' && (
        <Navbar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          hasUnreadAlerts={hasUnreadAlerts}
        />
      )}

      {/* Double feedback floating notification toast banner */}
      <AnimatePresence>
        {feedbackToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-800 text-white text-xs px-5 py-3 rounded-full font-semibold shadow-lg z-50 flex items-center gap-2 select-none min-w-max"
          >
            <CheckCircle2 size={14} className="text-green-400" />
            <span>{feedbackToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Interactive Navigation Search Overlay screen panel */}
      <AnimatePresence>
        {showSearchOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white flex flex-col pt-4"
          >
            {/* Search Header layout */}
            <div className="flex gap-3 items-center px-6 h-16 border-b border-gray-100">
              <Search size={18} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search moments by keywords or authors..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="flex-grow bg-transparent text-sm text-gray-850 placeholder:text-gray-450 outline-none border-none focus:outline-none focus:ring-0 p-1"
                id="search-input"
              />
              <button
                onClick={() => {
                  setShowSearchOverlay(false);
                  setSearchQuery('');
                  setSearchResult([]);
                }}
                className="text-gray-400 hover:text-gray-600 bg-gray-50 p-2 rounded-full duration-150 cursor-pointer"
                title="Close search"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results section */}
            <div className="flex-grow overflow-y-auto no-scrollbar px-6 py-6 pb-20">
              {searchQuery.trim() === '' ? (
                <div className="text-center py-16 text-gray-400 select-none flex flex-col items-center gap-3">
                  <Compass size={38} className="text-gray-200" />
                  <p className="text-xs">Type target keywords or handles to search feed</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
                    Search Results ({searchResult.length})
                  </p>

                  <div className="space-y-3">
                    {searchResult.map((res) => (
                      <div
                        key={res.id}
                        onClick={() => {
                          setShowSearchOverlay(false);
                          setSearchQuery('');
                          setSearchResult([]);
                          setActiveTab('home');
                          // Smooth scroll directly to target card id
                          setTimeout(() => {
                            const dom = document.getElementById(`post-card-${res.id}`);
                            if (dom) dom.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          }, 320);
                        }}
                        className="p-3 bg-gray-50 border border-gray-100 rounded-2xl flex items-center gap-3 hover:shadow-xs active:scale-[0.99] duration-150 cursor-pointer"
                      >
                        <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-white">
                          <img
                            src={res.imageUrl}
                            alt="Result image"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0 flex-grow">
                          <p className="font-bold text-xs text-gray-950 truncate">
                            @{res.authorUsername}
                          </p>
                          <p className="text-[11px] text-gray-500 truncate leading-relaxed mt-0.5">
                            {res.caption}
                          </p>
                        </div>
                        <span className="text-[9px] text-blue-600 bg-blue-50 font-bold px-2 py-0.5 rounded-full select-none flex-shrink-0">
                          View post
                        </span>
                      </div>
                    ))}

                    {searchResult.length === 0 && (
                      <div className="text-center py-12 text-gray-400 select-none flex flex-col items-center gap-2">
                        <Activity size={24} className="text-gray-205" />
                        <p className="text-xs">No matching posts or handles found.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
