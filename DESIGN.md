# DESIGN.md — news-image-20261203

## Idea

A broadsheet front page for a day that is still young. The competition
opened at 00:00 UTC and this build ran in the first hour of the day, so the
honest move is an **early edition**: lead with the story that defines the
day (Kim's state visit ends today), fill the page with what the morning
roundups actually reported, and print the coverage window on the page
itself instead of pretending the whole day has happened. Every story
carries its source; the lead and the secondary stories also carry a
status line (the 29 Nov winner's audit framing).

## Layout (1024x1024, one composition)

- Top bar + masthead: "THURSDAY 3 DECEMBER 2026" in 52 pt serif — the
  date is the first thing the judge must see (criterion 1).
- Black stats strip: 43 stories, 16 countries, 10 fields, coverage to
  ~01:00 UTC.
- Lead: Kim Jong Un's state visit ends; armoured train + Great Hall scene.
- Three secondary headlines: Hasan execution due today, Huang testifies
  in public, Victoria Cross in Canberra.
- Six illustrated panels (3 x 2 grid), each a hand-drawn flat SVG scene
  plus a headline and a one-line caption: Marsh century, Nikkei open,
  INTERPOL vote, NHS masks, Rajya Sabha bills, PM Wong in Ho Chi Minh City.
- Thirty-three briefs in three columns — the breadth (criterion 2) lives
  here, each with its source.
- UTC timeline: 00:01 Nikkei opens, 00:22 AP on Xi–Kim, ~01:00 this
  edition closes, daytime Asia (Rajya Sabha / Wong / INTERPOL), 19:00
  Hasan execution due (13:00 CT).
- Footer: date-check note naming the earlier-day stories that were
  deliberately left out.

## Legibility

High-contrast newsprint palette (ink black on cream, one red accent),
serif headlines, sans-serif body. Verified from a real browser capture
at 1024 px and downscaled to 300 px: masthead, lead and all ten panel
headlines stay readable at 300 px; the briefs are detail for the
full-size view. Two layout passes after the first capture fixed a page
overflow that cut the timeline and footer (briefs went from two columns
to three, scenes tightened), then a footer line clipped at the bottom edge.

## Date rule

Every story below happened or was first reported on Thursday 3 December
2026 in some time zone, as carried by wire and press roundups published
that morning (checked ~01:00 UTC). Stories whose event or first report
fell on an earlier day were excluded even though the morning roundups
carried them: Alaska M7.4 quake (30 Nov), Myanmar school bus crash
(29 Nov), Iran–Starlink report (28 Nov), UN Lebanon report (1 Dec),
Mauritania boat disaster (1 Dec), Lok Sabha delimitation vote (1 Dec),
India–NZ Test draw (1 Dec), Michael Caine (1 Dec), Warren Buffett
(2 Dec), Oxford "slopaganda" (1 Dec), Lutnick subpoena reversal (2 Dec),
Senate Epstein-files bill (2 Dec), Spotify Wrapped (2 Dec).
"Today" and "scheduled" items are events set for 3 December itself
(Hasan execution 13:00 CT, Huang testimony, INTERPOL vote, Rajya Sabha
session, PM Wong's visit); the image's timeline marks them as scheduled,
not as done.

## Sources — all 43 stories

Counts: 10 panels + 33 briefs = 43. Regions: China, North Korea, South
Korea, Japan, Hong Kong, Singapore, Vietnam, India, Australia, New
Zealand, United Kingdom, Greece, Norway, Kuwait, Qatar, Colombia, USA
(16 countries). Fields: diplomacy, justice, technology, sport, markets,
health, politics, culture, energy, society (10).

### Panels (10)

1. CHINA / NORTH KOREA — Kim Jong Un ends his first state visit to China
   in 44 years; KCNA reports Thursday the leaders were "satisfied" after
   tea at Zhongnanhai; Kim toured Tianjin, heads home today. (KCNA / AP /
   Reuters)
2. USA — 10th Circuit clears the way for Nidal Hasan's execution by
   firing squad, due 13:00 CT at Fort Hood; first US military execution
   since 1961. (AP)
3. USA — Nvidia CEO Jensen Huang testifies in public before the Senate
   Banking Committee on chips reaching China and the Megaspeed affair.
   (AP / Reuters)
4. AUSTRALIA — Governor-General Sam Mostyn awards the Victoria Cross to
   Sergeant David Anthony Hore at the Australian War Memorial, Canberra.
   (Australia Issue)
5. AUSTRALIA — Mitchell Marsh scores 105 off 58 as Australia beat England
   by 33 runs in the 5th T20I in Canberra. (Australia Issue)
6. JAPAN — Nikkei opens +0.3% at 60,832.90, led by banks and metals.
   (TradingView / Dow Jones, 00:01 UTC)
7. HONG KONG — INTERPOL's 94th General Assembly closes with a vote on
   tracking global fugitives. (China News)
8. BRITAIN — NHS hospitals in England and Scotland ask patients and staff
   to wear masks as flu hospitalisations surge. (UK Issue)
9. INDIA — Rajya Sabha takes up the delimitation package: 850-seat House,
   33% women's quota. (Times of India / PIB)
10. SINGAPORE / VIETNAM — PM Lawrence Wong visits Ho Chi Minh City to
    co-chair the 3rd Annual Leaders' Meeting with PM Le Minh Hung.
    (Singapore News)

### Briefs (33)

1. Virgin Australia cabin crew reach pay deal; rival union prepares
   strike. (Australia Issue)
2. AEMC warns power prices could rise 20% by 2036 without new renewables
   build-out. (Australia Issue)
3. New AI tool forecasts bluebottle stings at 254 east-coast beaches.
   (Australia Issue)
4. Police probe suspected murder-suicide: woman found near Wedding Cake
   Rock, two children dead in Riverwood. (Australia Issue)
5. Jury convicts mother of murder by reckless indifference in baby death
   case. (Australia Issue)
6. Man arrested over shooting of boxing coach in Sydney car park.
   (Australia Issue)
7. ITZY to release premium best album ALL IN on 22 Dec, five years after
   Japan debut. (Japan Issue)
8. Korean prosecutors investigate student for cheating at three university
   entrance exams. (Korea News)
9. Serving Korean military officer arrested after stealing a car while
   drunk and crashing into a ditch. (Korea News)
10. NZ Gas Industry Co warns declining supply could cost $2bn and 10,000
    jobs by 2035. (NZ News)
11. Minors and guardians arrested in Heraklion over 14 thefts from cars
    and school canteens. (News Greece)
12. Qatar Foundation and Kuwait Foundation sign strategic Gulf research
    partnership. (News Kuwait)
13. Oslo University Hospital turns away 50 pregnant women a week over
    capacity. (News Norway)
14. Colombian president announces surrender of Jimmy Martinez.
    (Colombia News)
15. Student stabbed in chest near Shalimar Bagh metro station after
    school dispute. (India Issue)
16. Hanuman Ansh passes Rs 450 crore worldwide, faces backlash after OTT
    release. (India Issue)
17. Chinese tech giants shift Nvidia spending to domestic suppliers amid
    US export curbs. (China News)
18. Hong Kong Top Talent visa holders earn HK$40,000 a month, nearly
    double the average wage. (China News)
19. China's State Council meeting backs long-term capital to steady
    markets. (China News)
20. New payment system cuts cross-border hospital bill settlement to
    minutes in the Greater Bay Area. (China News)
21. Transport for London releases Christmas and New Year travel plans.
    (UK Issue)
22. GCSE English Literature "modern text" redefined to start in 1960.
    (UK Issue)
23. Environment Agency rates 16 of 20 England river swimming spots poor.
    (UK Issue)
24. West Midlands Police apologise after coroner rules 1984 death murder,
    not suicide. (UK Issue)
25. Rosebank oil field decision still undecided; likely postponed to 2027.
    (UK Issue)
26. Charity warns disability benefit cuts could cost households over
    £2,000 a month. (UK Issue)
27. Foreign Secretary Miliband summons Chinese ambassador over alleged
    stun weapon use. (UK Issue)
28. Two savers win £1m each in December Premium Bonds draw; £503m paid
    out. (UK Issue)
29. BBC director-general says streaming fee changes will not alter
    funding. (UK Issue)
30. Premier League panel backs red card against Manchester United despite
    the ban being overturned. (UK Issue)
31. Dentist accused of murdering wife in Wolverhampton. (UK Issue)
32. Supreme Court rejects appeal to cut minimum term for murder killer.
    (UK Issue)
33. Timah Partners appoints former Samsung executive Sangho Jo to
    advisory board. (Singapore News)
