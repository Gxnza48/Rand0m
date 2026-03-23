import { BrowserRouter, Routes, Route } from "react-router-dom"
import { Layout } from "./components/layout/Layout"
import { Landing } from "./pages/Landing"
import { Dashboard } from "./pages/Dashboard"
import { Developers } from "./pages/Developers"
import { Pricing } from "./pages/Pricing"
import { Docs } from "./pages/Docs"
import { Changelog } from "./pages/Changelog"
import { Community } from "./pages/Community"
import { Status } from "./pages/Status"
import { RngApp } from "./pages/apps/Selection/RngApp"
import { CoinFlipApp } from "./pages/apps/Selection/CoinFlipApp"
import { DiceRollerApp } from "./pages/apps/Selection/DiceRollerApp"
import { NamePickerApp } from "./pages/apps/Selection/NamePickerApp"

import { WheelSpinnerApp } from "./pages/apps/Games/WheelSpinnerApp"
import { RockPaperScissorsApp } from "./pages/apps/Games/RockPaperScissorsApp"
import { TournamentApp } from "./pages/apps/Events/TournamentApp"
import { TeamGeneratorApp } from "./pages/apps/Events/TeamGeneratorApp"
import { ShuffleListApp } from "./pages/apps/Utility/ShuffleListApp"

import { GiveawayPickerApp } from "./pages/apps/Selection/GiveawayPickerApp"
import { DecisionMakerApp } from "./pages/apps/Creative/DecisionMakerApp"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/docs" element={<Docs />} />
        <Route path="/changelog" element={<Changelog />} />
        <Route path="/community" element={<Community />} />
        <Route path="/status" element={<Status />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="developers" element={<Developers />} />
          <Route path="pricing" element={<Pricing />} />
          
          {/* Miniapps */}
          <Route path="tool/rng" element={<RngApp />} />
          <Route path="tool/coin-flip" element={<CoinFlipApp />} />
          <Route path="tool/dice-roller" element={<DiceRollerApp />} />
          <Route path="tool/name-picker" element={<NamePickerApp />} />
          <Route path="tool/wheel-spinner" element={<WheelSpinnerApp />} />
          <Route path="tool/rock-paper-scissors" element={<RockPaperScissorsApp />} />
          <Route path="tool/tournament" element={<TournamentApp />} />
          <Route path="tool/team-generator" element={<TeamGeneratorApp />} />
          <Route path="tool/shuffle-list" element={<ShuffleListApp />} />
          <Route path="tool/giveaway-picker" element={<GiveawayPickerApp />} />
          <Route path="tool/decision-maker" element={<DecisionMakerApp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
