import { useSelector } from 'react-redux'
import { AddPostForm } from './features/posts/AddPostForm'
import { PostCard } from './features/posts/PostCard'

export default function App() {
  const posts = useSelector((state) => state.posts)

  return (
    <main className="page">
      <div className="column">
        <AddPostForm />
        {posts.length > 0 && (
          <div className="feed">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
