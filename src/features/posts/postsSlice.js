import { createSlice, nanoid } from '@reduxjs/toolkit'

const sampleText =
  'Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.'

function createSampleComments(prefix) {
  return [
    { id: `${prefix}-1`, text: 'Первый комментарий о выше сказанном посте ...' },
    { id: `${prefix}-2`, text: 'Второй комментарий о выше сказанном посте ...' },
  ]
}

const initialState = [
  {
    id: 'post-1',
    text: sampleText,
    commentsOpen: false,
    comments: createSampleComments('post-1'),
  },
  {
    id: 'post-2',
    text: sampleText,
    commentsOpen: true,
    comments: createSampleComments('post-2'),
  },
]

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: {
      reducer(state, action) {
        if (!action.payload.text) return
        state.unshift(action.payload)
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text: text.trim(),
            commentsOpen: false,
            comments: [],
          },
        }
      },
    },
    updatePost: {
      reducer(state, action) {
        if (!action.payload.text) return
        const post = state.find((item) => item.id === action.payload.id)
        if (post) post.text = action.payload.text
      },
      prepare(id, text) {
        return { payload: { id, text: text.trim() } }
      },
    },
    deletePost(state, action) {
      return state.filter((post) => post.id !== action.payload)
    },
    toggleComments(state, action) {
      const post = state.find((item) => item.id === action.payload)
      if (post) post.commentsOpen = !post.commentsOpen
    },
    addComment: {
      reducer(state, action) {
        if (!action.payload.text) return
        const post = state.find((item) => item.id === action.payload.postId)
        if (!post) return
        post.comments.push({
          id: action.payload.id,
          text: action.payload.text,
        })
      },
      prepare(postId, text) {
        return { payload: { postId, id: nanoid(), text: text.trim() } }
      },
    },
    deleteComment: {
      reducer(state, action) {
        const post = state.find((item) => item.id === action.payload.postId)
        if (!post) return
        post.comments = post.comments.filter(
          (comment) => comment.id !== action.payload.commentId,
        )
      },
      prepare(postId, commentId) {
        return { payload: { postId, commentId } }
      },
    },
  },
})

export const {
  addPost,
  updatePost,
  deletePost,
  toggleComments,
  addComment,
  deleteComment,
} = postsSlice.actions

export default postsSlice.reducer
