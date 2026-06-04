import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Send, Copy, Check } from 'lucide-react';
import { Post, Comment } from '../types';

interface PostCardProps {
  key?: string;
  post: Post;
  onLike: (id: string) => void;
  onAddComment: (id: string, text: string) => void;
  currentUserAvatar?: string;
}

export default function PostCard({ post, onLike, onAddComment, currentUserAvatar }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [newCommentText, setNewCommentText] = useState('');
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  // Handle double tap / double click to like
  const handleDoubleTap = () => {
    if (!post.hasLiked) {
      onLike(post.id);
    }
    setShowHeartAnimation(true);
    setTimeout(() => {
      setShowHeartAnimation(false);
    }, 800);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    onAddComment(post.id, newCommentText.trim());
    setNewCommentText('');
  };

  const handleCopyLink = () => {
    const fakeUrl = `https://connect-app.net/p/${post.id}`;
    navigator.clipboard.writeText(fakeUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <article
      className="bg-white rounded-[24px] shadow-[0px_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-[0px_10px_30px_rgba(0,0,0,0.06)] relative"
      id={`post-card-${post.id}`}
    >
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-50 bg-gray-100">
            <img
              src={post.authorAvatar}
              alt={post.authorName}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-900 leading-tight">
              {post.authorName}
            </h3>
            <p className="text-[11px] text-gray-400">
              {post.timeAgo}
            </p>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-50 active:scale-95 cursor-pointer"
          >
            <MoreHorizontal size={20} />
          </button>

          {/* More Actions Floating Menu */}
          <AnimatePresence>
            {showMoreMenu && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowMoreMenu(false)}></div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="absolute right-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-20 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      onLike(post.id);
                      setShowMoreMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Heart size={14} className={post.hasLiked ? 'text-red-500 fill-red-500' : ''} />
                    {post.hasLiked ? 'Unlike Post' : 'Like Post'}
                  </button>
                  <button
                    onClick={() => {
                      setShowComments(true);
                      setShowMoreMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <MessageCircle size={14} />
                    Write Comment
                  </button>
                  <button
                    onClick={() => {
                      setShowShareModal(true);
                      setShowMoreMenu(false);
                    }}
                    className="w-full text-left px-4 py-3 text-xs text-blue-600 font-semibold hover:bg-blue-50/50 border-t border-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Share2 size={14} />
                    Share post link
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Content Image with Double Click Interaction */}
      <div
        className={`${post.aspectRatio || 'aspect-square'} w-full bg-gray-50 relative overflow-hidden group select-none`}
        onDoubleClick={handleDoubleTap}
      >
        <img
          src={post.imageUrl}
          alt="Post Content"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />

        {/* Double click heart popup animation */}
        <AnimatePresence>
          {showHeartAnimation && (
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: [0.1, 1.2, 0.9, 1], opacity: [0, 1, 1, 0] }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            >
              <Heart size={84} className="text-white fill-white drop-shadow-2xl" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating tooltip double-click indicator */}
        <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-sm text-[10px] text-white px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Double tap to like
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-4">
        <div className="flex items-center gap-6 mb-3">
          <button
            onClick={() => onLike(post.id)}
            className="flex items-center gap-1.5 group transition-transform active:scale-90 cursor-pointer"
            id={`post-like-btn-${post.id}`}
          >
            <Heart
              size={22}
              className={`transition-colors duration-200 ${
                post.hasLiked
                  ? 'text-red-500 fill-red-500'
                  : 'text-gray-500 hover:text-red-500'
              }`}
            />
            <span className="text-xs font-semibold text-gray-500 select-none">
              {post.likes.toLocaleString()}
            </span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1.5 group transition-transform active:scale-90 cursor-pointer"
            id={`post-comments-btn-${post.id}`}
          >
            <MessageCircle size={22} className="text-gray-500 hover:text-blue-500 transition-colors" />
            <span className="text-xs font-semibold text-gray-500 select-none">
              {post.commentsCount}
            </span>
          </button>

          <button
            onClick={() => setShowShareModal(true)}
            className="flex items-center gap-1.5 group transition-transform active:scale-90 ml-auto cursor-pointer"
            id={`post-share-btn-${post.id}`}
            title="Share"
          >
            <Share2 size={22} className="text-gray-500 hover:text-green-500 transition-colors" />
          </button>
        </div>

        {/* Likes Count & Caption */}
        <div className="space-y-1">
          <p className="text-xs text-gray-700 leading-relaxed">
            <span className="font-bold text-gray-950 mr-1.5">
              {post.authorUsername}
            </span>
            {post.caption}
          </p>

          <button
            onClick={() => setShowComments(!showComments)}
            className="text-[11px] text-gray-400 hover:text-blue-600 transition-colors mt-1 block font-medium cursor-pointer"
          >
            {showComments ? 'Hide comments' : `View all ${post.commentsCount} comments`}
          </button>
        </div>

        {/* Sliding Comments Section */}
        <AnimatePresence>
          {showComments && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 pt-4 border-t border-gray-50"
            >
              <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar pr-1">
                {post.commentsList.map((comment) => (
                  <div key={comment.id} className="flex gap-2 text-xs items-start">
                    <span className="font-bold text-gray-900 flex-shrink-0 select-none">
                      {comment.username}
                    </span>
                    <p className="text-gray-600 flex-grow break-all leading-tight">
                      {comment.text}
                    </p>
                    <span className="text-[9px] text-gray-400 flex-shrink-0">
                      {comment.time}
                    </span>
                  </div>
                ))}
                {post.commentsList.length === 0 && (
                  <p className="text-center text-xs text-gray-400 py-2">
                    No comments yet. Start the conversation!
                  </p>
                )}
              </div>

              {/* Add Comment Input Form */}
              <form onSubmit={handleCommentSubmit} className="flex gap-2 items-center mt-3">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newCommentText}
                  onChange={(e) => setNewCommentText(e.target.value)}
                  className="flex-grow bg-gray-50 border border-gray-100 rounded-full px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800"
                />
                <button
                  type="submit"
                  disabled={!newCommentText.trim()}
                  className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:opacity-40 disabled:hover:bg-blue-600 transition-colors flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <Send size={12} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Premium Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShareModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            ></motion.div>

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-xl z-10 relative border border-gray-100"
            >
              <h3 className="font-bold text-lg text-gray-900 mb-2">Share Post</h3>
              <p className="text-xs text-gray-500 mb-4">
                Share this moments by sending a direct public post link to your colleagues or friends.
              </p>

              {/* URL String copy box */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3 flex justify-between items-center mb-5">
                <span className="text-xs text-gray-600 truncate mr-2 select-all select-none font-mono">
                  connect-app.net/p/{post.id}
                </span>
                <button
                  onClick={handleCopyLink}
                  className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer transition-colors active:scale-95 duration-100"
                  title="Copy link"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Quick action buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setShowShareModal(false)}
                  className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-3 rounded-2xl text-xs font-semibold select-none transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleCopyLink();
                    setTimeout(() => setShowShareModal(false), 800);
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl text-xs font-semibold select-none transition-colors cursor-pointer"
                >
                  Copy & Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </article>
  );
}
