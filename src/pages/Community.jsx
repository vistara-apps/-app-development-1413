import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Heart, MessageCircle, Share2, Plus, Image } from 'lucide-react'
import { format } from 'date-fns'

export default function Community() {
  const { state, dispatch } = useApp()
  const [newPost, setNewPost] = useState('')
  const [showCreatePost, setShowCreatePost] = useState(false)

  const handleCreatePost = () => {
    if (!newPost.trim()) return
    
    const post = {
      postId: Date.now().toString(),
      author: state.user?.name || 'Anonymous',
      content: newPost,
      imageUrl: null,
      timestamp: new Date(),
      likes: 0,
      comments: 0
    }
    
    dispatch({ type: 'ADD_POST', payload: post })
    setNewPost('')
    setShowCreatePost(false)
  }

  const handleLike = (postId) => {
    dispatch({ type: 'LIKE_POST', payload: postId })
  }

  return (
    <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-textPrimary mb-2">Community Feed</h1>
        <p className="text-textSecondary">Connect with fellow players, fans, and coaches</p>
      </div>

      {/* Create Post */}
      {state.isAuthenticated && (
        <Card>
          {!showCreatePost ? (
            <button
              onClick={() => setShowCreatePost(true)}
              className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                  {state.user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                </div>
                <span className="text-textSecondary">What's happening in your nohejbal world?</span>
              </div>
            </button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                  {state.user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                </div>
                <div className="font-medium text-textPrimary">{state.user?.name || 'User'}</div>
              </div>
              
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your thoughts, training updates, or match highlights..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none"
                rows={3}
                autoFocus
              />
              
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <Image className="h-4 w-4 mr-2" />
                  Add Photo
                </Button>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setShowCreatePost(false)}>
                    Cancel
                  </Button>
                  <Button 
                    variant="primary" 
                    size="sm" 
                    onClick={handleCreatePost}
                    disabled={!newPost.trim()}
                  >
                    Post
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Posts Feed */}
      <div className="space-y-6">
        {state.posts.map((post) => (
          <Card key={post.postId}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                {post.author.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div className="font-medium text-textPrimary">{post.author}</div>
                <div className="text-sm text-textSecondary">
                  {format(post.timestamp, 'MMM dd, yyyy • HH:mm')}
                </div>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-textPrimary leading-relaxed">{post.content}</p>
              {post.imageUrl && (
                <div className="mt-3">
                  <img 
                    src={post.imageUrl} 
                    alt="Post content" 
                    className="w-full rounded-lg border border-gray-200"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center space-x-6 pt-3 border-t border-gray-200">
              <button
                onClick={() => handleLike(post.postId)}
                className="flex items-center space-x-2 text-textSecondary hover:text-red-500 transition-colors"
              >
                <Heart className="h-4 w-4" />
                <span className="text-sm">{post.likes}</span>
              </button>
              
              <button className="flex items-center space-x-2 text-textSecondary hover:text-blue-500 transition-colors">
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">{post.comments}</span>
              </button>
              
              <button className="flex items-center space-x-2 text-textSecondary hover:text-green-500 transition-colors">
                <Share2 className="h-4 w-4" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Community Guidelines */}
      <Card className="bg-blue-50 border-blue-200">
        <h3 className="font-semibold text-textPrimary mb-3">Community Guidelines</h3>
        <div className="space-y-2 text-sm text-textSecondary">
          <p>• Be respectful and supportive of all members</p>
          <p>• Share relevant nohejbal content and experiences</p>
          <p>• No spam, inappropriate content, or commercial posts</p>
          <p>• Help newcomers feel welcome in our community</p>
        </div>
      </Card>

      {/* Join Community CTA */}
      {!state.isAuthenticated && (
        <Card className="text-center py-8 bg-gradient-to-r from-primary to-blue-600 text-white">
          <h3 className="text-xl font-bold mb-2">Join Our Community</h3>
          <p className="mb-4 opacity-90">
            Connect with players, share your progress, and stay updated with club news
          </p>
          <Button variant="outline" className="bg-white text-primary hover:bg-gray-50">
            Sign Up Now
          </Button>
        </Card>
      )}
    </div>
  )
}