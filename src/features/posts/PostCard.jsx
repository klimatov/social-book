import { useCallback, useState } from 'react'
import { useDispatch } from 'react-redux'
import { EditPostModal } from './EditPostModal'
import {
  addComment,
  deleteComment,
  deletePost,
  toggleComments,
  updatePost,
} from './postsSlice'

export function PostCard({ post }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [commentText, setCommentText] = useState('')
  const closeEditor = useCallback(() => setEditing(false), [])

  function onCommentSubmit(event) {
    event.preventDefault()
    const value = commentText.trim()
    if (!value) return
    dispatch(addComment(post.id, value))
    setCommentText('')
  }

  return (
    <article className={post.commentsOpen ? 'post post-open' : 'post'}>
      <p className="post-text">{post.text}</p>
      <div className="post-rule" />
      {post.commentsOpen ? (
        <>
          <form className="comment-form" onSubmit={onCommentSubmit}>
            <input
              value={commentText}
              onChange={(event) => setCommentText(event.target.value)}
              placeholder="Новый комментарий ..."
              aria-label="Новый комментарий"
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary btn-add-comment">
              Добавить
            </button>
          </form>
          {post.comments.length > 0 && (
            <ul className="comments">
              {post.comments.map((comment) => (
                <li key={comment.id} className="comment">
                  <p className="comment-text">{comment.text}</p>
                  <button
                    type="button"
                    className="btn btn-danger btn-delete-comment"
                    onClick={() => dispatch(deleteComment(post.id, comment.id))}
                  >
                    Удалить
                  </button>
                </li>
              ))}
            </ul>
          )}
          <button
            type="button"
            className="btn btn-primary btn-hide"
            onClick={() => dispatch(toggleComments(post.id))}
          >
            Спрятать
          </button>
        </>
      ) : (
        <div className="post-actions">
          <button
            type="button"
            className="btn btn-primary btn-comments"
            onClick={() => dispatch(toggleComments(post.id))}
          >
            Комментарии
          </button>
          <p className="post-count">Количество комментарий - {post.comments.length}</p>
          <button
            type="button"
            className="btn btn-primary btn-edit"
            onClick={() => setEditing(true)}
          >
            Изменить
          </button>
          <button
            type="button"
            className="btn btn-danger btn-delete"
            onClick={() => dispatch(deletePost(post.id))}
          >
            Удалить
          </button>
        </div>
      )}
      {editing && (
        <EditPostModal
          text={post.text}
          onClose={closeEditor}
          onConfirm={(text) => {
            dispatch(updatePost(post.id, text))
            setEditing(false)
          }}
        />
      )}
    </article>
  )
}
