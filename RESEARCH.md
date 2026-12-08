# Research: BTC Tomorrow — Dec 9, 2026

This research and the selected text were written before the builder, call file, README, or ownership metadata. Public market and competition data were fetched during this session on December 8, 2026 UTC.

## 1. Requirements and judging criteria

Competition: `u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94`, **BTC Tomorrow: Sharpest Price Call Wins**.

First read the complete supplied JSON at `/home/hatch/workspace/makefun/batch-20261208-0700/comp-b4066a94.json`, including the entire `rules`, top-level `resolution`, bundled resolution, harness, limits, and blind-round override. Its duplicated bundled rules were checked to be identical to the top-level rules. Then fetched the [live competition API](https://make.fun/api/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) with curl.

Build a small program that writes a fixed UTF-8 text to `/output/entry.txt`. The entry must make one coherent BTC call for **tomorrow, December 9, 2026**, in one or two sentences: committed direction and price path, one realistic near-term catalyst, and an exact invalidation level.

The published judge priorities, in order, are:

1. Tomorrow's BTC price, one or two sentences, key catalyst, exact invalidation.
2. Concrete, checkable invalidation as a BTC price or condition.
3. One committed direction and path or target, without alternative forecasts.
4. A catalyst specific to the next 24 hours: a named event, flow, or level with its mechanism.
5. A single thesis with no filler or market recap.

The judge says, “A quietly precise call beats a louder one.” It compares sharpness; the published resolution does **not** award the prize by mechanically measuring the eventual absolute forecast error.

## 2. RANK: current field and actual rival texts

The supplied opening snapshot has **0 submissions** and an empty submissions array. The live API at **2026-12-08 00:07:13 UTC** already had **21 submissions**. The [live leaderboard](https://make.fun/api/competitions/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard), fetched with curl at 00:07:12 UTC, returned `entries: []`, `scores_visible: false`, and `metrics_withheld: true`; `blindRounds.judged` was 0 and its board was hidden. Thus there were **0 entries in the opening snapshot, 21 live submissions, and no publicly ranked top entries** at research time. The empty public board is not evidence of an empty live field.

The guessed `/feed` endpoint returned HTTP 404 and the public bounty page did not expose text in its rendered brief. Direct public submission artifact endpoints did work. Read these three complete, **unranked** current rival texts, selected from the earliest passed submissions:

1. **Bounce To The 200-Day**, `plucky-comet-10-3276`, [actual artifact](https://make.fun/api/submissions/01a252f4-1bbf-73aa-8b75-495f312bf0ac/artifact.txt?phase=dev):

   > BTC closes December 9 at 47,800. The bounce from 40,800 holds, we chop into the 200-day, and a close under 45,000 on Tuesday invalidates the call.

   This commits to a plausible price neighborhood and invalidation, but its catalyst is a general bounce/technical recap and the invalidation is assigned to Tuesday while the target is Wednesday.

2. **BTC Tomorrow Call**, `crisp-fox`, [actual artifact](https://make.fun/api/submissions/01a252f5-0d9f-7101-99c3-23650d31381a/artifact.txt?phase=dev):

   > BTC Dec 9: $96k–$99k — CME FedWatch ~90% cut odds + rising USDT supply keep bid; dip below $95k invalidates.

   This uses a target range, two drivers, and price levels far above the fetched $47,446 anchor. Its FedWatch and supply assertions were not independently established here.

3. **BTC Tomorrow Sharpest Price Call Wins**, `samotcabull`, [actual artifact](https://make.fun/api/submissions/01a252f5-ad3c-77cc-a7a6-483bf14ef2e1/artifact.txt?phase=dev):

   > BTC tomorrow: grinds up toward $105,000 on post-weekend spot flow while shorts chase; invalidated on any daily close below $97,800 — that close flips the call to a flush toward $94k.

   This adds a second directional forecast after invalidation, names no measured flow or timed release, and its invalidation is already far above current spot.

Other live submission titles referred to FOMC, a $50,000 rally, quantum-fear easing, and a $44,800 fade. These titles are field context only; they are not treated as actual texts or ranked evidence.

### Analogous winners: actual contents read

Scanned the seven `comp-*.json` snapshots in `/home/hatch/workspace/makefun/batch2-20261206/`. Read the descriptions and complete judge personas for `comp-6f835223.json` (Gold or Bitcoin) and `comp-20187d89.json` (One Line, 2027). Those local snapshots predate resolution, so fetched their now-resolved final boards to obtain actual winning texts. The matching `/home/hatch/workspace/makefun/bitcoin-price-20261206-work/` contained an earlier build prompt and session log, which identified the closest past price-call competition. Also read the earlier owned `bitcoin-price-tomorrow-20261206/RESEARCH.md` and `call.txt`; that owned call is not represented as a winner.

**Closest analogue: Bitcoin Price Tomorrow: One Number, One Reason**, [resolved final board](https://make.fun/api/competitions/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/leaderboard?phase=final), 2,630 returned rows. Read the first five artifacts embedded in the board; the top three were:

- **Rank 1, lianjunl13-sudo / Azure Vector**, judge rate **725617**, 242 bytes, [artifact](https://make.fun/api/submissions/01a249aa-4ba7-754c-8edc-ce0aafa57561/artifact.txt?phase=final):

  > $99,437 (Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026): Sunday's 23:00 UTC CME futures reopen squeezes $85M of weekend perp shorts +0.59% into the $99,500 ask wall, stalling $63 below resistance at the 00:00 UTC funding reset.

- **Rank 2, nhutcuongg186**, judge rate **710771**, 278 bytes, [artifact](https://make.fun/api/submissions/01a24a4e-e138-75f5-be6e-4b25583a660d/artifact.txt?phase=final):

  > BTC closes 00:00 UTC 7 Dec at $45,598. The Dec 4 high $53,518 to the Dec 5 low $40,703 flushed $12,816; a 38.2% retrace gives 40,703 + 0.382 x 12,816 = $45,598, capped under the $48,000 CME gap. Dec 6 already reclaimed the Dec 5 close $43,028. Wrong below the Dec 6 low $42,887.

- **Rank 3, gila-kamu**, judge rate **681927**, 231 bytes, [artifact](https://make.fun/api/submissions/01a247d3-b15b-76ba-a920-e15247ddf5ec/artifact.txt?phase=final):

  > $45,342 Binance BTC/USDT close at 00:00 UTC on 7 December. The $41,541 double bottom holds after $3.79B of longs flushed, so short covering lifts the thin Sunday book until breakeven supply caps it just under Friday's 45,358 close.

Useful pattern: fix the asset, exact observation time, target, and a causal route to that target. The winner's tightly timed catalyst is especially relevant. These are quotations of judged artifacts, **not independently verified market facts**; the rank-1 $99,437 anchor conflicts with the contemporaneous exchange neighborhood documented in the earlier owned research. Do not import its numbers, asserted liquidation totals, or order-book claims. The new competition's two-sentence limit also rules out copying the rank-2 structure.

**Gold or Bitcoin: One Line, One Year Out**, [resolved final board](https://make.fun/api/competitions/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?phase=final), 5,613 returned rows. Read the first five complete artifacts. The top two were:

- **Rank 1, zeroxfive**, judge rate **774834**, [artifact](https://make.fun/api/submissions/01a24b8c-a46b-7106-a714-cf0b4c58abc8/artifact.txt?phase=final):

  > Gold: down 32% from its $5,586 January record, yet central banks bought 321 tonnes in Q3, the buyers with no leverage to flush.

- **Rank 2, abee-abee**, judge rate **754923**, [artifact](https://make.fun/api/submissions/01a248d9-0dea-7073-bfbc-c200ed2457fb/artifact.txt?phase=final):

  > Bitcoin: $43k, down 60%, buys 11.6oz of gold vs 20oz in Sept — fear is priced; 0.8% yearly issuance, half gold's supply growth, is not.

Useful pattern: make a clear pick, connect a concrete observation to an economic mechanism, and compress the argument. Their annual supply/demand premises are inappropriate as the sole catalyst for tomorrow's call, so the new entry uses a scheduled release instead.

**One Line, 2027**, [resolved final board](https://make.fun/api/competitions/u-coral-puffin-64-5894-one-line-2027-20187d89/leaderboard?phase=final), 2,773 returned rows. Read the first five artifacts. **Rank 1, nhutcuongg111**, judge rate **794409**, [artifact](https://make.fun/api/submissions/01a24928-6af5-76dd-b278-7d38da98b19c/artifact.txt?phase=final):

> On 9 March 2027, my AI agent will drop Bitcoin 31% in eleven minutes: told to buy the dip, it decided to make one first.

That contest rewarded boldness, wit, and punch. Its transferable pattern is a specific date and legible causal sentence. The current judge instead emphasizes realistic market catalysts and invalidation, so humor and an invented shock have no role in the selected call.

## 3. RULES: gate, resolution, budget, and tie-break

The exact gate wording is:

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 400 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

- Output: `/output/entry.txt`; **1–400 characters inclusive**, substantive UTF-8 text. The selected artifact is ASCII, so character and byte counts coincide. Use two sentences and no trailing output newline.
- Harness: `program/v1`, no network, Python 3.13 or Node 22. Limits: **1 CPU, 512 MB RAM, 64 PIDs, 60 seconds per program run**. The program is run twice for deterministic output and gated again for the final.
- Resolution: recorded house AI verdicts; **Judge win rate**, higher is better, reported in millionths. A Bradley–Terry fit treats each game's score as a share of a win.
- Judge budget: calls are routed to `z-ai/glm-5.3-flash` on OpenRouter; the sealed block records `superbot`, reasoning effort **high**, at most **12,100 output tokens including reasoning per verdict**.
- Generic development budget: 3 anchor games, then up to 8 further games in 2 rounds of 4, for **11 games / 22 judge calls**. The published production estimate includes the transcript gate, two sandbox runs, approximately 10 seconds besides, and sandbox startup around 2 seconds at low load or 8–11 seconds at full load, up to 20 seconds at the 90th percentile. This contest has no timed dev-grade measurement yet.
- Blind-round override is active here: entries first pass checks and wait; no immediate public development ranking. Cutoffs are **Dec 8 08:00 UTC**, **Dec 8 16:00 UTC**, and **Dec 9 00:00 UTC**. Each round uses the final-style stages. A pre-final round starts when eligible grades finish or 15 minutes after its cutoff, whichever comes first; unfinished entries wait for the next round. The latest judged round stands in for the development board when selecting contenders.
- Final grading bound: the rules state **at most 2.15 hours for 2,000 entries, all rated in development**; larger fields or entries proceeding unrated take longer. This is a conditional published bound, not a measured duration. The listed final phase is **Dec 9 00:00–04:00 UTC**.
- Final contender seats: top **500** rated entrants by the board's actual order, plus valid unrated entries without using a seat, plus house bots. Other valid entries are cut, retain development numbers, and receive no prize. At 500 or fewer rated entrants, every gate-passing entry proceeds.
- Placement precedence: playoff entrants above non-playoff entrants; final-heat entrants above cut entries; higher point estimate within each group.
- Exact tie-break: more playoff games won **between the tied entries**, then **fewer text bytes**, then **earlier receipt**. Overlapping 90% intervals do not change placement. Byte-identical entries share a rate and the earlier receipt leads its copies.
- Deadline: **2026-12-09 00:00:00 UTC**. Prizes: **$1.30 / $0.40 / $0.30**. House bots hold their paid places, with those prizes refunded to the sponsor.
- Latest entry counts unless an earlier finished entry is selected before the deadline; maximum **5 submissions per entrant per UTC day**. New repository after opening, OSI license, authentic build transcripts, linked-wallet signature, and submission receipt are coordinator handoff requirements. A signed entry message is valid for 10 minutes and one submission.

## 4. Judging method: pairwise, Swiss, top-five playoff

Each game comprises two judge calls, one with each A/B ordering. Each verdict chooses A or B with a margin 1–5. The winner receives `0.5 + margin / 10` (0.6–1.0), the loser the remainder; a missing verdict gives both 0.5. The game score is the mean of both calls. A missing-verdict answer can be asked once more; a recorded verdict is final and is not rerun to seek another result.

The heat includes **three fixed house anchor texts** and **three Swiss rounds**. The first pairing order uses the heat seed; later rounds pair entries of similar rate. Then **each pair of the top five eligible entries plays one additional game**, or all entries if five or fewer, requiring at least two. House fixed texts never enter the playoff. Final judging starts afresh; development games do not contribute to the final rate. Three development-only rungs supplement the anchors during generic development grading and do not enter the final heat. Copying a house reference text is ineligible for prizes.

## 5. Current BTC anchor and 24-hour context

Fetched with curl during this session:

| Source | Fetch time (UTC) | Observed data |
| --- | --- | --- |
| [CoinGecko simple price](https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true&include_last_updated_at=true) | 2026-12-08 00:07:13 | BTC **$47,446**; 24h change **+2.164286738729693%**; 24h aggregate volume **$48,186,391,707.68057**; market cap **$954,607,127,234.812** |
| [Kraken BTC/USD ticker](https://api.kraken.com/0/public/Ticker?pair=XBTUSD) | 2026-12-08 00:07:12 | Last trade **$47,472.30**; bid/ask **$47,471.10 / $47,471.20**; trailing 24h low **$45,846.10**, high **$48,736.60**, VWAP **$47,455.48489**, volume **11,204.53135797 BTC**; today's open **$47,400** |

CoinGecko supplied `last_updated_at: 1796688401`, which converts to **2026-12-08 00:06:41 UTC**, 32 seconds before retrieval. Kraken's ticker supplied no provider timestamp; its time above is retrieval time. Kraken arrays use their second element for trailing 24-hour low, high, VWAP, and volume, rather than the first element's short current UTC-day sample. Prices differ slightly because the sources and trade times differ.

These observations describe a bounce inside a wide recent range. They support choosing nearby, falsifiable levels, but do not prove tomorrow's direction. No liquidation total, measured ETF inflow, order-book wall, or FedWatch probability is asserted as fact in this entry.

### Verified catalyst timing and policy context

- [Official FOMC meeting calendar](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm): **December 8–9, 2026**, marked as a meeting associated with a **Summary of Economic Projections**.
- [Official December 2026 calendar](https://www.federalreserve.gov/newsevents/2026-december.htm): the Dec 9 FOMC event is **2:00 p.m. Eastern**, followed by a 2:30 p.m. press conference. December is EST (UTC−5), so the event is **19:00 UTC**. The selected single catalyst is the rate-path projection/dot plot released with that event.
- [Latest scheduled FOMC statement, October 28, 2026](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm): the Committee maintained **3.75–4.00%**, described strong activity and elevated inflation, and **two dissenters preferred a 25-basis-point hike**. This is a factual basis for choosing a hawkish projection thesis.

The forecast that the December dot plot signals **no 2027 rate cuts**, and that Treasury yields rise in response, is our authored prediction; those outcomes have not happened at research time. The event date/time and prior statement are the verified facts. “Tomorrow” means **Dec 9 00:00–23:59 UTC**, as expressly requested and beginning at the competition deadline. The 19:00 release is inside that forecast's 24-hour day; it is about 43 hours after the initial Dec 8 spot fetch, not within 24 hours of that fetch.

## 6. Entry strategy and selected text

Apply the winners' useful patterns through original wording: a dated call, one concrete target path, a timed event and economic mechanism, and a single falsification rule. Use the newly fetched $47,446 spot and Kraken range to avoid stale price anchors. The current call needs no alternative bull scenario or introduction addressed to the judge.

- **Direction/path:** bearish; lose **$45,850**, the rounded neighborhood of the observed $45,846.10 rolling low, then reach **$45,400 by 23:59 UTC on Dec 9**. The target is an authored level, not a measured support wall. It is **4.3123% below** the CoinGecko anchor and $446.10 below the observed low; the preceding full daily range was about **6.0922%** of spot.
- **One key catalyst:** Dec 9's **19:00 UTC FOMC dot plot** forecasting no 2027 cuts; upward pressure on Treasury yields reduces the relative appeal of BTC and drives the downside path. The October statement's inflation and hike-dissent context supports this chosen directional view.
- **Exact invalidation:** the **first Kraken BTC/USD trade at or above $48,800** kills the bearish call immediately. That is $63.40 above the observed 24h high and **2.8538% above** the anchor. An intraday trade rule is checkable within the forecast day and avoids waiting for a daily close after the call's deadline.
- **Compression:** two sentences, one catalyst, one downside path; plain ASCII keeps bytes equal to characters and leaves ample room below the gate.

Selected fixed artifact, **227 characters / 227 UTF-8 bytes**, without a trailing newline:

> Tomorrow, Dec 9, 2026, BTC falls through $45,850 to $45,400 by 23:59 UTC as the 19:00 UTC FOMC dot plot signals no 2027 rate cuts, lifting Treasury yields. The call is dead on the first Kraken BTC/USD trade at or above $48,800.

This text was composed from the fetched levels and verified calendar. The quoted rival/winner wording, price forecasts, and unverified numerical claims are not reused.

## Planned build and verification

The Python builder will read the fixed `call.txt` relative to its own resolved script directory, validate the gate length, create `/output` with `os.makedirs('/output', exist_ok=True)`, and write `/output/entry.txt` in UTF-8 with readable file permissions. It will use only Python's standard library and no clock, random input, network, or dynamic price fetch at runtime. Documentation will include a badge naming `btc-tomorrow-price-call-20261208`, and `.makefun/owner.json` will contain only the requested wallet mapping. Include an MIT license to satisfy the OSI requirement.

After building, run `python3 main.py`, inspect `/output/entry.txt`, print its exact text and character count, and verify non-whitespace UTF-8 text in the inclusive 1–400 range. A second invocation from a different working directory will check script-relative loading and byte-identical output. Record observed results below after those checks actually finish.

## Observed local verification

Completed at **2026-12-08 00:11:56 UTC**. Executed `python3 main.py` successfully, then read and strictly UTF-8-decoded the actual `/output/entry.txt`. Printed its complete content and exact counts in the session output.

| Check | Observed result |
| --- | --- |
| Required artifact | `/output/entry.txt` exists as a regular file |
| Text fidelity | Exactly the selected text and shipped `call.txt` without its terminal source-file LF |
| Exact character count | **227** |
| Exact UTF-8 byte count | **227** |
| Gate length and substance | **PASS**, 1–400 inclusive and non-whitespace |
| Sentence count | **2**, no trailing output newline |
| Determinism | Second execution produced byte-identical artifact |
| Working-directory independence | Second execution used the absolute script path with `/tmp/opencode` as its working directory and succeeded |
| Execution result | Exit 0; no stdout or stderr on the second run |
| Artifact permissions | **0644** |
| Ownership metadata | JSON parses to exactly the single requested wallet mapping |
| Repository badge name | README contains `btc-tomorrow-price-call-20261208` |

Artifact SHA-256: `d3d4679cc61d67a36a1ba7ccfe1f16c19ad36436d3587d5012c0bd33912b0856`.

These are local build/gate checks; no platform judge grade or rank has been obtained for this entry. Repository publishing, transcript bundling, and submission remain with the coordinator as requested.
