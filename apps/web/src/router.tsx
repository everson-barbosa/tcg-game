import { createBrowserRouter } from 'react-router-dom'
import { App } from './app.tsx'
import { BoardPage } from './pages/board/board.page.tsx'
import { CardsPage } from './pages/cards/cards.page.tsx'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
  },
  {
    path: '/board',
    Component: BoardPage
  },
  {
    path: '/cards',
    Component: CardsPage,
  }
])
