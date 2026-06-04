import { motion, AnimatePresence } from 'motion/react';
import { Heart, UserPlus, AtSign, Users, Check, Clock } from 'lucide-react';
import { NotificationItem, SuggestedUser } from '../types';

// Simple helper icon map
import * as LucideIcons from 'lucide-react';

interface AlertsViewProps {
  notifications: NotificationItem[];
  suggestedUsers: SuggestedUser[];
  onMarkAllAsRead: () => void;
  onNotificationClick: (id: string) => void;
  onFollowToggle: (id: string) => void;
  onConnectToggle: (id: string) => void;
}

export default function AlertsView({
  notifications,
  suggestedUsers,
  onMarkAllAsRead,
  onNotificationClick,
  onFollowToggle,
  onConnectToggle
}: AlertsViewProps) {
  // Filter today vs yesterday in memory
  const todayAlerts = notifications.filter((n) => !n.time.includes('h ago') && !n.time.includes('day') && !n.time.includes('23h'));
  const yesterdayAlerts = notifications.filter((n) => n.time.includes('h ago') || n.time.includes('day') || n.time.includes('23h'));

  return (
    <div className="max-w-xl mx-auto px-6 pt-4 pb-24" id="alerts-container">
      {/* View Header Bar */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-sans font-bold text-2xl text-gray-900 select-none">
          Notifications
        </h2>
        <button
          onClick={onMarkAllAsRead}
          className="font-semibold text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 px-4 py-1.5 rounded-full transition-colors cursor-pointer select-none"
        >
          Mark all as read
        </button>
      </div>

      {/* Notification Lists Stack */}
      <div className="space-y-4">
        {/* Today Alert Section */}
        {todayAlerts.length > 0 && (
          <div className="space-y-2">
            <div className="py-1">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                Today
              </span>
            </div>

            <div className="space-y-2">
              {todayAlerts.map((n) => (
                <div
                  key={n.id}
                  onClick={() => onNotificationClick(n.id)}
                  className={`flex items-center gap-3.5 p-3.5 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 cursor-pointer ${
                    n.isRead
                      ? 'bg-white/65 opacity-75'
                      : 'bg-white hover:shadow-[0px_6px_20px_rgba(0,0,0,0.04)] hover:scale-[1.01]'
                  }`}
                  id={`alert-item-${n.id}`}
                >
                  {/* Status Indicator Left Strip if unread */}
                  {!n.isRead && (
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 animate-pulse"></div>
                  )}

                  {/* Avatar section */}
                  <div className="relative flex-shrink-0">
                    {n.user.avatar ? (
                      <img
                        alt={n.user.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs"
                        src={n.user.avatar}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-sm border-2 border-white shadow-xs">
                        {n.user.initial || 'M'}
                      </div>
                    )}

                    {/* Mini Badge overlap based on type */}
                    <div
                      className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border border-white shadow-xs ${
                        n.type === 'like' || n.type === 'like_comment'
                          ? 'bg-red-500 text-white'
                          : n.type === 'follow'
                          ? 'bg-blue-600 text-white'
                          : 'bg-green-600 text-white'
                      }`}
                    >
                      {n.type === 'like' || n.type === 'like_comment' ? (
                        <Heart size={10} className="fill-current" />
                      ) : n.type === 'follow' ? (
                        <UserPlus size={10} />
                      ) : (
                        <AtSign size={10} />
                      )}
                    </div>
                  </div>

                  {/* Comment Details string */}
                  <div className="flex-grow min-w-0">
                    <p className={`text-xs text-gray-800 leading-tight break-words`}>
                      <span className="font-bold text-gray-900 mr-1 select-none">
                        {n.user.name}
                      </span>
                      {n.details}
                    </p>
                    <span className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1">
                      <Clock size={10} />
                      {n.time}
                    </span>
                  </div>

                  {/* Post Image Mini thumb or Toggle Button if type match */}
                  {n.type === 'follow' ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onFollowToggle(n.id);
                      }}
                      className={`flex-shrink-0 text-[11px] font-semibold px-4 py-1.5 rounded-full shadow-xs cursor-pointer select-none transition-all duration-150 ${
                        n.following
                          ? 'bg-gray-100 text-gray-600 border border-gray-200'
                          : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                      }`}
                    >
                      {n.following ? 'Following' : 'Follow'}
                    </button>
                  ) : n.postImage ? (
                    <div className="flex-shrink-0 w-11 h-11 rounded-lg overflow-hidden bg-gray-50 border border-gray-100">
                      <img
                        alt="Thumbnail"
                        className="w-full h-full object-cover select-none pointer-events-none"
                        src={n.postImage}
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Yesterday group alerts view */}
        {yesterdayAlerts.length > 0 && (
          <div className="space-y-2">
            <div className="py-1">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                Yesterday
              </span>
            </div>

            <div className="space-y-2">
              {yesterdayAlerts.map((n) => (
                <div
                  key={n.id}
                  onClick={() => onNotificationClick(n.id)}
                  className={`flex items-center gap-3.5 p-3.5 rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 cursor-pointer ${
                    n.isRead
                      ? 'bg-white/65 opacity-75'
                      : 'bg-white hover:shadow-[0px_6px_20px_rgba(0,0,0,0.04)] hover:scale-[1.01]'
                  }`}
                  id={`alert-item-${n.id}`}
                >
                  {!n.isRead && (
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0 animate-pulse"></div>
                  )}

                  <div className="relative flex-shrink-0">
                    <img
                      alt={n.user.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs grayscale"
                      src={n.user.avatar}
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center border border-white shadow-xs text-red-600">
                      <Heart size={10} className="fill-current" />
                    </div>
                  </div>

                  <div className="flex-grow min-w-0">
                    <p className="text-xs text-gray-500 leading-tight break-words">
                      <span className="font-bold text-gray-700 mr-1">
                        {n.user.name}
                      </span>
                      {n.details}
                    </p>
                    <span className="text-[10px] text-gray-400 mt-0.5 flex items-center gap-1 select-none">
                      <Clock size={10} />
                      {n.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Suggested For You - Bento Inspired card container */}
        <div className="p-5 bg-blue-50/20 rounded-3xl border border-blue-500/5 mt-8 shadow-xs">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-9 h-9 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-600">
              <Users size={18} />
            </div>
            <div>
              <h4 className="font-bold text-[13px] text-gray-900 leading-none">
                Suggested for you
              </h4>
              <p className="text-[10px] text-gray-400 mt-0.5 leading-none">
                People you might appreciate connecting with
              </p>
            </div>
          </div>

          {/* Horizontal list */}
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar scrollbar-hide select-none">
            {suggestedUsers.map((su) => (
              <div
                key={su.id}
                className="flex-shrink-0 w-32 bg-white p-3.5 rounded-2xl border border-gray-100 shadow-xs text-center flex flex-col justify-between items-center"
                id={`suggested-user-${su.id}`}
              >
                <img
                  alt={su.name}
                  className="w-14 h-14 rounded-full mx-auto mb-2 object-cover border-2 border-blue-50/10"
                  src={su.avatar}
                  referrerPolicy="no-referrer"
                />
                <p className="font-semibold text-xs mb-3 text-gray-800 truncate w-full leading-tight">
                  {su.name}
                </p>

                <button
                  onClick={() => onConnectToggle(su.id)}
                  className={`w-full font-bold text-[10px] py-1.5 border rounded-full transition-all duration-200 cursor-pointer active:scale-95 ${
                    su.connected
                      ? 'bg-green-500 text-white border-green-500 shadow-xs flex items-center justify-center gap-0.5'
                      : 'text-blue-600 border-blue-600 hover:bg-blue-50/50'
                  }`}
                >
                  {su.connected ? (
                    <>
                      <Check size={10} />
                      Connected
                    </>
                  ) : (
                    'Connect'
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
