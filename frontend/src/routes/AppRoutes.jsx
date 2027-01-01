import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout'
import { NotFoundPage } from '../pages/NotFoundPage'
import { UnauthorizedPage } from '../pages/UnauthorizedPage'
import { FindBoardingHousesPage } from '../pages/public/FindBoardingHousesPage'
import { HomePage } from '../pages/public/HomePage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout fullWidth />}>
        <Route
          path="/find-boarding-houses"
          element={<FindBoardingHousesPage />}
        />
      </Route>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
