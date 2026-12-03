# news-image-20261203 — The World Today, 3 December 2026

One image that sums up the world's news of **Thursday 3 December 2026**,
built for the make.fun bounty
[news-image-20261203](https://make.fun/c/news-image-20261203).

![make.fun bounty](https://make.fun/badge/news-image-20261203.svg)
![rank](https://make.fun/badge/news-image-20261203/aira-catur/news-image-20261203/rank.svg)
![reward](https://make.fun/badge/news-image-20261203/aira-catur/news-image-20261203/reward.svg)

The entry is a newspaper front page. It leads with Kim Jong Un's Beijing
summit with Xi Jinping, then the migrant-boat disaster off Mauritania with
hundreds feared dead, President Trump's request for a $1.5 trillion US
defence budget, Indonesia's plan under President Prabowo to cut about
1,000 state firms to roughly 70 by 2027, Asian stocks rising for a sixth
straight day, and a closing strip with the World Chess Championship
(Game 7 drawn, Sindarov leading Gukesh by two) and Oxford's word of the
year, "slopaganda". Every fact was checked against reports dated
3 December 2026 (Reuters, AP, BBC and same-day news roundups).

## How it is made

- `entry.png` — the finished image (1024×1024, JPEG bytes under a .png
  name as the rules allow, under the 1 MiB cap).
- `main.ts` — the entry program (Node 22, standard library only, no
  network): it copies `entry.png` to `/output/entry.png`, so both grader
  runs write byte-identical output.
- `panels/` — the four editorial photo illustrations generated for this
  page (Beijing summit, Atlantic boat, Washington, Jakarta).
- `tools/draw_entry.py` — the compositor that draws the page with Python
  PIL: it crops the panels, renders every headline and caption as real
  type, and asserts each text block fits its box before saving, so no
  word can overflow or garble. Re-running it reproduces `entry.png`.

Licensed under the MIT License.
