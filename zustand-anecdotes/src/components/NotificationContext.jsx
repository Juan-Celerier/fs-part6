import { useReducer, useRef } from 'react'
import { NotificationContext } from '../contexts/notificationContext'

const notificationReducer = (state, action) => {
  switch (action.type) {
    case 'SHOW':
      return action.payload
    case 'HIDE':
      return null
    default:
      return state
  }
}

export const NotificationContextProvider = (props) => {
  const [notification, dispatch] = useReducer(notificationReducer, null)
  const timeoutRef = useRef(null)

  const notify = (message) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    dispatch({ type: 'SHOW', payload: message })
    timeoutRef.current = setTimeout(() => {
      dispatch({ type: 'HIDE' })
    }, 5000)
  }

  return (
    <NotificationContext.Provider value={{ notification, notify }}>
      {props.children}
    </NotificationContext.Provider>
  )
}