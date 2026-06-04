export interface Story {
  id: string;
  name: string;
  avatar: string;
  viewed: boolean;
  isYourStory?: boolean;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
  time: string;
}

export interface Post {
  id: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  timeAgo: string;
  imageUrl: string;
  likes: number;
  commentsCount: number;
  commentsList: Comment[];
  caption: string;
  hasLiked: boolean;
  aspectRatio?: string;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'follow' | 'mention' | 'like_comment';
  user: {
    name: string;
    avatar: string;
    initial?: string;
  };
  details: string;
  time: string;
  postImage?: string;
  isRead: boolean;
  following?: boolean;
}

export interface SuggestedUser {
  id: string;
  name: string;
  avatar: string;
  connected: boolean;
}

export type TabType = 'home' | 'create' | 'alerts' | 'profile';
