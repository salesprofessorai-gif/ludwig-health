# Scene catalogue – pick visuals by what they explain

All scenes live in `assets/template/src/`. Props ending in `At` are **frame offsets inside the scene window** (`rel(sceneStart, wordStart(i, 'word'))`). Every scene uses `useEnterExit()` for its fade/spring and `TopZone` (graphics above the head) unless marked **full screen**. Copy a scene and change its texts/icons rather than inventing a new pattern.

Shared helpers – `Scenes.tsx`: `useEnterExit`, `TopZone`/`ZONE`, `card`, `Label`, `Check`, `clamp`. `ScenesBV.tsx`: `Sparkle` (AI ✦), `NodeNetwork` (drifting AI network). `ScenesRB.tsx`: `PrinterIcon`, `RobotIcon` (with `spin`). `Logo.tsx`: official logo. Layout and captions: `Layout.tsx`, `Captions.tsx`.

## Hooks (first 3–5 s)
| Explains | Scene | File |
|---|---|---|
| Something stops → who is called? | `WhoGetsTheCall` (printer→robot swap, shake, blinking STOPPED, bouncing ?) | ScenesRB |
| A wrong AI answer → who pays? | `WrongAnswer` (chat bubbles, glitch, strike, WHO PAYS? stamp) | ScenesPL |
| AI does the work → who owns quality? | `AIWritesCode` (self-typing editor + shield ?) | ScenesQA |
| A shocking statistic | `HookStat` (counting %, node network, source) | ScenesBV |
| A date/time situation | `MondayClock`, `CalendarToggle` (date + OFF→ON default) | Scenes, ScenesUK |
| A message/announcement arrives | `PartnerMessage` (notification card), `PhoneNotification` | ScenesCZ, ScenesUK |
| Company intro | `LogoIntro` (logo hero with pulse rings + "Meet Professor Max") | ScenesSP |
| Then vs now | `OctoberDistributors` → `NovemberQuestion` (month chip flip, SOLD stamp) | ScenesPS |

## Numbers and data
| Explains | Scene | File |
|---|---|---|
| One big number + label | `KMFeatures` (counting "15" + feature label), `TrillionValue` ("$1T+ by 2035") | ScenesKM, ScenesPS |
| Share of a whole | `FivePercent` (100 dots, 95 fade, 5 light), `FortyPercent` (10 tiles light up) | ScenesBV, ScenesQA |
| Two groups compared | `MaturityBars` (two counting bars + source) | ScenesCZ |
| Old market down, new market up | `MarketLines` (self-drawing lines + counting % badge) | ScenesRB |
| Which part is worth most | `TrillionValue` bars (mark "illustrative" if no figures) | ScenesPS |
| Growth horizon | `YearsDecades` (arrow extends years → decades) | ScenesRB |
| Experience/credibility | `ThirtyYears` (count + channel chips + HANDS-ON stamp striking "theory") | ScenesSP |

## Processes and flows
| Explains | Scene | File |
|---|---|---|
| Steps done by a robot/agent | `USAWorkflow` (robot travels 3 stations, ticks) | ScenesKM |
| Work item through agents | `ShipPipeline` (PR card Review → Fix → Approve, policy lock) | ScenesQA |
| From A to B physically | `KMFeatures` lane (Press → Finishing), `OctoberDistributors` | ScenesKM, ScenesPS |
| Where work gets stuck | `WorkflowScan` (scan line stops at a step), `WhereStall` (pipeline + ?) | ScenesBV, ScenesSP |
| A chain of responsibility | `LiabilityChain` (5 nodes; CLAIM lands at bottom, climbs per contract term, breaks where a term is missing; "YOU") | ScenesPL |
| Parts bundled into one offer | `BundleContract` (items drop into "1 monthly contract") | ScenesRB |
| Skills transfer to a new field | `SkillsToRobotics` (tiles tick and merge into robot) | ScenesRB |
| Ingredients become a service | `TomorrowManaged` (AI/automation/robotics merge → Managed services → position/price/sell) | ScenesSP |

## Contrasts and shifts
| Explains | Scene | File |
|---|---|---|
| Switch of perspective / behaviour | `CustomerView` (Vendor→Customer), `SellUseToggle` (Selling AI → Using AI) | Scenes, ScenesCZ |
| Old focus → new opportunity | `MSPOpportunity` (strike "Writing software" → reliability gauge), `FirstSecond` (1 → 2) | ScenesQA, ScenesBV |
| Two sides, one approach | `TwoSides` (Today/Tomorrow + gold bracket) | ScenesSP |
| Looks great vs. reality | `BackflipSLA` (flipping robot vs day counter breaking the SLA) | ScenesPS |
| Delivery fine, growth stalls | `EngineStalls` (gauge sputters; "Busy" pushes "New business" off) | ScenesSP |
| Pressure reduced | `StaffWorkload` (people icons, shaking workload bar shrinks) | ScenesKM |
| Predictable for them, recurring for you | `CostRevenue` | ScenesRB |
| Digital + physical | `DigitalPhysical` | ScenesKM |

## Questions, checklists, roles
| Explains | Scene | File |
|---|---|---|
| A list of questions | `FiveQuestions` (5 rows, active one lit), `FourQuestions` (tool last) | ScenesPL, ScenesBV |
| Items ticked as named | `ProcessChecklist`, `TrainChecklist`, `TodayList` (2×2 grid), `OutcomeList`, `Checklist`, `TheyBuy` (chips rotate in) | various |
| Open responsibility | `WhoDecides` (empty name slots), `DealerQuote` (empty service fields + MISSING?) | ScenesQA, Scenes |
| Role changes | `BecomeManufacturer` (MSP → Manufacturer flip) | ScenesPL |
| Big question, full screen | `WhoTells` (**full screen**, gold bar) | ScenesUK |

## Rules, contracts, settings, news
| Explains | Scene | File |
|---|---|---|
| New rule from a date | `DateRules` (calendar + EU ring + topic chips) | ScenesPL |
| Applies to you | `AppliesToYou` (target rings) | ScenesPL |
| Contract can't exclude it | `NoContractingAway` (struck clause + stamp) | ScenesPL |
| Signing hesitation | `Contract` (signature stops, "1 question") | Scenes |
| Admin setting flips | `AdminNotice`, `SettingsPanel` (radio buttons) | ScenesUK |
| Regions/markets | `RegionChips`, `Europe`, `TimingMatters` (chips + stopwatch) | ScenesUK, Scenes, ScenesRB |
| Several news items | `NewsTicker` (cards with place pins + tags) | ScenesPS |
| Disclaimer | `NotLegalAdvice` (scale card) | ScenesPL |

## Quotes and announcements
| Explains | Scene | File |
|---|---|---|
| A quote, word by word | `QuoteCard` (**full screen**), `LorenzQuote` (**full screen**, attribution), `StartingPoint` (top zone) | Scenes, ScenesKM, ScenesCZ |
| Partnership/ambassador news | `Ambassador` (**full screen**: logo + partner seal spins in + mascot crawls in) | ScenesRB |

## End cards (always one CTA, gold button, AI-avatar line)
| Use | Scene | File |
|---|---|---|
| Default | `EndCardCTA({headline, cta, sub?})` | ScenesUK |
| Partnership | `EndCardPartner({headline, sub, cta, partner})` | ScenesBV |
| Book a call + URL | `EndCardBook` | ScenesSP |
| Logo × partner seal | `EndCardRobot` | ScenesRB |
| Thesis line + scan CTA | `EndCard` | Scenes |

## Reference compositions (copy as skeleton)
`PostSale.tsx` (news, 45 s) · `AIQuality.tsx` (explainer, 46 s) · `AgentLiability.tsx` (long legal explainer, 79 s) · `CompanyIntro.tsx` (brand intro) · `PrintRobots.tsx` · `RobotCall.tsx` (partner announcement, dynamic) · `ClaudeUKCopilot.tsx` (calmer) · `CustomerZero.tsx` (calm, data).
