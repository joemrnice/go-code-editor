import { Routes, Route } from "react-router-dom"
import GoEditor from "./pages/GoEditor"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GoEditor />} />
    </Routes>
  )
}