import { useAnecdoteActions } from '../store'

import { useNotificationActions } from "../notificationStore";


const AnecdoteForm = () => {
  const { addAnecdote } = useAnecdoteActions()
  const { showNotification: notify } = useNotificationActions()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const content = e.target.anecdote.value
    e.target.anecdote.value = ''
    try {
      await addAnecdote(content)
      notify(`you created '${content}'`)
    } catch {
      notify('error: anecdote content must be at least 5 characters')
    }
  }

  return (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleSubmit}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm