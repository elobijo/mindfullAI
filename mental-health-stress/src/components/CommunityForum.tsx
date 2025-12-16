import React, { useState } from 'react';
import { MessageSquare, Users, Heart, MessageCircle, Share2, Plus, TrendingUp, Clock, Shield } from 'lucide-react';

interface Post {
  id: number;
  author: string;
  avatar: string;
  group: string;
  title: string;
  content: string;
  likes: number;
  comments: number;
  timeAgo: string;
  isLiked: boolean;
  tags: string[];
}

interface Group {
  id: number;
  name: string;
  members: number;
  description: string;
  icon: string;
  color: string;
}

const CommunityForum: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'feed' | 'groups'>('feed');
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      author: 'Anonymous User',
      avatar: '',
      group: 'Anxiety Support',
      title: 'Finally had a breakthrough today',
      content: 'After months of struggling with panic attacks, I finally made it through a whole week without one. The breathing exercises and journaling have been so helpful. Just wanted to share some hope with everyone here.',
      likes: 47,
      comments: 12,
      timeAgo: '2 hours ago',
      isLiked: false,
      tags: ['Progress', 'Anxiety', 'Hope'],
    },
    {
      id: 2,
      author: 'Healing Journey',
      avatar: '',
      group: 'Depression Recovery',
      title: 'Small wins matter',
      content: 'Today I got out of bed before noon and took a shower. It might seem small but for me it\'s huge. Remember that progress isn\'t always linear and every step counts.',
      likes: 89,
      comments: 24,
      timeAgo: '4 hours ago',
      isLiked: true,
      tags: ['Small Wins', 'Depression', 'Self-Care'],
    },
    {
      id: 3,
      author: 'MindfulMom',
      avatar: '',
      group: 'Stress Management',
      title: 'Meditation changed my life',
      content: 'I was skeptical at first, but after 30 days of consistent meditation practice, I\'ve noticed a significant decrease in my stress levels. My sleep has improved and I feel more present with my kids.',
      likes: 156,
      comments: 31,
      timeAgo: '6 hours ago',
      isLiked: false,
      tags: ['Meditation', 'Stress', 'Success Story'],
    },
    {
      id: 4,
      author: 'NewBeginnings',
      avatar: '',
      group: 'PTSD Support',
      title: 'Looking for EMDR experiences',
      content: 'My therapist suggested EMDR therapy for my trauma. Has anyone here tried it? I\'d love to hear about your experiences - both positive and challenging aspects.',
      likes: 23,
      comments: 18,
      timeAgo: '8 hours ago',
      isLiked: false,
      tags: ['EMDR', 'Trauma', 'Question'],
    },
  ]);

  const groups: Group[] = [
    { id: 1, name: 'Anxiety Support', members: 12453, description: 'A safe space to share and overcome anxiety together', icon: '💭', color: 'bg-blue-100 text-blue-700' },
    { id: 2, name: 'Depression Recovery', members: 9876, description: 'Supporting each other through the darkness', icon: '🌱', color: 'bg-green-100 text-green-700' },
    { id: 3, name: 'PTSD Support', members: 5432, description: 'Healing from trauma with understanding peers', icon: '💪', color: 'bg-purple-100 text-purple-700' },
    { id: 4, name: 'Stress Management', members: 15678, description: 'Tips and support for managing daily stress', icon: '🧘', color: 'bg-teal-100 text-teal-700' },
    { id: 5, name: 'Mindfulness Practice', members: 8901, description: 'Cultivating presence and awareness together', icon: '🌸', color: 'bg-pink-100 text-pink-700' },
    { id: 6, name: 'Sleep & Insomnia', members: 7654, description: 'Finding rest and peaceful nights', icon: '🌙', color: 'bg-indigo-100 text-indigo-700' },
  ];

  const toggleLike = (postId: number) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
        };
      }
      return post;
    }));
  };

  const handleNewPost = () => {
    if (newPostTitle.trim() && newPostContent.trim()) {
      const newPost: Post = {
        id: Date.now(),
        author: 'You',
        avatar: '',
        group: 'General Wellness',
        title: newPostTitle,
        content: newPostContent,
        likes: 0,
        comments: 0,
        timeAgo: 'Just now',
        isLiked: false,
        tags: ['New'],
      };
      setPosts([newPost, ...posts]);
      setNewPostTitle('');
      setNewPostContent('');
      setShowNewPost(false);
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'from-blue-400 to-blue-600',
      'from-purple-400 to-purple-600',
      'from-green-400 to-green-600',
      'from-pink-400 to-pink-600',
      'from-teal-400 to-teal-600',
    ];
    return colors[name.length % colors.length];
  };

  return (
    <section className="py-16 bg-gradient-to-b from-blue-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
            <Users className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-700">Community Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            You're Not Alone
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with others who understand. Share your journey, find support, and grow together.
          </p>
        </div>

        {/* Safety Notice */}
        <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl mb-8 border border-blue-100">
          <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
          <p className="text-sm text-blue-700">
            This is a moderated, safe space. All posts are anonymous and reviewed by our community guidelines team.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('feed')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'feed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <MessageSquare className="w-4 h-4 inline mr-2" />
              Feed
            </button>
            <button
              onClick={() => setActiveTab('groups')}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === 'groups'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Groups
            </button>
          </div>
          {activeTab === 'feed' && (
            <button
              onClick={() => setShowNewPost(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Post
            </button>
          )}
        </div>

        {/* Feed Tab */}
        {activeTab === 'feed' && (
          <div className="space-y-6">
            {/* New Post Form */}
            {showNewPost && (
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100">
                <h3 className="font-semibold text-gray-800 mb-4">Share Your Thoughts</h3>
                <input
                  type="text"
                  placeholder="Title"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <textarea
                  placeholder="What's on your mind? Remember, you're anonymous here..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="w-full h-32 px-4 py-3 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => setShowNewPost(false)}
                    className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleNewPost}
                    disabled={!newPostTitle.trim() || !newPostContent.trim()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Post Anonymously
                  </button>
                </div>
              </div>
            )}

            {/* Posts */}
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                {/* Post Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(post.author)} flex items-center justify-center text-white font-semibold text-sm`}>
                    {getInitials(post.author)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{post.author}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">{post.group}</span>
                      <span>•</span>
                      <Clock className="w-3 h-3" />
                      <span>{post.timeAgo}</span>
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.content}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Post Actions */}
                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-2 transition-colors ${
                      post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span className="font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-medium">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span className="font-medium">Share</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Groups Tab */}
        {activeTab === 'groups' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group) => (
              <div key={group.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl ${group.color} flex items-center justify-center text-2xl`}>
                    {group.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{group.name}</h3>
                    <p className="text-sm text-gray-500">{group.members.toLocaleString()} members</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{group.description}</p>
                <button className="w-full py-3 bg-blue-50 text-blue-600 font-medium rounded-xl hover:bg-blue-100 transition-colors">
                  Join Group
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Trending Topics */}
        <div className="mt-12 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <h3 className="font-semibold text-gray-800">Trending Topics</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {['#MindfulMonday', '#AnxietyTips', '#SelfCareSunday', '#TherapyWorks', '#MentalHealthMatters', '#HealingJourney', '#ProgressNotPerfection'].map((topic) => (
              <button
                key={topic}
                className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 hover:bg-orange-100 hover:text-orange-700 transition-colors shadow-sm"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityForum;
