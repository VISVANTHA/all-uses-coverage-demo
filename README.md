# all-uses-coverage-demo

Demo repository for the **White Box / Data Flow Testing / All Uses Coverage** technique
(see `DS-049-064_WhiteBox_Coverage_Matrix.xlsx`).

- `frontend/` — Angular 20 app
- `backend/` — Node.js/Express app
- `metrics/` — one stub folder per All-Uses Coverage metric, present on `main`

## Metrics

| # | Metric | Named output |
|---|--------|--------------|
| 1 | Computational Use Detection (C-Use) | Data Processing Validation |
| 2 | Predicate Use Detection (P-Use) | Logic Influence Assessment |
| 3 | Definition-Use Pair Identification | Path Correlation Mapping |
| 4 | All-Uses Coverage Verification | Comprehensive Data Proofing |
| 5 | Partial Uses Coverage Detection | Data Flow Gap Analysis |
| 6 | Multiple Definitions Handling | Ambiguity Resolution |
| 7 | Cross-Function Use Detection | Inter-procedural Tracking |
| 8 | Unreachable Use Detection | Ghost Use Identification |
| 9 | Coverage Reporting Validation | Data Integrity Audit |
| 10 | Variable Use Detection | All-Uses Coverage % |

## Branches

- `main` — all 10 metrics present (full All-Uses Coverage).
- `not-covered-<metric-slug>` (×10) — one single metric folder removed.
- `not-covered-computational-use-detection-predicate-use-detection` — 2 metrics removed.
- `not-covered-definition-use-pair-identification-all-uses-coverage-verification-partial-uses-coverage-detection` — 3 metrics removed.
