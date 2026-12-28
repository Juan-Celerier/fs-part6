import { useAnecdotes, useAnecdoteActions } from '../store'
import { useNotificationActions } from "../notificationStore";


const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { vote, removeAnecdote } = useAnecdoteActions()
  const { showNotification: notify } = useNotificationActions()

  const handleVote = async (anecdote) => {
    await vote(anecdote.id)
    notify(`you voted '${anecdote.content}'`)
  }

  const handleRemove = async (anecdote) => {
    if (window.confirm(`Remove '${anecdote.content}'?`)) {
      await removeAnecdote(anecdote.id)
    }
  }

  return (
    <div>
      {anecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
            {anecdote.votes === 0 && (
              <button onClick={() => handleRemove(anecdote)}>remove</button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList