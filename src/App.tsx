/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MarginaliaPortfolioTemplate from "./components/MarginaliaPortfolioTemplate"
import { IAGENCIA_PORTFOLIO_PROPS } from "./data/iagenciaPortfolioData"

export default function App() {
  return <MarginaliaPortfolioTemplate {...IAGENCIA_PORTFOLIO_PROPS} />
}
