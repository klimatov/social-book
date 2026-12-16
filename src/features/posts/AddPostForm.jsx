import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addPost } from './postsSlice'

export function AddPostForm() {
  const dispatch = useDispatch()
  const [text, setText] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const value = text.trim()
    if (!value) return
    dispatch(addPost(value))
    setText('')
  }

  return (
    <form className="add-form" onSubmit={onSubmit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Новый пост ..."
        aria-label="Новый пост"
        autoComplete="off"
      />
      <button type="submit" className="btn btn-primary btn-add">
        Добавить
      </button>
    </form>
  )
}
