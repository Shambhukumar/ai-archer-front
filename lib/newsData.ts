import type { NewsData } from "./types";

// Raw scraped data – h=headline, d=description, l=link, i=image
const newsData: NewsData = {
    "NYT": {
        "all": [
            {
                "h": "Iran’s Fractured Leadership Is Struggling to Coordinate, Officials Say",
                "d": "As leaders are killed and replaced, Iranian negotiators may not know what their government is willing to concede in any negotiations.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/iran-leaders-trump-war.html",
                "i": null
            },
            {
                "h": "Kuwaiti Tanker Full of Oil Struck Off Dubai Day After Trump’s Threats",
                "d": "The vessel caught fire, its owner said. On Monday, President Trump had warned Iran that without a deal he would order attacks on infrastructure tar...",
                "l": "https://www.nytimes.com/live/2026/03/30/world/iran-war-trump-oil-news",
                "i": null
            },
            {
                "h": "A New U.S. Missile Hit a School and a Sports Hall in Iran. Here’s What We Know.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/us-missile-strike-iran-sports-hall-school.html",
                "i": null
            },
            {
                "h": "Offensive vs. Defensive: On Iran, the Distinction Matters for Britain’s Leader",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/31/world/europe/iran-war-united-states-britain-starmer.html",
                "i": null
            },
            {
                "h": "T.S.A. Workers Get Paid but Wonder When Next Check Will Come",
                "d": "A memo that President Trump signed ordering the D.H.S. to pay the officers did not specify whether they would be paid on a regular schedule.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/tsa-workers-paychecks-trump-executive-order.html",
                "i": null
            },
            {
                "h": "Senate Convenes, but G.O.P. Makes No Move to Pass House Bill to Reopen D.H.S.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/senate-republicans-dhs-shutdown.html",
                "i": null
            },
            {
                "h": "Senators Seek Answers From Trump Administration About Airport Immigration Arrests",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/senators-trump-airport-immigration-arrests.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30trump-news-tsa-pay1-bcjq/30trump-news-tsa-pay1-bcjq-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Mexico Pressures U.S. Over Deaths of Its Citizens in ICE Custody",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/mexico-ice-detention-deaths.html",
                "i": null
            },
            {
                "h": "After Months of Threats, Trump Softens His Stance on Blocking Oil to Cuba",
                "d": "The White House said the U.S. would evaluate oil shipments to Cuba on a “case-by-case basis,” after a Russian tanker full of crude reached the island.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/trump-threats-oil-cuba-sanctions.html",
                "i": null
            },
            {
                "h": "Florida Governor Signs Bill to Rename an Airport for Trump",
                "d": "The airport near West Palm Beach will be rebranded the President Donald J. Trump International Airport on July 1, if approved by the F.A.A.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/trump-airport-palm-beach-florida.html",
                "i": null
            },
            {
                "h": "Trump Reveals New Look for White House Ballroom After Times Article",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/upshot/trump-white-house-ballroom-plans.html",
                "i": null
            },
            {
                "h": "‘I Think That MAGA Is Dying’: Inside the Youth Movement at CPAC",
                "d": "At a sparsely attended Conservative Political Action Conference, young Republicans were eager to start the post-Trump era.",
                "l": "https://www.nytimes.com/2026/03/30/style/cpac-scene-maga.html",
                "i": null
            },
            {
                "h": "In Maine, Michigan and Beyond, Primary Season Is Getting Punchy",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/primary-elections-maine-michigan.html",
                "i": null
            },
            {
                "h": "Mark Sanford, Years After Scandal, Aims for a Comeback to Congress",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/mark-sanford-south-carolina-congress.html",
                "i": null
            },
            {
                "h": "Trump approval polls ›",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/donald-trump-approval-rating-polls.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30st-cpac-scene-01-bkhm/30st-cpac-scene-01-bkhm-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Wisconsin Supreme Court › Will a liberal winning streak continue?",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/wisconsin-supreme-court-election-polls-2026.html",
                "i": null
            },
            {
                "h": "Louisiana Senate › A Republican incumbent faces a primary challenge",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/louisiana-us-senate-election-polls-2026.html",
                "i": null
            },
            {
                "h": "California Governor › A crowded race in an open primary",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/california-governor-election-polls-2026.html",
                "i": null
            },
            {
                "h": "Turnout is high for Virginia’s redistricting referendum ›",
                "d": "Early Vote Tracker Turnout is high for Virginia’s redistricting referendum  ›",
                "l": "https://www.nytimes.com/2026/03/27/us/elections/virginia-redistricting-early-vote-tracker.html",
                "i": null
            },
            {
                "h": "Got a Tip? The Times offers several ways to send important information confidentially ›",
                "d": null,
                "l": "https://www.nytimes.com/tips",
                "i": null
            },
            {
                "h": "How A.I. Is Predicting When Japan’s Cherry Blossoms Bloom",
                "d": "Meteorologists are analyzing photographs and temperature data to forecast the exact date trees flower, information crucial to a multibillion-dollar...",
                "l": "https://www.nytimes.com/2026/03/31/world/asia/japan-cherry-blossoms-ai.html",
                "i": null
            },
            {
                "h": "What to Know About NASA’s Mission Around the Moon and Back",
                "d": "NASA plans to send astronauts on a 10-day trip around the moon in April, the first time anyone would travel that far since the Apollo program ended...",
                "l": "https://www.nytimes.com/interactive/2026/03/30/science/nasa-artemis-ii-moon-mission-what-to-know.html",
                "i": null
            },
            {
                "h": "Americans Have Never Been All That Excited About Going to the Moon",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/science/nasa-astronauts-moon-americans-mood.html",
                "i": null
            },
            {
                "h": "States Plow Ahead With A.I. Regulation, Defying Trump",
                "d": "States ranging from California to Utah are taking steps to place guardrails on the technology even after the president ordered them to stop.",
                "l": "https://www.nytimes.com/2026/03/30/technology/trump-states-ai-gavin-newsom-california.html",
                "i": null
            },
            {
                "h": "What to Know About California’s Executive Order on A.I.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/technology/california-ai-executive-order.html",
                "i": null
            },
            {
                "h": "Woman Spent 5 Months in Jail After A.I. Linked Her to Bank Fraud Case",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/north-dakota-facial-recognition-ai-errors-bank-fraud.html",
                "i": null
            },
            {
                "h": "Renoir, Cézanne and Matisse Paintings Are Stolen in 3-Minute Heist, Police Say",
                "d": "Thieves broke into the Magnani-Rocca Foundation outside Parma, Italy, officials said, and made off with paintings worth millions.",
                "l": "https://www.nytimes.com/2026/03/30/world/europe/parma-art-heist-renoir-matisse-cezanne-italy.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30biz-AI-STATES-newsom-promo-1-qvmw/30biz-AI-STATES-newsom-promo-1-qvmw-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Who Has the Edge in the Women’s Final Four?",
                "d": "South Carolina will meet UConn in a rematch of last year’s championship game, while U.C.L.A. looks to get revenge on Texas.",
                "l": "https://www.nytimes.com/athletic/7160006/2026/03/31/final-four-breakdown-uconn-south-carolina-texas-ucla/",
                "i": null
            },
            {
                "h": "UConn’s Game-Winner Was Unforgettable. So Was the Broadcast Call.",
                "d": null,
                "l": "https://www.nytimes.com/athletic/7157967/2026/03/30/grant-hill-braylon-mullins-uconn-duke-cbs/",
                "i": null
            },
            {
                "h": "Can You Fake Being Rich?A spate of popular social media accounts offer advice on how to achieve an “old-money” look.3 min readGetty Images",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/style/rich-old-money-tiktok.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30RICH-TOK-mhcl/30RICH-TOK-mhcl-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Michelle GoldbergShe Was a Famous Millennial Feminist. Her Polyamory Memoir Is Heartbreaking.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/feminism-polyamory-lindy-west.html",
                "i": "https://static01.nyt.com/images/2018/04/02/opinion/michelle-goldberg/michelle-goldberg-thumbLarge-v2.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Asli AydintasbasTrump, Don’t Make Churchill’s Deadly Mistake",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/31/opinion/trump-hormuz-turkey-dardanelles.html",
                "i": "https://static01.nyt.com/images/2026/03/31/opinion/31aydintasbas/31aydintasbas-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "W.J. HenniganAmerica Is Abandoning Morality",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/international-world/is-trump-threatening-to-commit-a-war-crime.html",
                "i": "https://static01.nyt.com/images/2024/03/06/opinion/WJ-Hennigan/WJ-Hennigan-thumbLarge.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Jacob WeisbergThe Epstein Class Had a Signature Weakness9 min read",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/epstein-elite-men.html",
                "i": "https://static01.nyt.com/images/2026/03/30/opinion/30weisberg-image/30weisberg-image-smallSquare252.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Palm Sunday Attack in Nigeria Leaves at Least 12 Dead",
                "d": "No one has claimed responsibility for the killings in the mostly Christian city of Jos, and the police have yet to arrest the gunmen.",
                "l": "https://www.nytimes.com/2026/03/30/world/africa/palm-sunday-attack-nigeria-dead.html",
                "i": null
            },
            {
                "h": "N.B.A. Approves Portland Trail Blazers’ Sale at $4.25 Billion Valuation",
                "d": "The sale to a group led by a Dallas businessman will mark the first time since 1988 that the Blazers have not been owned by Paul Allen or his siste...",
                "l": "https://www.nytimes.com/athletic/7129015/2026/03/30/trail-blazers-sold-tom-dundon-nba/",
                "i": null
            },
            {
                "h": "Michigan Synagogue Attack Was ‘Inspired by Hezbollah,’ Officials Say",
                "d": "The man who rammed his vehicle into the synagogue was purposely targeting the Jewish community, officials said, detailing his days of planning.",
                "l": "https://www.nytimes.com/2026/03/30/us/michigan-synagogue-attack-hezbollah.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30int-nigeria-attacks-1-kwbq/30int-nigeria-attacks-1-kwbq-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Barbie Event in Florida Draws Comparisons to Fyre Festival",
                "d": "Fans had high hopes for a Mattel-sanctioned convention center gathering that was billed as “the ultimate Barbie fan event.” Many were disappointed.",
                "l": "https://www.nytimes.com/2026/03/30/style/barbie-dream-fest-florida.html",
                "i": null
            },
            {
                "h": "The AthleticSports coverage",
                "d": null,
                "l": "https://www.nytimes.com/athletic/",
                "i": "https://static01.nyt.com/images/2025/03/25/multimedia/tamc-032525-connections-sports-edition-hp-img/tamc-032525-connections-sports-edition-hp-img-smallSquare252.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Play Connections: Sports Edition",
                "d": null,
                "l": "https://www.nytimes.com/athletic/connections-sports-edition",
                "i": null
            },
            {
                "h": "CookingRecipes and guides",
                "d": null,
                "l": "https://cooking.nytimes.com/",
                "i": null
            },
            {
                "h": "WordleGuess the 5-letter word with 6 chances.",
                "d": null,
                "l": "https://www.nytimes.com/games/wordle/index.html",
                "i": null
            },
            {
                "h": "ConnectionsGroup words that share a common thread.",
                "d": null,
                "l": "https://www.nytimes.com/games/connections?GAMES_connectionsRollout_1130=1_ConnectionsV2",
                "i": null
            },
            {
                "h": "Spelling BeeHow many words can you make with 7 letters?",
                "d": null,
                "l": "https://www.nytimes.com/puzzles/spelling-bee",
                "i": null
            }
        ],
        "img": [
            {
                "h": "Senators Seek Answers From Trump Administration About Airport Immigration Arrests",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/senators-trump-airport-immigration-arrests.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30trump-news-tsa-pay1-bcjq/30trump-news-tsa-pay1-bcjq-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Trump approval polls ›",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/donald-trump-approval-rating-polls.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30st-cpac-scene-01-bkhm/30st-cpac-scene-01-bkhm-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Renoir, Cézanne and Matisse Paintings Are Stolen in 3-Minute Heist, Police Say",
                "d": "Thieves broke into the Magnani-Rocca Foundation outside Parma, Italy, officials said, and made off with paintings worth millions.",
                "l": "https://www.nytimes.com/2026/03/30/world/europe/parma-art-heist-renoir-matisse-cezanne-italy.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30biz-AI-STATES-newsom-promo-1-qvmw/30biz-AI-STATES-newsom-promo-1-qvmw-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Can You Fake Being Rich?A spate of popular social media accounts offer advice on how to achieve an “old-money” look.3 min readGetty Images",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/style/rich-old-money-tiktok.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30RICH-TOK-mhcl/30RICH-TOK-mhcl-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Michelle GoldbergShe Was a Famous Millennial Feminist. Her Polyamory Memoir Is Heartbreaking.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/feminism-polyamory-lindy-west.html",
                "i": "https://static01.nyt.com/images/2018/04/02/opinion/michelle-goldberg/michelle-goldberg-thumbLarge-v2.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Asli AydintasbasTrump, Don’t Make Churchill’s Deadly Mistake",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/31/opinion/trump-hormuz-turkey-dardanelles.html",
                "i": "https://static01.nyt.com/images/2026/03/31/opinion/31aydintasbas/31aydintasbas-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "W.J. HenniganAmerica Is Abandoning Morality",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/international-world/is-trump-threatening-to-commit-a-war-crime.html",
                "i": "https://static01.nyt.com/images/2024/03/06/opinion/WJ-Hennigan/WJ-Hennigan-thumbLarge.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Jacob WeisbergThe Epstein Class Had a Signature Weakness9 min read",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/epstein-elite-men.html",
                "i": "https://static01.nyt.com/images/2026/03/30/opinion/30weisberg-image/30weisberg-image-smallSquare252.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Michigan Synagogue Attack Was ‘Inspired by Hezbollah,’ Officials Say",
                "d": "The man who rammed his vehicle into the synagogue was purposely targeting the Jewish community, officials said, detailing his days of planning.",
                "l": "https://www.nytimes.com/2026/03/30/us/michigan-synagogue-attack-hezbollah.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30int-nigeria-attacks-1-kwbq/30int-nigeria-attacks-1-kwbq-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "The AthleticSports coverage",
                "d": null,
                "l": "https://www.nytimes.com/athletic/",
                "i": "https://static01.nyt.com/images/2025/03/25/multimedia/tamc-032525-connections-sports-edition-hp-img/tamc-032525-connections-sports-edition-hp-img-smallSquare252.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            }
        ],
        "noImg": [
            {
                "h": "Iran’s Fractured Leadership Is Struggling to Coordinate, Officials Say",
                "d": "As leaders are killed and replaced, Iranian negotiators may not know what their government is willing to concede in any negotiations.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/iran-leaders-trump-war.html",
                "i": null
            },
            {
                "h": "Kuwaiti Tanker Full of Oil Struck Off Dubai Day After Trump’s Threats",
                "d": "The vessel caught fire, its owner said. On Monday, President Trump had warned Iran that without a deal he would order attacks on infrastructure tar...",
                "l": "https://www.nytimes.com/live/2026/03/30/world/iran-war-trump-oil-news",
                "i": null
            },
            {
                "h": "A New U.S. Missile Hit a School and a Sports Hall in Iran. Here’s What We Know.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/us-missile-strike-iran-sports-hall-school.html",
                "i": null
            },
            {
                "h": "Offensive vs. Defensive: On Iran, the Distinction Matters for Britain’s Leader",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/31/world/europe/iran-war-united-states-britain-starmer.html",
                "i": null
            },
            {
                "h": "T.S.A. Workers Get Paid but Wonder When Next Check Will Come",
                "d": "A memo that President Trump signed ordering the D.H.S. to pay the officers did not specify whether they would be paid on a regular schedule.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/tsa-workers-paychecks-trump-executive-order.html",
                "i": null
            },
            {
                "h": "Senate Convenes, but G.O.P. Makes No Move to Pass House Bill to Reopen D.H.S.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/senate-republicans-dhs-shutdown.html",
                "i": null
            },
            {
                "h": "Mexico Pressures U.S. Over Deaths of Its Citizens in ICE Custody",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/mexico-ice-detention-deaths.html",
                "i": null
            },
            {
                "h": "After Months of Threats, Trump Softens His Stance on Blocking Oil to Cuba",
                "d": "The White House said the U.S. would evaluate oil shipments to Cuba on a “case-by-case basis,” after a Russian tanker full of crude reached the island.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/trump-threats-oil-cuba-sanctions.html",
                "i": null
            },
            {
                "h": "Florida Governor Signs Bill to Rename an Airport for Trump",
                "d": "The airport near West Palm Beach will be rebranded the President Donald J. Trump International Airport on July 1, if approved by the F.A.A.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/trump-airport-palm-beach-florida.html",
                "i": null
            },
            {
                "h": "Trump Reveals New Look for White House Ballroom After Times Article",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/upshot/trump-white-house-ballroom-plans.html",
                "i": null
            },
            {
                "h": "‘I Think That MAGA Is Dying’: Inside the Youth Movement at CPAC",
                "d": "At a sparsely attended Conservative Political Action Conference, young Republicans were eager to start the post-Trump era.",
                "l": "https://www.nytimes.com/2026/03/30/style/cpac-scene-maga.html",
                "i": null
            },
            {
                "h": "In Maine, Michigan and Beyond, Primary Season Is Getting Punchy",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/primary-elections-maine-michigan.html",
                "i": null
            },
            {
                "h": "Mark Sanford, Years After Scandal, Aims for a Comeback to Congress",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/mark-sanford-south-carolina-congress.html",
                "i": null
            },
            {
                "h": "Wisconsin Supreme Court › Will a liberal winning streak continue?",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/wisconsin-supreme-court-election-polls-2026.html",
                "i": null
            },
            {
                "h": "Louisiana Senate › A Republican incumbent faces a primary challenge",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/louisiana-us-senate-election-polls-2026.html",
                "i": null
            },
            {
                "h": "California Governor › A crowded race in an open primary",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/california-governor-election-polls-2026.html",
                "i": null
            },
            {
                "h": "Turnout is high for Virginia’s redistricting referendum ›",
                "d": "Early Vote Tracker Turnout is high for Virginia’s redistricting referendum  ›",
                "l": "https://www.nytimes.com/2026/03/27/us/elections/virginia-redistricting-early-vote-tracker.html",
                "i": null
            },
            {
                "h": "Got a Tip? The Times offers several ways to send important information confidentially ›",
                "d": null,
                "l": "https://www.nytimes.com/tips",
                "i": null
            },
            {
                "h": "How A.I. Is Predicting When Japan’s Cherry Blossoms Bloom",
                "d": "Meteorologists are analyzing photographs and temperature data to forecast the exact date trees flower, information crucial to a multibillion-dollar...",
                "l": "https://www.nytimes.com/2026/03/31/world/asia/japan-cherry-blossoms-ai.html",
                "i": null
            },
            {
                "h": "What to Know About NASA’s Mission Around the Moon and Back",
                "d": "NASA plans to send astronauts on a 10-day trip around the moon in April, the first time anyone would travel that far since the Apollo program ended...",
                "l": "https://www.nytimes.com/interactive/2026/03/30/science/nasa-artemis-ii-moon-mission-what-to-know.html",
                "i": null
            },
            {
                "h": "Americans Have Never Been All That Excited About Going to the Moon",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/science/nasa-astronauts-moon-americans-mood.html",
                "i": null
            },
            {
                "h": "States Plow Ahead With A.I. Regulation, Defying Trump",
                "d": "States ranging from California to Utah are taking steps to place guardrails on the technology even after the president ordered them to stop.",
                "l": "https://www.nytimes.com/2026/03/30/technology/trump-states-ai-gavin-newsom-california.html",
                "i": null
            },
            {
                "h": "What to Know About California’s Executive Order on A.I.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/technology/california-ai-executive-order.html",
                "i": null
            },
            {
                "h": "Woman Spent 5 Months in Jail After A.I. Linked Her to Bank Fraud Case",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/north-dakota-facial-recognition-ai-errors-bank-fraud.html",
                "i": null
            },
            {
                "h": "Who Has the Edge in the Women’s Final Four?",
                "d": "South Carolina will meet UConn in a rematch of last year’s championship game, while U.C.L.A. looks to get revenge on Texas.",
                "l": "https://www.nytimes.com/athletic/7160006/2026/03/31/final-four-breakdown-uconn-south-carolina-texas-ucla/",
                "i": null
            },
            {
                "h": "UConn’s Game-Winner Was Unforgettable. So Was the Broadcast Call.",
                "d": null,
                "l": "https://www.nytimes.com/athletic/7157967/2026/03/30/grant-hill-braylon-mullins-uconn-duke-cbs/",
                "i": null
            },
            {
                "h": "Palm Sunday Attack in Nigeria Leaves at Least 12 Dead",
                "d": "No one has claimed responsibility for the killings in the mostly Christian city of Jos, and the police have yet to arrest the gunmen.",
                "l": "https://www.nytimes.com/2026/03/30/world/africa/palm-sunday-attack-nigeria-dead.html",
                "i": null
            },
            {
                "h": "N.B.A. Approves Portland Trail Blazers’ Sale at $4.25 Billion Valuation",
                "d": "The sale to a group led by a Dallas businessman will mark the first time since 1988 that the Blazers have not been owned by Paul Allen or his siste...",
                "l": "https://www.nytimes.com/athletic/7129015/2026/03/30/trail-blazers-sold-tom-dundon-nba/",
                "i": null
            },
            {
                "h": "Barbie Event in Florida Draws Comparisons to Fyre Festival",
                "d": "Fans had high hopes for a Mattel-sanctioned convention center gathering that was billed as “the ultimate Barbie fan event.” Many were disappointed.",
                "l": "https://www.nytimes.com/2026/03/30/style/barbie-dream-fest-florida.html",
                "i": null
            },
            {
                "h": "Play Connections: Sports Edition",
                "d": null,
                "l": "https://www.nytimes.com/athletic/connections-sports-edition",
                "i": null
            },
            {
                "h": "CookingRecipes and guides",
                "d": null,
                "l": "https://cooking.nytimes.com/",
                "i": null
            },
            {
                "h": "WordleGuess the 5-letter word with 6 chances.",
                "d": null,
                "l": "https://www.nytimes.com/games/wordle/index.html",
                "i": null
            },
            {
                "h": "ConnectionsGroup words that share a common thread.",
                "d": null,
                "l": "https://www.nytimes.com/games/connections?GAMES_connectionsRollout_1130=1_ConnectionsV2",
                "i": null
            },
            {
                "h": "Spelling BeeHow many words can you make with 7 letters?",
                "d": null,
                "l": "https://www.nytimes.com/puzzles/spelling-bee",
                "i": null
            }
        ],
        "descImg": [
            {
                "h": "Renoir, Cézanne and Matisse Paintings Are Stolen in 3-Minute Heist, Police Say",
                "d": "Thieves broke into the Magnani-Rocca Foundation outside Parma, Italy, officials said, and made off with paintings worth millions.",
                "l": "https://www.nytimes.com/2026/03/30/world/europe/parma-art-heist-renoir-matisse-cezanne-italy.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30biz-AI-STATES-newsom-promo-1-qvmw/30biz-AI-STATES-newsom-promo-1-qvmw-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Michigan Synagogue Attack Was ‘Inspired by Hezbollah,’ Officials Say",
                "d": "The man who rammed his vehicle into the synagogue was purposely targeting the Jewish community, officials said, detailing his days of planning.",
                "l": "https://www.nytimes.com/2026/03/30/us/michigan-synagogue-attack-hezbollah.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30int-nigeria-attacks-1-kwbq/30int-nigeria-attacks-1-kwbq-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            }
        ],
        "descNoImg": [
            {
                "h": "Iran’s Fractured Leadership Is Struggling to Coordinate, Officials Say",
                "d": "As leaders are killed and replaced, Iranian negotiators may not know what their government is willing to concede in any negotiations.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/iran-leaders-trump-war.html",
                "i": null
            },
            {
                "h": "Kuwaiti Tanker Full of Oil Struck Off Dubai Day After Trump’s Threats",
                "d": "The vessel caught fire, its owner said. On Monday, President Trump had warned Iran that without a deal he would order attacks on infrastructure tar...",
                "l": "https://www.nytimes.com/live/2026/03/30/world/iran-war-trump-oil-news",
                "i": null
            },
            {
                "h": "T.S.A. Workers Get Paid but Wonder When Next Check Will Come",
                "d": "A memo that President Trump signed ordering the D.H.S. to pay the officers did not specify whether they would be paid on a regular schedule.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/tsa-workers-paychecks-trump-executive-order.html",
                "i": null
            },
            {
                "h": "After Months of Threats, Trump Softens His Stance on Blocking Oil to Cuba",
                "d": "The White House said the U.S. would evaluate oil shipments to Cuba on a “case-by-case basis,” after a Russian tanker full of crude reached the island.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/trump-threats-oil-cuba-sanctions.html",
                "i": null
            },
            {
                "h": "Florida Governor Signs Bill to Rename an Airport for Trump",
                "d": "The airport near West Palm Beach will be rebranded the President Donald J. Trump International Airport on July 1, if approved by the F.A.A.",
                "l": "https://www.nytimes.com/2026/03/30/us/politics/trump-airport-palm-beach-florida.html",
                "i": null
            },
            {
                "h": "‘I Think That MAGA Is Dying’: Inside the Youth Movement at CPAC",
                "d": "At a sparsely attended Conservative Political Action Conference, young Republicans were eager to start the post-Trump era.",
                "l": "https://www.nytimes.com/2026/03/30/style/cpac-scene-maga.html",
                "i": null
            },
            {
                "h": "Turnout is high for Virginia’s redistricting referendum ›",
                "d": "Early Vote Tracker Turnout is high for Virginia’s redistricting referendum  ›",
                "l": "https://www.nytimes.com/2026/03/27/us/elections/virginia-redistricting-early-vote-tracker.html",
                "i": null
            },
            {
                "h": "How A.I. Is Predicting When Japan’s Cherry Blossoms Bloom",
                "d": "Meteorologists are analyzing photographs and temperature data to forecast the exact date trees flower, information crucial to a multibillion-dollar...",
                "l": "https://www.nytimes.com/2026/03/31/world/asia/japan-cherry-blossoms-ai.html",
                "i": null
            },
            {
                "h": "What to Know About NASA’s Mission Around the Moon and Back",
                "d": "NASA plans to send astronauts on a 10-day trip around the moon in April, the first time anyone would travel that far since the Apollo program ended...",
                "l": "https://www.nytimes.com/interactive/2026/03/30/science/nasa-artemis-ii-moon-mission-what-to-know.html",
                "i": null
            },
            {
                "h": "States Plow Ahead With A.I. Regulation, Defying Trump",
                "d": "States ranging from California to Utah are taking steps to place guardrails on the technology even after the president ordered them to stop.",
                "l": "https://www.nytimes.com/2026/03/30/technology/trump-states-ai-gavin-newsom-california.html",
                "i": null
            },
            {
                "h": "Who Has the Edge in the Women’s Final Four?",
                "d": "South Carolina will meet UConn in a rematch of last year’s championship game, while U.C.L.A. looks to get revenge on Texas.",
                "l": "https://www.nytimes.com/athletic/7160006/2026/03/31/final-four-breakdown-uconn-south-carolina-texas-ucla/",
                "i": null
            },
            {
                "h": "Palm Sunday Attack in Nigeria Leaves at Least 12 Dead",
                "d": "No one has claimed responsibility for the killings in the mostly Christian city of Jos, and the police have yet to arrest the gunmen.",
                "l": "https://www.nytimes.com/2026/03/30/world/africa/palm-sunday-attack-nigeria-dead.html",
                "i": null
            },
            {
                "h": "N.B.A. Approves Portland Trail Blazers’ Sale at $4.25 Billion Valuation",
                "d": "The sale to a group led by a Dallas businessman will mark the first time since 1988 that the Blazers have not been owned by Paul Allen or his siste...",
                "l": "https://www.nytimes.com/athletic/7129015/2026/03/30/trail-blazers-sold-tom-dundon-nba/",
                "i": null
            },
            {
                "h": "Barbie Event in Florida Draws Comparisons to Fyre Festival",
                "d": "Fans had high hopes for a Mattel-sanctioned convention center gathering that was billed as “the ultimate Barbie fan event.” Many were disappointed.",
                "l": "https://www.nytimes.com/2026/03/30/style/barbie-dream-fest-florida.html",
                "i": null
            }
        ],
        "noDesc": [
            {
                "h": "A New U.S. Missile Hit a School and a Sports Hall in Iran. Here’s What We Know.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/us-missile-strike-iran-sports-hall-school.html",
                "i": null
            },
            {
                "h": "Offensive vs. Defensive: On Iran, the Distinction Matters for Britain’s Leader",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/31/world/europe/iran-war-united-states-britain-starmer.html",
                "i": null
            },
            {
                "h": "Senate Convenes, but G.O.P. Makes No Move to Pass House Bill to Reopen D.H.S.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/senate-republicans-dhs-shutdown.html",
                "i": null
            },
            {
                "h": "Senators Seek Answers From Trump Administration About Airport Immigration Arrests",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/senators-trump-airport-immigration-arrests.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30trump-news-tsa-pay1-bcjq/30trump-news-tsa-pay1-bcjq-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Mexico Pressures U.S. Over Deaths of Its Citizens in ICE Custody",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/mexico-ice-detention-deaths.html",
                "i": null
            },
            {
                "h": "Trump Reveals New Look for White House Ballroom After Times Article",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/upshot/trump-white-house-ballroom-plans.html",
                "i": null
            },
            {
                "h": "In Maine, Michigan and Beyond, Primary Season Is Getting Punchy",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/primary-elections-maine-michigan.html",
                "i": null
            },
            {
                "h": "Mark Sanford, Years After Scandal, Aims for a Comeback to Congress",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/politics/mark-sanford-south-carolina-congress.html",
                "i": null
            },
            {
                "h": "Trump approval polls ›",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/donald-trump-approval-rating-polls.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30st-cpac-scene-01-bkhm/30st-cpac-scene-01-bkhm-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Wisconsin Supreme Court › Will a liberal winning streak continue?",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/wisconsin-supreme-court-election-polls-2026.html",
                "i": null
            },
            {
                "h": "Louisiana Senate › A Republican incumbent faces a primary challenge",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/louisiana-us-senate-election-polls-2026.html",
                "i": null
            },
            {
                "h": "California Governor › A crowded race in an open primary",
                "d": null,
                "l": "https://www.nytimes.com/interactive/polls/california-governor-election-polls-2026.html",
                "i": null
            },
            {
                "h": "Got a Tip? The Times offers several ways to send important information confidentially ›",
                "d": null,
                "l": "https://www.nytimes.com/tips",
                "i": null
            },
            {
                "h": "Americans Have Never Been All That Excited About Going to the Moon",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/science/nasa-astronauts-moon-americans-mood.html",
                "i": null
            },
            {
                "h": "What to Know About California’s Executive Order on A.I.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/technology/california-ai-executive-order.html",
                "i": null
            },
            {
                "h": "Woman Spent 5 Months in Jail After A.I. Linked Her to Bank Fraud Case",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/us/north-dakota-facial-recognition-ai-errors-bank-fraud.html",
                "i": null
            },
            {
                "h": "UConn’s Game-Winner Was Unforgettable. So Was the Broadcast Call.",
                "d": null,
                "l": "https://www.nytimes.com/athletic/7157967/2026/03/30/grant-hill-braylon-mullins-uconn-duke-cbs/",
                "i": null
            },
            {
                "h": "Can You Fake Being Rich?A spate of popular social media accounts offer advice on how to achieve an “old-money” look.3 min readGetty Images",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/style/rich-old-money-tiktok.html",
                "i": "https://static01.nyt.com/images/2026/03/30/multimedia/30RICH-TOK-mhcl/30RICH-TOK-mhcl-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Michelle GoldbergShe Was a Famous Millennial Feminist. Her Polyamory Memoir Is Heartbreaking.",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/feminism-polyamory-lindy-west.html",
                "i": "https://static01.nyt.com/images/2018/04/02/opinion/michelle-goldberg/michelle-goldberg-thumbLarge-v2.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Asli AydintasbasTrump, Don’t Make Churchill’s Deadly Mistake",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/31/opinion/trump-hormuz-turkey-dardanelles.html",
                "i": "https://static01.nyt.com/images/2026/03/31/opinion/31aydintasbas/31aydintasbas-threeByTwoMediumAt2X.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "W.J. HenniganAmerica Is Abandoning Morality",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/international-world/is-trump-threatening-to-commit-a-war-crime.html",
                "i": "https://static01.nyt.com/images/2024/03/06/opinion/WJ-Hennigan/WJ-Hennigan-thumbLarge.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Jacob WeisbergThe Epstein Class Had a Signature Weakness9 min read",
                "d": null,
                "l": "https://www.nytimes.com/2026/03/30/opinion/epstein-elite-men.html",
                "i": "https://static01.nyt.com/images/2026/03/30/opinion/30weisberg-image/30weisberg-image-smallSquare252.jpg?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "The AthleticSports coverage",
                "d": null,
                "l": "https://www.nytimes.com/athletic/",
                "i": "https://static01.nyt.com/images/2025/03/25/multimedia/tamc-032525-connections-sports-edition-hp-img/tamc-032525-connections-sports-edition-hp-img-smallSquare252.png?format=pjpg&quality=75&auto=webp&disable=upscale"
            },
            {
                "h": "Play Connections: Sports Edition",
                "d": null,
                "l": "https://www.nytimes.com/athletic/connections-sports-edition",
                "i": null
            },
            {
                "h": "CookingRecipes and guides",
                "d": null,
                "l": "https://cooking.nytimes.com/",
                "i": null
            },
            {
                "h": "WordleGuess the 5-letter word with 6 chances.",
                "d": null,
                "l": "https://www.nytimes.com/games/wordle/index.html",
                "i": null
            },
            {
                "h": "ConnectionsGroup words that share a common thread.",
                "d": null,
                "l": "https://www.nytimes.com/games/connections?GAMES_connectionsRollout_1130=1_ConnectionsV2",
                "i": null
            },
            {
                "h": "Spelling BeeHow many words can you make with 7 letters?",
                "d": null,
                "l": "https://www.nytimes.com/puzzles/spelling-bee",
                "i": null
            }
        ]
    },
    "CNN": {
        "all": [
            {
                "h": "Deadly gang attacks in Haiti",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/americas/haiti-gang-attack-violence-intl-latam",
                "i": null
            },
            {
                "h": "Upcoming moon mission",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/astronaut-space-lingo-artemis-2-launch",
                "i": null
            },
            {
                "h": "‘No Kings’ protests across the US",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/us/no-kings-protests-why-people-joined",
                "i": null
            },
            {
                "h": "India’s new mega airport",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/travel/noida-airport-new-delhi-india-intl-hnk",
                "i": null
            },
            {
                "h": "Celine Dion announces return",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/entertainment/celine-dion-return-stage-paris",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2268081241.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Rare sperm whale birth",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/rare-sperm-whale-birth",
                "i": null
            },
            {
                "h": "Mohammed Huwais/AFP/Getty Images",
                "d": "The Saudis found an escape hatch for some of the world’s oil. The Houthis could slam it shut",
                "l": "https://edition.cnn.com/2026/03/30/business/saudi-oil-war-strait-houthis",
                "i": null
            },
            {
                "h": "• - Analysis - - - - - - - - - Pakistan Ministry of Foreign Affairs/AP",
                "d": "Why the nation trying to broker US-Iran peace talks risks being drawn into the conflict",
                "l": "https://edition.cnn.com/2026/03/31/middleeast/pakistan-analysis-iran-war-talks-intl-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/ap26088404960042.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Fayez Nureldine/AFP/Getty Images/File",
                "d": "Trump helped build the Middle East’s AI ambitions. Could his war break them?",
                "l": "https://edition.cnn.com/2026/03/30/tech/trump-iran-war-middle-east-ai-intl-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2214289106.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Iran strikes Kuwaiti tanker full of oil off Dubai",
                "d": "Live Updatesby multiple CNN reportersa min ago",
                "l": "https://edition.cnn.com/2026/03/31/world/live-news/iran-war-us-trump-oil",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/ap26070516536942.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "Catch up - What we know on Day 32 of the war",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/middleeast/us-israel-iran-middle-east-war-day-32-what-we-know-intl-hnk",
                "i": null
            },
            {
                "h": "Universities become new frontline as the US-Israel war against Iran escalates",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/31/middleeast/iran-university-campus-attacks-intl",
                "i": null
            },
            {
                "h": "Video - Iran threatens to target US and Israeli-affiliated universities - 1:40",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/iran-us-israel-universities-threat-digvid-vrtc",
                "i": null
            },
            {
                "h": "Analysis - Why America’s hard-power military might isn’t ending the Iran war",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/31/politics/trump-iran-israel-war-strait-of-hormuz-analysis",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/cnn-headlines-international-placeholder-generic.png?c=16x9&q=w_1280,c_fill"
            },
            {
                "h": "As Trump touts ‘reasonable’ Iranian negotiators, there’s uncertainty about their decision-making power",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/negotiations-with-iran-trump-us",
                "i": null
            },
            {
                "h": "Videoby CNN Staff - Catch up on today’s global news",
                "d": null,
                "l": "https://edition.cnn.com/videos/fast/cnni-fast",
                "i": null
            },
            {
                "h": "Andrew Caballero-Reynolds/AFP/Getty Images",
                "d": "Scientists have found an alarming environmental impact of vast data centers",
                "l": "https://edition.cnn.com/2026/03/30/climate/data-centers-are-having-an-underrported",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2250204873.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "A brazen heist: Three master paintings stolen in 3 minutes",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/style/magnani-rocca-art-heist-italy-scli-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2pdb37d.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "• - Video - - 1:32 - - - - - - - CNN",
                "d": "The healing power of ultra realistic dolls",
                "l": "https://edition.cnn.com/2026/03/30/entertainment/video/ultra-realistic-dolls-healing-power-mothers-art-reborn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260326-hyperrealdollszoesharon-thumbclean.png?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Christinne Muschi/Bloomberg/Getty Images",
                "d": "Air Canada CEO will retire this year after his English-only crash message was criticized",
                "l": "https://edition.cnn.com/2026/03/30/business/air-canada-ceo-english-french-crash-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-1236323759.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Jeff Kowalsky/AFP/Getty Images",
                "d": "Michigan synagogue attack was Hezbollah-inspired act of terrorism, FBI says",
                "l": "https://edition.cnn.com/2026/03/30/us/michigan-synagogue-attack-west-bloomfield-fbi-update",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2265621229-20260330175017325.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Oren Ben Hakoon/Reuters",
                "d": "Israel’s parliament votes to expand death penalty for Palestinians",
                "l": "https://edition.cnn.com/2026/03/30/middleeast/israel-knesset-vote-death-penalty-palestinians-latam-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-2026-03-30t193727z-1471859981-rc26fkaqam86-rtrmadp-3-israel-palestinians-death-penalty.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "• - Video - - 2:14 - - - - - - - CNN",
                "d": "‘Revenge’: Israeli soldiers echo settler ideology",
                "l": "https://edition.cnn.com/2026/03/30/world/video/israeli-soldiers-echo-settler-ideology-jeremy-diamond-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260330-tayasir-soldiers-clean-thumbnail.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Brent Stirton/Getty Images",
                "d": "January 6 protesters seek millions in court for ‘physical and emotional injuries’",
                "l": "https://edition.cnn.com/2026/03/30/politics/january-6-attack-lawsuit-police",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-1230734250.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "• - CNN Exclusive - - - - - - - CNN Exclusive - Inside the outrageous world of Fidel Castro’s influencer grandson",
                "d": "Sandro Castro, grandson of former Cuban leader Fidel Castro, gives CNN a tour of his apartment, featuring foreign branded appliances and free-flowi...",
                "l": "https://edition.cnn.com/2026/03/30/americas/cuba-sandro-castro-interview-latam-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118401-fidelgrandson-vrtc-thumb-clean.png?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "• - Video - - 0:36 - - - - - - - The Culture and Tourism Development Commission of Wushan County, Chongqing",
                "d": "China unveils world’s longest outdoor escalator",
                "l": "https://edition.cnn.com/2026/03/30/travel/video/china-unveils-worlds-longest-outdoor-escalator-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/v2a-20211007-phase-01-pd-mod-road-fix.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 2:03 - - - - - - - Photo by WILLIAM WEST/AFP via Getty Images)",
                "d": "Why China and the US are racing to grab these ocean ‘lumps’",
                "l": "https://edition.cnn.com/2026/03/30/world/video/deep-sea-mining-china-us-race-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118333-chinadeepseamining-vrtc-thumb.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "• - Video - - 3:04 - - - - - - - CNN",
                "d": "This unlikely material is replacing everyday plastic",
                "l": "https://edition.cnn.com/2026/03/30/business/video/plantsea-seaweed-biodegradable-spc-digivid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/photo-07-cr-brian-j-skerry-national-geographic-1-a.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Roberto Schmidt/Getty Images",
                "d": "DeSantis clears renaming of Florida airport after Trump for takeoff",
                "l": "https://edition.cnn.com/2026/03/30/politics/trump-florida-airport-desantis-renaming",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2267977527.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "@EricTrump/X - - - - - - - - - - - Trump shares renderings of a towering presidential library",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/trump-library-renderings-miami",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-screenshot-2026-03-30-at-7-10-29-pm.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "GOP leaders plan to keep Congress out of session even as pressure to end DHS shutdown grows",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/congress-recess-dhs-shutdown-pressure",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2026-03-26t234046z-108031723-rc2lckaicx1i-rtrmadp-3-usa-congress.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "• - Gallery - - - - - - - - - NASA",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/gallery/historic-moments-in-space-exploration",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/s65-30432-large.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "NASA - - - - - - - - - - - Why haven’t humans been back to the moon in over 50 years?",
                "d": null,
                "l": "https://edition.cnn.com/2026/02/13/science/why-humans-have-not-been-back-to-moon",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/as17-140-21388-crop.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Jennifer Brückner/picture alliance/Getty Images",
                "d": "Millions of preterm births and thousands of infant deaths linked to plastic chemical",
                "l": "https://edition.cnn.com/2026/03/31/health/phthalates-infant-death-prematurity-wellness",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2246098011.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Bald is beautiful. Why finally cutting it all off feels so good",
                "d": "Jennifer Brückner/picture alliance/Getty Images",
                "l": "https://edition.cnn.com/2026/03/30/health/bald-hair-loss-men-confidence-wellness",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260325-ma-wellness-baldconfidence-daniel-3.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Yosigo, Rocafort/Courtesy Kettal 2025/Eames Office, LLC",
                "d": "Want an Eames house? You’ll soon be able to order your own",
                "l": "https://edition.cnn.com/2026/03/30/style/eames-house-prefab-pavilion-system",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/casa-eames-0210-base.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Getty Images - - - - - - - - - - - A blockbuster exhibition explores how surrealist designer Elsa Schiaparelli redefined fashion",
                "d": "Yosigo, Rocafort/Courtesy Kettal 2025/Eames Office, LLC",
                "l": "https://edition.cnn.com/2026/03/28/style/elsa-schiaparelli-exhibition-vamuseum",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/schiaparelli-v-a-dv-thumb-1.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Mark Thompson/Getty Images",
                "d": "Why four-time world champion Max Verstappen is considering walking away from F1",
                "l": "https://edition.cnn.com/2026/03/30/sport/max-verstappen-f1-unhappy-retirement",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2268863751-2.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Analysis - - - - - - - - - Jared C. Tilton/Getty Images",
                "d": "Tiger Woods was ready for another comeback. It ended in another crash",
                "l": "https://edition.cnn.com/2026/03/28/sport/tiger-woods-arrest-analysis",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2250594363.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Thieves steal 12 tons of KitKat bars in Europe chocolate heist",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/europe/kitkat-bars-stolen-europe-intl-scli",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2024-06-18t095057z-1909890701-rc2cs7auswti-rtrmadp-3-totw-cocoa.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "MJ Kim - - - - - - - - - - - At Paul McCartney’s intimate LA show, a lot of healing and one little Trump joke",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/29/entertainment/paul-mccartney-beatles-los-angeles-fonda",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260327-la-fonda-1219rt1a.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Adek Berry/AFP/Getty Images",
                "d": "China is obsessed with OpenCall. It could be a ‘very dangerous’ AI game changer",
                "l": "https://edition.cnn.com/2026/03/29/business/china-openclaw-ai-anxiety-intl-hnk-dst",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2265479253.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 1:56 - - - - - - - WXYZ",
                "d": "FBI: Attack on Michigan Synagogue Hezbollah-inspired act of terrorism",
                "l": "https://edition.cnn.com/2026/03/30/us/video/michigan-synagogue-hezbolla-inspired-fbi-terrorism-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/117970-miller-michigan-ac-3-00-00-47-14-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:43 - - - - - - - X/Kid Rock",
                "d": "US Army investigating Apache helicopter flyover at Kid Rock’s house",
                "l": "https://edition.cnn.com/2026/03/30/politics/video/kid-rock-helicopter-flyover-investigation-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/kid-rock.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:59 - - - - - - - GoFundMe/Michael Nessa",
                "d": "Woman arrested due to AI facial recognition exploring civil rights claims",
                "l": "https://edition.cnn.com/2026/03/30/us/video/ai-facial-recognition-tennessee-woman-arrest-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118384-womanarrestedai-00-01-57-27-still005.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:02 - - - - - - - Instagram/@celinedion",
                "d": "Celine Dion announces her return to the stage",
                "l": "https://edition.cnn.com/2026/03/30/entertainment/video/celine-dion-return-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118402-celine-dion-return-00-00-01-14-still002.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:45 - - - - - - - CNN",
                "d": "EXCLUSIVE: Fidel Castro’s influencer grandson invites CNN into home",
                "l": "https://edition.cnn.com/2026/03/30/world/video/exclusive-fidel-castro-grandson-sandro-home-cuba-oppmann-vrtc-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118401-fidelgrandson-vrtc-thumb-clean.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:23 - - - - - - - Pool",
                "d": "White House: Iran will see ‘grave consequences’ if there’s no deal with the US",
                "l": "https://edition.cnn.com/2026/03/30/world/video/consequences-deal-us-iran-leavitt-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/leavitt-20260330201407406.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:14 - - - - - - - LSEG via Reuters",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/cuba-blockade-russia-oil-tanker-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118390-aidboatapproachingcuba-vrtc-thumb.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:43 - - - - - - - Foundation Magnani-Rocca via Reuters",
                "d": "Renoir, Cezanne and Matisse paintings stolen in 3-minute heist",
                "l": "https://edition.cnn.com/2026/03/30/world/video/renoir-cezanne-and-matisse-paintings-stolen-in-3-minute-heist-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/art-heist-thumb.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:27 - - - - - - - REUTERS",
                "d": "Is Kharg Island the key to getting Iran’s oil?",
                "l": "https://edition.cnn.com/2026/03/30/world/video/is-kharg-island-the-key-to-getting-irans-oil-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118391-khargislandexplainer-vrtc-v015-thumb-cl.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:46 - - - - - - - CNN",
                "d": "TSA agents get first paycheck in more than a month",
                "l": "https://edition.cnn.com/2026/03/30/us/video/tsa-agents-getfirst-paychecks-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118398-tsaagentpaychecks.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:45 - - - - - - - CNN / Telegram",
                "d": "See how Iranians are keeping track of airstrikes online",
                "l": "https://edition.cnn.com/2026/03/30/world/video/iran-telegram-accounts-stay-safe-airstrikes-digivid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118389-irantelegramtracker-thumb-clean.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 2:26 - - - - - - - William Forbes Facebook/Obtained by CNN",
                "d": "Trump-voting pastor runs for Dem Senate seat",
                "l": "https://edition.cnn.com/2026/03/30/politics/video/nebraska-senate-trump-pastor-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118307-kfilenebraskasenaterace-thumbnail-clean.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 2:32 - - - - - - - Instagram/@borderpatrol",
                "d": "Deported by ICE, then sent straight to the Ukrainian military",
                "l": "https://edition.cnn.com/2026/03/30/world/video/ukrainian-ice-deported-military-war-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118270-ukraineicedeportees-vrtc-clean-00-00-26-09-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:38 - - - - - - - CNN",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/gisele-pelicot-message-for-men-ldn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/pelicot-2.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:32 - - - - - - - Getty Images",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/business/video/twelve-tons-kitkats-go-missing-heist-europe-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118387-kitkatheist-vrtc-thumb-cln.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:49 - - - - - - - Victoria Police",
                "d": "Australian manhunt ends in fatal shooting",
                "l": "https://edition.cnn.com/2026/03/30/world/video/australian-man-hunt-ends-in-fatal-shooting-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118385-clean-australiamanhuntshooting-vrtc-00-00-08-29-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:20 - - - - - - - Pool",
                "d": "Trump: Military building complex under new ballroom",
                "l": "https://edition.cnn.com/2026/03/30/us/video/trump-ballroom-military-complex-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118380-trumpaf1gagglesots-vrtc-v2-clean-00-00-05-25-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:17 - - - - - - - Air Force amn/nco/snco via Facebook",
                "d": "Images show vital US radar aircraft damaged after Iranian strike",
                "l": "https://edition.cnn.com/2026/03/30/us/video/us-aircraft-damaged-saudi-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/saudi-plane-crash.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:08 - - - - - - - pool",
                "d": "Trump says Cuba is ‘next’ and he’s ok with oil shipments",
                "l": "https://edition.cnn.com/2026/03/30/world/video/trump-cuba-is-next-ldn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/trump-vert-20260330101650042.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:36 - - - - - - - The Culture and Tourism Development Commission of Wushan County, Chongqing",
                "d": "China unveils world’s longest outdoor escalator",
                "l": "https://edition.cnn.com/2026/03/30/travel/video/china-unveils-worlds-longest-outdoor-escalator-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118379-clean-chinalongestescalator-vrtc-00-00-14-29-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:50 - - - - - - - Pool",
                "d": "Trump shows off plans for new White House ballroom",
                "l": "https://edition.cnn.com/2026/03/30/us/video/trump-ballroom-renders-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118380-trumpaf1gagglesots-vrtc-clean-00-01-39-01-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Gallery - - - - - - - - - Khaled Desouki/AFP/Getty Images",
                "d": "New cities and giant ports: The infrastructure megaprojects taking shape",
                "l": "https://edition.cnn.com/world/gallery/africa-infrastructure-megaprojects-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/240315111434-02-egypt-new-administrative-capital.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Shane Anthony Sinclair/Getty Images",
                "d": "Why Beyoncé and Naomi Campbell are choosing African designers",
                "l": "https://edition.cnn.com/style/african-fashion-global-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1433694310-story-card.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "This drone manufacturer wants to protect Africa’s power, mining and oil assets",
                "d": null,
                "l": "https://edition.cnn.com/world/africa/terra-industries-drones-africa-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/photo-2025-08-21-06-47-11.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Rodica Cojocaru / 500px/Getty Images",
                "d": "Immigration advocates appeal to a higher power to sway the high court on birthright citizenship",
                "l": "https://edition.cnn.com/2026/03/30/politics/religion-birthright-citizenship-conservative-catholic-majority",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1474172863.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "Video - Japan’s F1-style office chair race - 1:17",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/28/world/video/office-chair-race-japan-isu1gp-hnk-vrtc-digvid",
                "i": null
            },
            {
                "h": "Monthslong manhunt for fugitive sovereign citizen ends in police shooting",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/australia/australia-dezi-freeman-shot-intl-hnk",
                "i": null
            },
            {
                "h": "Ube is enjoying a purple reign in the US. That’s causing problems in the Philippines",
                "d": null,
                "l": "https://edition.cnn.com/travel/ube-purple-yam-philippines-trend-spc",
                "i": null
            },
            {
                "h": "More than 50 years after their mother’s murder, perseverance leads family to her killer",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/26/us/barbara-waldman-murder-case-solved",
                "i": null
            },
            {
                "h": "Archaeologist may have uncovered the remains of D’Artagnan, the famed French musketeer",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/26/science/dartagnan-skeleton-maastricht-scli-intl",
                "i": null
            },
            {
                "h": "‘They tricked me’: A father was chained after he went to ICE to reunite with his kids",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/24/health/hhs-office-refugee-resettlement",
                "i": null
            }
        ],
        "img": [
            {
                "h": "Celine Dion announces return",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/entertainment/celine-dion-return-stage-paris",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2268081241.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Analysis - - - - - - - - - Pakistan Ministry of Foreign Affairs/AP",
                "d": "Why the nation trying to broker US-Iran peace talks risks being drawn into the conflict",
                "l": "https://edition.cnn.com/2026/03/31/middleeast/pakistan-analysis-iran-war-talks-intl-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/ap26088404960042.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Fayez Nureldine/AFP/Getty Images/File",
                "d": "Trump helped build the Middle East’s AI ambitions. Could his war break them?",
                "l": "https://edition.cnn.com/2026/03/30/tech/trump-iran-war-middle-east-ai-intl-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2214289106.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Iran strikes Kuwaiti tanker full of oil off Dubai",
                "d": "Live Updatesby multiple CNN reportersa min ago",
                "l": "https://edition.cnn.com/2026/03/31/world/live-news/iran-war-us-trump-oil",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/ap26070516536942.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "Analysis - Why America’s hard-power military might isn’t ending the Iran war",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/31/politics/trump-iran-israel-war-strait-of-hormuz-analysis",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/cnn-headlines-international-placeholder-generic.png?c=16x9&q=w_1280,c_fill"
            },
            {
                "h": "Andrew Caballero-Reynolds/AFP/Getty Images",
                "d": "Scientists have found an alarming environmental impact of vast data centers",
                "l": "https://edition.cnn.com/2026/03/30/climate/data-centers-are-having-an-underrported",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2250204873.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "A brazen heist: Three master paintings stolen in 3 minutes",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/style/magnani-rocca-art-heist-italy-scli-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2pdb37d.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "• - Video - - 1:32 - - - - - - - CNN",
                "d": "The healing power of ultra realistic dolls",
                "l": "https://edition.cnn.com/2026/03/30/entertainment/video/ultra-realistic-dolls-healing-power-mothers-art-reborn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260326-hyperrealdollszoesharon-thumbclean.png?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Christinne Muschi/Bloomberg/Getty Images",
                "d": "Air Canada CEO will retire this year after his English-only crash message was criticized",
                "l": "https://edition.cnn.com/2026/03/30/business/air-canada-ceo-english-french-crash-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-1236323759.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Jeff Kowalsky/AFP/Getty Images",
                "d": "Michigan synagogue attack was Hezbollah-inspired act of terrorism, FBI says",
                "l": "https://edition.cnn.com/2026/03/30/us/michigan-synagogue-attack-west-bloomfield-fbi-update",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2265621229-20260330175017325.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Oren Ben Hakoon/Reuters",
                "d": "Israel’s parliament votes to expand death penalty for Palestinians",
                "l": "https://edition.cnn.com/2026/03/30/middleeast/israel-knesset-vote-death-penalty-palestinians-latam-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-2026-03-30t193727z-1471859981-rc26fkaqam86-rtrmadp-3-israel-palestinians-death-penalty.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "• - Video - - 2:14 - - - - - - - CNN",
                "d": "‘Revenge’: Israeli soldiers echo settler ideology",
                "l": "https://edition.cnn.com/2026/03/30/world/video/israeli-soldiers-echo-settler-ideology-jeremy-diamond-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260330-tayasir-soldiers-clean-thumbnail.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Brent Stirton/Getty Images",
                "d": "January 6 protesters seek millions in court for ‘physical and emotional injuries’",
                "l": "https://edition.cnn.com/2026/03/30/politics/january-6-attack-lawsuit-police",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-1230734250.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "• - CNN Exclusive - - - - - - - CNN Exclusive - Inside the outrageous world of Fidel Castro’s influencer grandson",
                "d": "Sandro Castro, grandson of former Cuban leader Fidel Castro, gives CNN a tour of his apartment, featuring foreign branded appliances and free-flowi...",
                "l": "https://edition.cnn.com/2026/03/30/americas/cuba-sandro-castro-interview-latam-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118401-fidelgrandson-vrtc-thumb-clean.png?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "• - Video - - 0:36 - - - - - - - The Culture and Tourism Development Commission of Wushan County, Chongqing",
                "d": "China unveils world’s longest outdoor escalator",
                "l": "https://edition.cnn.com/2026/03/30/travel/video/china-unveils-worlds-longest-outdoor-escalator-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/v2a-20211007-phase-01-pd-mod-road-fix.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 2:03 - - - - - - - Photo by WILLIAM WEST/AFP via Getty Images)",
                "d": "Why China and the US are racing to grab these ocean ‘lumps’",
                "l": "https://edition.cnn.com/2026/03/30/world/video/deep-sea-mining-china-us-race-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118333-chinadeepseamining-vrtc-thumb.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "• - Video - - 3:04 - - - - - - - CNN",
                "d": "This unlikely material is replacing everyday plastic",
                "l": "https://edition.cnn.com/2026/03/30/business/video/plantsea-seaweed-biodegradable-spc-digivid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/photo-07-cr-brian-j-skerry-national-geographic-1-a.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Roberto Schmidt/Getty Images",
                "d": "DeSantis clears renaming of Florida airport after Trump for takeoff",
                "l": "https://edition.cnn.com/2026/03/30/politics/trump-florida-airport-desantis-renaming",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2267977527.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "@EricTrump/X - - - - - - - - - - - Trump shares renderings of a towering presidential library",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/trump-library-renderings-miami",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-screenshot-2026-03-30-at-7-10-29-pm.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "GOP leaders plan to keep Congress out of session even as pressure to end DHS shutdown grows",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/congress-recess-dhs-shutdown-pressure",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2026-03-26t234046z-108031723-rc2lckaicx1i-rtrmadp-3-usa-congress.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "• - Gallery - - - - - - - - - NASA",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/gallery/historic-moments-in-space-exploration",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/s65-30432-large.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "NASA - - - - - - - - - - - Why haven’t humans been back to the moon in over 50 years?",
                "d": null,
                "l": "https://edition.cnn.com/2026/02/13/science/why-humans-have-not-been-back-to-moon",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/as17-140-21388-crop.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Jennifer Brückner/picture alliance/Getty Images",
                "d": "Millions of preterm births and thousands of infant deaths linked to plastic chemical",
                "l": "https://edition.cnn.com/2026/03/31/health/phthalates-infant-death-prematurity-wellness",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2246098011.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Bald is beautiful. Why finally cutting it all off feels so good",
                "d": "Jennifer Brückner/picture alliance/Getty Images",
                "l": "https://edition.cnn.com/2026/03/30/health/bald-hair-loss-men-confidence-wellness",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260325-ma-wellness-baldconfidence-daniel-3.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Yosigo, Rocafort/Courtesy Kettal 2025/Eames Office, LLC",
                "d": "Want an Eames house? You’ll soon be able to order your own",
                "l": "https://edition.cnn.com/2026/03/30/style/eames-house-prefab-pavilion-system",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/casa-eames-0210-base.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Getty Images - - - - - - - - - - - A blockbuster exhibition explores how surrealist designer Elsa Schiaparelli redefined fashion",
                "d": "Yosigo, Rocafort/Courtesy Kettal 2025/Eames Office, LLC",
                "l": "https://edition.cnn.com/2026/03/28/style/elsa-schiaparelli-exhibition-vamuseum",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/schiaparelli-v-a-dv-thumb-1.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Mark Thompson/Getty Images",
                "d": "Why four-time world champion Max Verstappen is considering walking away from F1",
                "l": "https://edition.cnn.com/2026/03/30/sport/max-verstappen-f1-unhappy-retirement",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2268863751-2.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Analysis - - - - - - - - - Jared C. Tilton/Getty Images",
                "d": "Tiger Woods was ready for another comeback. It ended in another crash",
                "l": "https://edition.cnn.com/2026/03/28/sport/tiger-woods-arrest-analysis",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2250594363.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Thieves steal 12 tons of KitKat bars in Europe chocolate heist",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/europe/kitkat-bars-stolen-europe-intl-scli",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2024-06-18t095057z-1909890701-rc2cs7auswti-rtrmadp-3-totw-cocoa.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "MJ Kim - - - - - - - - - - - At Paul McCartney’s intimate LA show, a lot of healing and one little Trump joke",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/29/entertainment/paul-mccartney-beatles-los-angeles-fonda",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260327-la-fonda-1219rt1a.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Adek Berry/AFP/Getty Images",
                "d": "China is obsessed with OpenCall. It could be a ‘very dangerous’ AI game changer",
                "l": "https://edition.cnn.com/2026/03/29/business/china-openclaw-ai-anxiety-intl-hnk-dst",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2265479253.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 1:56 - - - - - - - WXYZ",
                "d": "FBI: Attack on Michigan Synagogue Hezbollah-inspired act of terrorism",
                "l": "https://edition.cnn.com/2026/03/30/us/video/michigan-synagogue-hezbolla-inspired-fbi-terrorism-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/117970-miller-michigan-ac-3-00-00-47-14-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:43 - - - - - - - X/Kid Rock",
                "d": "US Army investigating Apache helicopter flyover at Kid Rock’s house",
                "l": "https://edition.cnn.com/2026/03/30/politics/video/kid-rock-helicopter-flyover-investigation-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/kid-rock.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:59 - - - - - - - GoFundMe/Michael Nessa",
                "d": "Woman arrested due to AI facial recognition exploring civil rights claims",
                "l": "https://edition.cnn.com/2026/03/30/us/video/ai-facial-recognition-tennessee-woman-arrest-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118384-womanarrestedai-00-01-57-27-still005.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:02 - - - - - - - Instagram/@celinedion",
                "d": "Celine Dion announces her return to the stage",
                "l": "https://edition.cnn.com/2026/03/30/entertainment/video/celine-dion-return-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118402-celine-dion-return-00-00-01-14-still002.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:45 - - - - - - - CNN",
                "d": "EXCLUSIVE: Fidel Castro’s influencer grandson invites CNN into home",
                "l": "https://edition.cnn.com/2026/03/30/world/video/exclusive-fidel-castro-grandson-sandro-home-cuba-oppmann-vrtc-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118401-fidelgrandson-vrtc-thumb-clean.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:23 - - - - - - - Pool",
                "d": "White House: Iran will see ‘grave consequences’ if there’s no deal with the US",
                "l": "https://edition.cnn.com/2026/03/30/world/video/consequences-deal-us-iran-leavitt-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/leavitt-20260330201407406.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:14 - - - - - - - LSEG via Reuters",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/cuba-blockade-russia-oil-tanker-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118390-aidboatapproachingcuba-vrtc-thumb.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:43 - - - - - - - Foundation Magnani-Rocca via Reuters",
                "d": "Renoir, Cezanne and Matisse paintings stolen in 3-minute heist",
                "l": "https://edition.cnn.com/2026/03/30/world/video/renoir-cezanne-and-matisse-paintings-stolen-in-3-minute-heist-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/art-heist-thumb.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:27 - - - - - - - REUTERS",
                "d": "Is Kharg Island the key to getting Iran’s oil?",
                "l": "https://edition.cnn.com/2026/03/30/world/video/is-kharg-island-the-key-to-getting-irans-oil-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118391-khargislandexplainer-vrtc-v015-thumb-cl.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:46 - - - - - - - CNN",
                "d": "TSA agents get first paycheck in more than a month",
                "l": "https://edition.cnn.com/2026/03/30/us/video/tsa-agents-getfirst-paychecks-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118398-tsaagentpaychecks.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:45 - - - - - - - CNN / Telegram",
                "d": "See how Iranians are keeping track of airstrikes online",
                "l": "https://edition.cnn.com/2026/03/30/world/video/iran-telegram-accounts-stay-safe-airstrikes-digivid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118389-irantelegramtracker-thumb-clean.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 2:26 - - - - - - - William Forbes Facebook/Obtained by CNN",
                "d": "Trump-voting pastor runs for Dem Senate seat",
                "l": "https://edition.cnn.com/2026/03/30/politics/video/nebraska-senate-trump-pastor-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118307-kfilenebraskasenaterace-thumbnail-clean.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 2:32 - - - - - - - Instagram/@borderpatrol",
                "d": "Deported by ICE, then sent straight to the Ukrainian military",
                "l": "https://edition.cnn.com/2026/03/30/world/video/ukrainian-ice-deported-military-war-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118270-ukraineicedeportees-vrtc-clean-00-00-26-09-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:38 - - - - - - - CNN",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/gisele-pelicot-message-for-men-ldn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/pelicot-2.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:32 - - - - - - - Getty Images",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/business/video/twelve-tons-kitkats-go-missing-heist-europe-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118387-kitkatheist-vrtc-thumb-cln.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:49 - - - - - - - Victoria Police",
                "d": "Australian manhunt ends in fatal shooting",
                "l": "https://edition.cnn.com/2026/03/30/world/video/australian-man-hunt-ends-in-fatal-shooting-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118385-clean-australiamanhuntshooting-vrtc-00-00-08-29-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:20 - - - - - - - Pool",
                "d": "Trump: Military building complex under new ballroom",
                "l": "https://edition.cnn.com/2026/03/30/us/video/trump-ballroom-military-complex-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118380-trumpaf1gagglesots-vrtc-v2-clean-00-00-05-25-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:17 - - - - - - - Air Force amn/nco/snco via Facebook",
                "d": "Images show vital US radar aircraft damaged after Iranian strike",
                "l": "https://edition.cnn.com/2026/03/30/us/video/us-aircraft-damaged-saudi-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/saudi-plane-crash.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:08 - - - - - - - pool",
                "d": "Trump says Cuba is ‘next’ and he’s ok with oil shipments",
                "l": "https://edition.cnn.com/2026/03/30/world/video/trump-cuba-is-next-ldn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/trump-vert-20260330101650042.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:36 - - - - - - - The Culture and Tourism Development Commission of Wushan County, Chongqing",
                "d": "China unveils world’s longest outdoor escalator",
                "l": "https://edition.cnn.com/2026/03/30/travel/video/china-unveils-worlds-longest-outdoor-escalator-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118379-clean-chinalongestescalator-vrtc-00-00-14-29-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:50 - - - - - - - Pool",
                "d": "Trump shows off plans for new White House ballroom",
                "l": "https://edition.cnn.com/2026/03/30/us/video/trump-ballroom-renders-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118380-trumpaf1gagglesots-vrtc-clean-00-01-39-01-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Gallery - - - - - - - - - Khaled Desouki/AFP/Getty Images",
                "d": "New cities and giant ports: The infrastructure megaprojects taking shape",
                "l": "https://edition.cnn.com/world/gallery/africa-infrastructure-megaprojects-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/240315111434-02-egypt-new-administrative-capital.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Shane Anthony Sinclair/Getty Images",
                "d": "Why Beyoncé and Naomi Campbell are choosing African designers",
                "l": "https://edition.cnn.com/style/african-fashion-global-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1433694310-story-card.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "This drone manufacturer wants to protect Africa’s power, mining and oil assets",
                "d": null,
                "l": "https://edition.cnn.com/world/africa/terra-industries-drones-africa-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/photo-2025-08-21-06-47-11.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Rodica Cojocaru / 500px/Getty Images",
                "d": "Immigration advocates appeal to a higher power to sway the high court on birthright citizenship",
                "l": "https://edition.cnn.com/2026/03/30/politics/religion-birthright-citizenship-conservative-catholic-majority",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1474172863.jpg?c=16x9&q=h_720,w_1280,c_fill"
            }
        ],
        "noImg": [
            {
                "h": "Deadly gang attacks in Haiti",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/americas/haiti-gang-attack-violence-intl-latam",
                "i": null
            },
            {
                "h": "Upcoming moon mission",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/astronaut-space-lingo-artemis-2-launch",
                "i": null
            },
            {
                "h": "‘No Kings’ protests across the US",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/us/no-kings-protests-why-people-joined",
                "i": null
            },
            {
                "h": "India’s new mega airport",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/travel/noida-airport-new-delhi-india-intl-hnk",
                "i": null
            },
            {
                "h": "Rare sperm whale birth",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/rare-sperm-whale-birth",
                "i": null
            },
            {
                "h": "Mohammed Huwais/AFP/Getty Images",
                "d": "The Saudis found an escape hatch for some of the world’s oil. The Houthis could slam it shut",
                "l": "https://edition.cnn.com/2026/03/30/business/saudi-oil-war-strait-houthis",
                "i": null
            },
            {
                "h": "Catch up - What we know on Day 32 of the war",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/middleeast/us-israel-iran-middle-east-war-day-32-what-we-know-intl-hnk",
                "i": null
            },
            {
                "h": "Universities become new frontline as the US-Israel war against Iran escalates",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/31/middleeast/iran-university-campus-attacks-intl",
                "i": null
            },
            {
                "h": "Video - Iran threatens to target US and Israeli-affiliated universities - 1:40",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/iran-us-israel-universities-threat-digvid-vrtc",
                "i": null
            },
            {
                "h": "As Trump touts ‘reasonable’ Iranian negotiators, there’s uncertainty about their decision-making power",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/negotiations-with-iran-trump-us",
                "i": null
            },
            {
                "h": "Videoby CNN Staff - Catch up on today’s global news",
                "d": null,
                "l": "https://edition.cnn.com/videos/fast/cnni-fast",
                "i": null
            },
            {
                "h": "Video - Japan’s F1-style office chair race - 1:17",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/28/world/video/office-chair-race-japan-isu1gp-hnk-vrtc-digvid",
                "i": null
            },
            {
                "h": "Monthslong manhunt for fugitive sovereign citizen ends in police shooting",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/australia/australia-dezi-freeman-shot-intl-hnk",
                "i": null
            },
            {
                "h": "Ube is enjoying a purple reign in the US. That’s causing problems in the Philippines",
                "d": null,
                "l": "https://edition.cnn.com/travel/ube-purple-yam-philippines-trend-spc",
                "i": null
            },
            {
                "h": "More than 50 years after their mother’s murder, perseverance leads family to her killer",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/26/us/barbara-waldman-murder-case-solved",
                "i": null
            },
            {
                "h": "Archaeologist may have uncovered the remains of D’Artagnan, the famed French musketeer",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/26/science/dartagnan-skeleton-maastricht-scli-intl",
                "i": null
            },
            {
                "h": "‘They tricked me’: A father was chained after he went to ICE to reunite with his kids",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/24/health/hhs-office-refugee-resettlement",
                "i": null
            }
        ],
        "descImg": [
            {
                "h": "• - Analysis - - - - - - - - - Pakistan Ministry of Foreign Affairs/AP",
                "d": "Why the nation trying to broker US-Iran peace talks risks being drawn into the conflict",
                "l": "https://edition.cnn.com/2026/03/31/middleeast/pakistan-analysis-iran-war-talks-intl-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/ap26088404960042.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Fayez Nureldine/AFP/Getty Images/File",
                "d": "Trump helped build the Middle East’s AI ambitions. Could his war break them?",
                "l": "https://edition.cnn.com/2026/03/30/tech/trump-iran-war-middle-east-ai-intl-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2214289106.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Iran strikes Kuwaiti tanker full of oil off Dubai",
                "d": "Live Updatesby multiple CNN reportersa min ago",
                "l": "https://edition.cnn.com/2026/03/31/world/live-news/iran-war-us-trump-oil",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/ap26070516536942.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "Andrew Caballero-Reynolds/AFP/Getty Images",
                "d": "Scientists have found an alarming environmental impact of vast data centers",
                "l": "https://edition.cnn.com/2026/03/30/climate/data-centers-are-having-an-underrported",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2250204873.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 1:32 - - - - - - - CNN",
                "d": "The healing power of ultra realistic dolls",
                "l": "https://edition.cnn.com/2026/03/30/entertainment/video/ultra-realistic-dolls-healing-power-mothers-art-reborn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260326-hyperrealdollszoesharon-thumbclean.png?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Christinne Muschi/Bloomberg/Getty Images",
                "d": "Air Canada CEO will retire this year after his English-only crash message was criticized",
                "l": "https://edition.cnn.com/2026/03/30/business/air-canada-ceo-english-french-crash-hnk",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-1236323759.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Jeff Kowalsky/AFP/Getty Images",
                "d": "Michigan synagogue attack was Hezbollah-inspired act of terrorism, FBI says",
                "l": "https://edition.cnn.com/2026/03/30/us/michigan-synagogue-attack-west-bloomfield-fbi-update",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2265621229-20260330175017325.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Oren Ben Hakoon/Reuters",
                "d": "Israel’s parliament votes to expand death penalty for Palestinians",
                "l": "https://edition.cnn.com/2026/03/30/middleeast/israel-knesset-vote-death-penalty-palestinians-latam-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-2026-03-30t193727z-1471859981-rc26fkaqam86-rtrmadp-3-israel-palestinians-death-penalty.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "• - Video - - 2:14 - - - - - - - CNN",
                "d": "‘Revenge’: Israeli soldiers echo settler ideology",
                "l": "https://edition.cnn.com/2026/03/30/world/video/israeli-soldiers-echo-settler-ideology-jeremy-diamond-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260330-tayasir-soldiers-clean-thumbnail.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "Brent Stirton/Getty Images",
                "d": "January 6 protesters seek millions in court for ‘physical and emotional injuries’",
                "l": "https://edition.cnn.com/2026/03/30/politics/january-6-attack-lawsuit-police",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-1230734250.jpg?c=2x3&q=h_384,w_256,c_fill"
            },
            {
                "h": "• - CNN Exclusive - - - - - - - CNN Exclusive - Inside the outrageous world of Fidel Castro’s influencer grandson",
                "d": "Sandro Castro, grandson of former Cuban leader Fidel Castro, gives CNN a tour of his apartment, featuring foreign branded appliances and free-flowi...",
                "l": "https://edition.cnn.com/2026/03/30/americas/cuba-sandro-castro-interview-latam-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118401-fidelgrandson-vrtc-thumb-clean.png?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "• - Video - - 0:36 - - - - - - - The Culture and Tourism Development Commission of Wushan County, Chongqing",
                "d": "China unveils world’s longest outdoor escalator",
                "l": "https://edition.cnn.com/2026/03/30/travel/video/china-unveils-worlds-longest-outdoor-escalator-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/v2a-20211007-phase-01-pd-mod-road-fix.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 2:03 - - - - - - - Photo by WILLIAM WEST/AFP via Getty Images)",
                "d": "Why China and the US are racing to grab these ocean ‘lumps’",
                "l": "https://edition.cnn.com/2026/03/30/world/video/deep-sea-mining-china-us-race-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118333-chinadeepseamining-vrtc-thumb.jpg?c=16x9&q=h_720,w_1280,c_fill"
            },
            {
                "h": "• - Video - - 3:04 - - - - - - - CNN",
                "d": "This unlikely material is replacing everyday plastic",
                "l": "https://edition.cnn.com/2026/03/30/business/video/plantsea-seaweed-biodegradable-spc-digivid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/photo-07-cr-brian-j-skerry-national-geographic-1-a.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Roberto Schmidt/Getty Images",
                "d": "DeSantis clears renaming of Florida airport after Trump for takeoff",
                "l": "https://edition.cnn.com/2026/03/30/politics/trump-florida-airport-desantis-renaming",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2267977527.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Jennifer Brückner/picture alliance/Getty Images",
                "d": "Millions of preterm births and thousands of infant deaths linked to plastic chemical",
                "l": "https://edition.cnn.com/2026/03/31/health/phthalates-infant-death-prematurity-wellness",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-gettyimages-2246098011.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Bald is beautiful. Why finally cutting it all off feels so good",
                "d": "Jennifer Brückner/picture alliance/Getty Images",
                "l": "https://edition.cnn.com/2026/03/30/health/bald-hair-loss-men-confidence-wellness",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260325-ma-wellness-baldconfidence-daniel-3.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Yosigo, Rocafort/Courtesy Kettal 2025/Eames Office, LLC",
                "d": "Want an Eames house? You’ll soon be able to order your own",
                "l": "https://edition.cnn.com/2026/03/30/style/eames-house-prefab-pavilion-system",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/casa-eames-0210-base.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Getty Images - - - - - - - - - - - A blockbuster exhibition explores how surrealist designer Elsa Schiaparelli redefined fashion",
                "d": "Yosigo, Rocafort/Courtesy Kettal 2025/Eames Office, LLC",
                "l": "https://edition.cnn.com/2026/03/28/style/elsa-schiaparelli-exhibition-vamuseum",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/schiaparelli-v-a-dv-thumb-1.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Mark Thompson/Getty Images",
                "d": "Why four-time world champion Max Verstappen is considering walking away from F1",
                "l": "https://edition.cnn.com/2026/03/30/sport/max-verstappen-f1-unhappy-retirement",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2268863751-2.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Analysis - - - - - - - - - Jared C. Tilton/Getty Images",
                "d": "Tiger Woods was ready for another comeback. It ended in another crash",
                "l": "https://edition.cnn.com/2026/03/28/sport/tiger-woods-arrest-analysis",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2250594363.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Adek Berry/AFP/Getty Images",
                "d": "China is obsessed with OpenCall. It could be a ‘very dangerous’ AI game changer",
                "l": "https://edition.cnn.com/2026/03/29/business/china-openclaw-ai-anxiety-intl-hnk-dst",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2265479253.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 1:56 - - - - - - - WXYZ",
                "d": "FBI: Attack on Michigan Synagogue Hezbollah-inspired act of terrorism",
                "l": "https://edition.cnn.com/2026/03/30/us/video/michigan-synagogue-hezbolla-inspired-fbi-terrorism-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/117970-miller-michigan-ac-3-00-00-47-14-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:43 - - - - - - - X/Kid Rock",
                "d": "US Army investigating Apache helicopter flyover at Kid Rock’s house",
                "l": "https://edition.cnn.com/2026/03/30/politics/video/kid-rock-helicopter-flyover-investigation-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/kid-rock.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:59 - - - - - - - GoFundMe/Michael Nessa",
                "d": "Woman arrested due to AI facial recognition exploring civil rights claims",
                "l": "https://edition.cnn.com/2026/03/30/us/video/ai-facial-recognition-tennessee-woman-arrest-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118384-womanarrestedai-00-01-57-27-still005.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:02 - - - - - - - Instagram/@celinedion",
                "d": "Celine Dion announces her return to the stage",
                "l": "https://edition.cnn.com/2026/03/30/entertainment/video/celine-dion-return-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118402-celine-dion-return-00-00-01-14-still002.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:45 - - - - - - - CNN",
                "d": "EXCLUSIVE: Fidel Castro’s influencer grandson invites CNN into home",
                "l": "https://edition.cnn.com/2026/03/30/world/video/exclusive-fidel-castro-grandson-sandro-home-cuba-oppmann-vrtc-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118401-fidelgrandson-vrtc-thumb-clean.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:23 - - - - - - - Pool",
                "d": "White House: Iran will see ‘grave consequences’ if there’s no deal with the US",
                "l": "https://edition.cnn.com/2026/03/30/world/video/consequences-deal-us-iran-leavitt-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/leavitt-20260330201407406.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:43 - - - - - - - Foundation Magnani-Rocca via Reuters",
                "d": "Renoir, Cezanne and Matisse paintings stolen in 3-minute heist",
                "l": "https://edition.cnn.com/2026/03/30/world/video/renoir-cezanne-and-matisse-paintings-stolen-in-3-minute-heist-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/art-heist-thumb.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:27 - - - - - - - REUTERS",
                "d": "Is Kharg Island the key to getting Iran’s oil?",
                "l": "https://edition.cnn.com/2026/03/30/world/video/is-kharg-island-the-key-to-getting-irans-oil-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118391-khargislandexplainer-vrtc-v015-thumb-cl.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:46 - - - - - - - CNN",
                "d": "TSA agents get first paycheck in more than a month",
                "l": "https://edition.cnn.com/2026/03/30/us/video/tsa-agents-getfirst-paychecks-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118398-tsaagentpaychecks.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:45 - - - - - - - CNN / Telegram",
                "d": "See how Iranians are keeping track of airstrikes online",
                "l": "https://edition.cnn.com/2026/03/30/world/video/iran-telegram-accounts-stay-safe-airstrikes-digivid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118389-irantelegramtracker-thumb-clean.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 2:26 - - - - - - - William Forbes Facebook/Obtained by CNN",
                "d": "Trump-voting pastor runs for Dem Senate seat",
                "l": "https://edition.cnn.com/2026/03/30/politics/video/nebraska-senate-trump-pastor-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118307-kfilenebraskasenaterace-thumbnail-clean.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 2:32 - - - - - - - Instagram/@borderpatrol",
                "d": "Deported by ICE, then sent straight to the Ukrainian military",
                "l": "https://edition.cnn.com/2026/03/30/world/video/ukrainian-ice-deported-military-war-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118270-ukraineicedeportees-vrtc-clean-00-00-26-09-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:49 - - - - - - - Victoria Police",
                "d": "Australian manhunt ends in fatal shooting",
                "l": "https://edition.cnn.com/2026/03/30/world/video/australian-man-hunt-ends-in-fatal-shooting-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118385-clean-australiamanhuntshooting-vrtc-00-00-08-29-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:20 - - - - - - - Pool",
                "d": "Trump: Military building complex under new ballroom",
                "l": "https://edition.cnn.com/2026/03/30/us/video/trump-ballroom-military-complex-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118380-trumpaf1gagglesots-vrtc-v2-clean-00-00-05-25-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:17 - - - - - - - Air Force amn/nco/snco via Facebook",
                "d": "Images show vital US radar aircraft damaged after Iranian strike",
                "l": "https://edition.cnn.com/2026/03/30/us/video/us-aircraft-damaged-saudi-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/saudi-plane-crash.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:08 - - - - - - - pool",
                "d": "Trump says Cuba is ‘next’ and he’s ok with oil shipments",
                "l": "https://edition.cnn.com/2026/03/30/world/video/trump-cuba-is-next-ldn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/trump-vert-20260330101650042.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:36 - - - - - - - The Culture and Tourism Development Commission of Wushan County, Chongqing",
                "d": "China unveils world’s longest outdoor escalator",
                "l": "https://edition.cnn.com/2026/03/30/travel/video/china-unveils-worlds-longest-outdoor-escalator-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118379-clean-chinalongestescalator-vrtc-00-00-14-29-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:50 - - - - - - - Pool",
                "d": "Trump shows off plans for new White House ballroom",
                "l": "https://edition.cnn.com/2026/03/30/us/video/trump-ballroom-renders-vrtc-ldn-digvid",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118380-trumpaf1gagglesots-vrtc-clean-00-01-39-01-still001.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Gallery - - - - - - - - - Khaled Desouki/AFP/Getty Images",
                "d": "New cities and giant ports: The infrastructure megaprojects taking shape",
                "l": "https://edition.cnn.com/world/gallery/africa-infrastructure-megaprojects-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/240315111434-02-egypt-new-administrative-capital.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Shane Anthony Sinclair/Getty Images",
                "d": "Why Beyoncé and Naomi Campbell are choosing African designers",
                "l": "https://edition.cnn.com/style/african-fashion-global-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1433694310-story-card.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Rodica Cojocaru / 500px/Getty Images",
                "d": "Immigration advocates appeal to a higher power to sway the high court on birthright citizenship",
                "l": "https://edition.cnn.com/2026/03/30/politics/religion-birthright-citizenship-conservative-catholic-majority",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1474172863.jpg?c=16x9&q=h_720,w_1280,c_fill"
            }
        ],
        "descNoImg": [
            {
                "h": "Mohammed Huwais/AFP/Getty Images",
                "d": "The Saudis found an escape hatch for some of the world’s oil. The Houthis could slam it shut",
                "l": "https://edition.cnn.com/2026/03/30/business/saudi-oil-war-strait-houthis",
                "i": null
            }
        ],
        "noDesc": [
            {
                "h": "Deadly gang attacks in Haiti",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/americas/haiti-gang-attack-violence-intl-latam",
                "i": null
            },
            {
                "h": "Upcoming moon mission",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/astronaut-space-lingo-artemis-2-launch",
                "i": null
            },
            {
                "h": "‘No Kings’ protests across the US",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/us/no-kings-protests-why-people-joined",
                "i": null
            },
            {
                "h": "India’s new mega airport",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/travel/noida-airport-new-delhi-india-intl-hnk",
                "i": null
            },
            {
                "h": "Celine Dion announces return",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/entertainment/celine-dion-return-stage-paris",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-2268081241.jpg?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "Rare sperm whale birth",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/rare-sperm-whale-birth",
                "i": null
            },
            {
                "h": "Catch up - What we know on Day 32 of the war",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/middleeast/us-israel-iran-middle-east-war-day-32-what-we-know-intl-hnk",
                "i": null
            },
            {
                "h": "Universities become new frontline as the US-Israel war against Iran escalates",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/31/middleeast/iran-university-campus-attacks-intl",
                "i": null
            },
            {
                "h": "Video - Iran threatens to target US and Israeli-affiliated universities - 1:40",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/iran-us-israel-universities-threat-digvid-vrtc",
                "i": null
            },
            {
                "h": "Analysis - Why America’s hard-power military might isn’t ending the Iran war",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/31/politics/trump-iran-israel-war-strait-of-hormuz-analysis",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/cnn-headlines-international-placeholder-generic.png?c=16x9&q=w_1280,c_fill"
            },
            {
                "h": "As Trump touts ‘reasonable’ Iranian negotiators, there’s uncertainty about their decision-making power",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/negotiations-with-iran-trump-us",
                "i": null
            },
            {
                "h": "Videoby CNN Staff - Catch up on today’s global news",
                "d": null,
                "l": "https://edition.cnn.com/videos/fast/cnni-fast",
                "i": null
            },
            {
                "h": "A brazen heist: Three master paintings stolen in 3 minutes",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/style/magnani-rocca-art-heist-italy-scli-intl",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2pdb37d.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "@EricTrump/X - - - - - - - - - - - Trump shares renderings of a towering presidential library",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/trump-library-renderings-miami",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/c-screenshot-2026-03-30-at-7-10-29-pm.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "GOP leaders plan to keep Congress out of session even as pressure to end DHS shutdown grows",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/politics/congress-recess-dhs-shutdown-pressure",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2026-03-26t234046z-108031723-rc2lckaicx1i-rtrmadp-3-usa-congress.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "• - Gallery - - - - - - - - - NASA",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/science/gallery/historic-moments-in-space-exploration",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/s65-30432-large.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "NASA - - - - - - - - - - - Why haven’t humans been back to the moon in over 50 years?",
                "d": null,
                "l": "https://edition.cnn.com/2026/02/13/science/why-humans-have-not-been-back-to-moon",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/as17-140-21388-crop.jpg?c=16x9&q=h_144,w_256,c_fill"
            },
            {
                "h": "Thieves steal 12 tons of KitKat bars in Europe chocolate heist",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/europe/kitkat-bars-stolen-europe-intl-scli",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/2024-06-18t095057z-1909890701-rc2cs7auswti-rtrmadp-3-totw-cocoa.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "MJ Kim - - - - - - - - - - - At Paul McCartney’s intimate LA show, a lot of healing and one little Trump joke",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/29/entertainment/paul-mccartney-beatles-los-angeles-fonda",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/260327-la-fonda-1219rt1a.JPG?c=16x9&q=h_438,w_780,c_fill"
            },
            {
                "h": "• - Video - - 1:14 - - - - - - - LSEG via Reuters",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/cuba-blockade-russia-oil-tanker-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118390-aidboatapproachingcuba-vrtc-thumb.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 1:38 - - - - - - - CNN",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/world/video/gisele-pelicot-message-for-men-ldn-digvid-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/pelicot-2.jpg?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "• - Video - - 0:32 - - - - - - - Getty Images",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/business/video/twelve-tons-kitkats-go-missing-heist-europe-vrtc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/118387-kitkatheist-vrtc-thumb-cln.png?c=9x16&q=h_480,w_270,c_fill"
            },
            {
                "h": "This drone manufacturer wants to protect Africa’s power, mining and oil assets",
                "d": null,
                "l": "https://edition.cnn.com/world/africa/terra-industries-drones-africa-spc",
                "i": "https://media.cnn.com/api/v1/images/stellar/prod/photo-2025-08-21-06-47-11.jpg?c=16x9&q=h_270,w_480,c_fill"
            },
            {
                "h": "Video - Japan’s F1-style office chair race - 1:17",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/28/world/video/office-chair-race-japan-isu1gp-hnk-vrtc-digvid",
                "i": null
            },
            {
                "h": "Monthslong manhunt for fugitive sovereign citizen ends in police shooting",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/30/australia/australia-dezi-freeman-shot-intl-hnk",
                "i": null
            },
            {
                "h": "Ube is enjoying a purple reign in the US. That’s causing problems in the Philippines",
                "d": null,
                "l": "https://edition.cnn.com/travel/ube-purple-yam-philippines-trend-spc",
                "i": null
            },
            {
                "h": "More than 50 years after their mother’s murder, perseverance leads family to her killer",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/26/us/barbara-waldman-murder-case-solved",
                "i": null
            },
            {
                "h": "Archaeologist may have uncovered the remains of D’Artagnan, the famed French musketeer",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/26/science/dartagnan-skeleton-maastricht-scli-intl",
                "i": null
            },
            {
                "h": "‘They tricked me’: A father was chained after he went to ICE to reunite with his kids",
                "d": null,
                "l": "https://edition.cnn.com/2026/03/24/health/hhs-office-refugee-resettlement",
                "i": null
            }
        ]
    },
    "TOI": {
        "all": [
            {
                "h": "'Ramayana': Ranbir Kapoor bowls audience over with 'Rama' first glimpse; fans say 'We are proud of you'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/ramayana-ranbir-kapoor-bowls-audience-over-with-rama-first-glimpse-fans-say-we-are-proud-of-you-watch/articleshow/129915525.cms",
                "i": "https://static.toiimg.com/thumb/129915525.jpg?photoid=129915525&imgsize=77798&width=220&resizemode=4"
            },
            {
                "h": "AstrologyNumerology horoscope today, March 31, 2026: What your name's first letter reveals today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/numerology-tarot/numerology-horoscope-today-march-31-2026-what-your-names-first-letter-reveals-today/articleshow/129903286.cms",
                "i": null
            },
            {
                "h": "EducationRBSE Class 12th results released: Direct link to download stream-wise scorecards here",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-results-released-direct-link-to-download-stream-wise-scorecards-here/articleshow/129916285.cms",
                "i": null
            },
            {
                "h": "AstrologyDaily Career Horoscope, March 31, 2026: Success, challenges, and breakthroughs; Know about your Career",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/daily-career-horoscope-march-31-2026-success-challenges-and-breakthroughs-know-about-your-career/articleshow/129902719.cms",
                "i": null
            },
            {
                "h": "CityKerala polls: Star performer vs storm trooper",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/kochi/kerala-polls-star-performer-vs-storm-trooper/articleshow/129915509.cms",
                "i": "https://static.toiimg.com/thumb/imgsize-379730,msid-129913801,width-600,resizemode-4,quality-80/129913801.jpg"
            },
            {
                "h": "IndiaLiveBreaking News Live March 31: Jammu-Srinagar National Highway blocked due to a landslide at Mehar area",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/india-international-breaking-news-march-31/liveblog/129914002.cms",
                "i": null
            },
            {
                "h": "Life StyleDubai Airports Update March 31: IndiGo, Air India continue operations; Qatar Airways, Lufthansa and other airlines also issue advisories",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/travel/news/dubai-airports-update-march-31-indigo-air-india-continue-operations-qatar-airways-lufthansa-and-other-airlines-also-issue-advisories/articleshow/129916267.cms",
                "i": null
            },
            {
                "h": "Life StyleInside Patanjali’s herbal research division: Documenting 50,000 medicinal plants for global Ayurveda",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/health-plus/inside-patanjalis-herbal-research-division-documenting-50000-medicinal-plants-for-global-ayurveda/articleshow/129859672.cms",
                "i": null
            },
            {
                "h": "EntertainmentTaylor Swift slapped with lawsuit over alleged trademark infringement for 'The Life of a Showgirl' album title",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/taylor-swift-slapped-with-lawsuit-over-alleged-trademark-infringement-for-the-life-of-a-showgirl-album-title/articleshow/129914575.cms",
                "i": null
            },
            {
                "h": "Sports'Two-year ban rok di': How Mohsin Naqvi saved Naseem Shah's career in last-minute call",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/two-year-ban-rok-di-how-mohsin-naqvi-saved-naseem-shahs-career-in-last-minute-call/articleshow/129915604.cms",
                "i": null
            },
            {
                "h": "BusinessAsian stocks today: Markets trail as Middle East conflict deepens; Nikkei drops 0.9%, MSCI Asia Pacific slips 0.5%",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/asian-stocks-today-markets-trail-as-middle-east-conflict-deepens-nikkei-drops-0-9-msci-asia-pacific-slips-0-5/articleshow/129914739.cms",
                "i": null
            },
            {
                "h": "SportsIPL Preview: India’s overlooked stars Gill, Iyer in focus as PBKS host GT",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/ipl-preview-indias-overlooked-stars-gill-iyer-in-focus-as-pbks-host-gt/articleshow/129915564.cms",
                "i": "https://static.toiimg.com/thumb/129896519.jpg?photoid=129896519&imgsize=22814&width=600&resizemode=4"
            },
            {
                "h": "SportsDisney reportedly interested in buying Fortnite creator Epic Games",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/esports/fortnite/disney-reportedly-interested-in-buying-fortnite-creator-epic-games/articleshow/129915799.cms",
                "i": null
            },
            {
                "h": "SportsSKY as impact sub just precautionary: MI coach Jayawardene",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/sky-as-impact-sub-just-precautionary-mi-coach-jayawardene/articleshow/129916521.cms",
                "i": null
            },
            {
                "h": "Videos 08:08 Iran War 'Nears' End? Trump Signals US May 'End Operation' Despite Hormuz Closure | Report",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/iran-war-nears-end-trump-signals-us-may-end-operation-despite-hormuz-closure-report/videoshow/129916585.cms",
                "i": null
            },
            {
                "h": "LiveTehran sees power outages after Israel missile attack; 3 Indonesian peacekeepers killed in Lebanon",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/middle-east/us-israel-iran-war-news-live-udates-middle-east-crisis-iran-drone-missile-attack-gulf-dubai-qatar-news-strait-of-hormuz-crude-oil-latest-news/liveblog/129896519.cms",
                "i": null
            },
            {
                "h": "Humans will land on the Moon after 50 years. How India made it happenHow Chandrayaan-1, fitted with a key Nasa instrument, helped revive crewed lunar programme",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/toi-plus/science/why-astronauts-are-heading-to-the-moon-after-50-yearsand-how-india-made-it-happen/articleshow/129894928.cms",
                "i": "https://static.toiimg.com/thumb/129894928.jpg?photoid=129894928&imgsize=135854&width=220&resizemode=4"
            },
            {
                "h": "Spine surgery to knee replacement: 90s are the new 70s in modern medicinePatients in their late 80s and 90s are increasingly undergoing complex surgeries once considered too risky for their age",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/toi-plus/health/why-more-indians-in-their-90s-are-opting-for-major-surgeries/articleshow/129898242.cms",
                "i": "https://static.toiimg.com/thumb/129898242.jpg?photoid=129898242&imgsize=2980904&width=220&resizemode=4"
            },
            {
                "h": "Burqa-clad Hindu woman stopped at Varanasi airport on way to marry Muslim man, court lets her go",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/varanasi/burqa-clad-hindu-woman-muslim-youth-held-at-airport/articleshow/129910153.cms",
                "i": "https://static.toiimg.com/thumb/129910153.jpg?photoid=129910153&imgsize=91238&width=220&resizemode=4"
            },
            {
                "h": "'PROOF OUT': Iran’s Relentless Strikes Wreck US Camp Buehring; Troop Hubs, Hangars Left In Ruins",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/proof-out-irans-relentless-strikes-wreck-us-camp-buehring-troop-hubs-hangars-left-in-ruins/videoshow/129915465.cms",
                "i": "https://static.toiimg.com/thumb/129915465.jpg?photoid=129915465&imgsize=641448&width=360&resizemode=4"
            },
            {
                "h": "11:43 Iran Strikes US-Linked Sites In Gulf; Claims 200+ Officers Were Inside Bahrain Meeting | Details",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/iran-strikes-us-linked-sites-in-gulf-claims-200-officers-were-inside-bahrain-meeting-details/videoshow/129914877.cms",
                "i": "https://static.toiimg.com/thumb/129914877.jpg?photoid=129914877&imgsize=485861&width=360&resizemode=4"
            },
            {
                "h": "08:19 ‘EXECUTION NEXT…’: Iran BUSTS US-Israeli Spy Network, Over 130 Nabbed In Sweeping Raid | Watch",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/execution-next-iran-busts-us-israeli-spy-network-over-130-nabbed-in-sweeping-raid-watch/videoshow/129913747.cms",
                "i": "https://static.toiimg.com/thumb/129913747.jpg?photoid=129913747&imgsize=97040&width=360&resizemode=4"
            },
            {
                "h": "08:00 Defiant Iran Snubs 'Talks' As Trump Vows To 'Blow Up' Power, Oil, Kharg If…",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/defiant-iran-snubs-talks-as-trump-vows-to-blow-up-power-oil-kharg-if/videoshow/129911069.cms",
                "i": "https://static.toiimg.com/thumb/129911069.jpg?photoid=129911069&imgsize=481969&width=360&resizemode=4"
            },
            {
                "h": "10:03 Nuclear Strike On Iran Loading? UN Insider Drops Bombshell War Plan, Quits",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/nuclear-strike-on-iran-loading-un-insider-drops-bombshell-war-plan-quits/videoshow/129911065.cms",
                "i": "https://static.toiimg.com/thumb/129911065.jpg?photoid=129911065&imgsize=583377&width=360&resizemode=4"
            },
            {
                "h": "14:31 Karoline Leavitt REVEALS Trump’s Huge War Plan For Iran ‘Invasion’ | ‘BOOTS ON THE GROUND…’",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/karoline-leavitt-reveals-trumps-huge-war-plan-for-iran-invasion-boots-on-the-ground/videoshow/129910807.cms",
                "i": "https://static.toiimg.com/thumb/129910807.jpg?photoid=129910807&imgsize=556647&width=360&resizemode=4"
            },
            {
                "h": "12th RBSE Result Time",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12-result-2026-date-and-time-confirmed-students-can-view-science-commerce-humanities-results-online/articleshow/129903977.cms",
                "i": null
            },
            {
                "h": "RBSE Result official Site",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-result-2026-official-and-unofficial-websites-to-check-rajasthan-board-class-12-scores-online/articleshow/129904478.cms",
                "i": "https://static.toiimg.com/photo/83033472.cms"
            },
            {
                "h": "A US warship heads toward the Middle East from Singapore with Marines",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/a-us-warship-heads-toward-the-middle-east-from-singapore-with-marines/articleshow/129636531.html",
                "i": null
            },
            {
                "h": "The Oscars after-party showcases bold, daring fashion statements by stars",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/the-oscars-after-party-showcases-bold-daring-fashion-statements-by-stars/articleshow/129636079.html",
                "i": null
            },
            {
                "h": "The US considers Iran troop deployment amid growing public resistance",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/the-us-considers-iran-troop-deployment-amid-growing-public-resistance/articleshow/129635906.html",
                "i": null
            },
            {
                "h": "Javier Bardem Oscars speech: Palestine freedom call sparks debate, best picture winner \"One Battle After Another\" criticized",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/javier-bardems-oscars-speech-on-palestine-ignites-controversy-over-best-picture-winner-one-battle-after-another/articleshow/129615477.html",
                "i": null
            },
            {
                "h": "97th Academy Awards: One Battle After Another wins best picture as full Oscar winners list highlights major triumphs across categories",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/97th-academy-awards-highlights-one-battle-after-another-takes-best-picture-emotional-tributes-and-historic-wins/articleshow/129615457.html",
                "i": null
            },
            {
                "h": "BBC seeks dismissal of $10 billion lawsuit filed by Donald Trump over edited documentary dispute",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/bbc-moves-to-dismiss-trumps-10-billion-lawsuit-over-controversial-documentary-editing/articleshow/129614799.html",
                "i": null
            },
            {
                "h": "‘Dhurandhar: The Revenge’ inches close to Rs 1,400 cr in 12 days",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/box-office/dhurandhar-the-revenge-box-office-collection-day-12-ranveer-singh-rakesh-bedi-sanjay-dutt-arjun-rampals-film-inches-close-to-rs-1400-crore-globally/articleshow/129913797.cms",
                "i": null
            },
            {
                "h": "‘Something Very Bad Is Going To Happen’ ending explained by creator",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/news/english/something-very-bad-is-going-to-happen-ending-explained-creator-haley-z-boston-reveals-the-greatest-sin/articleshow/129915705.cms",
                "i": null
            },
            {
                "h": "Danish reacts to CBFC trimming football scene in 'Dhurandhar'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/danish-pandor-aka-uzair-of-dhurandhar-the-revenge-reacts-to-cbfc-trimming-down-25-seconds-of-crucial-football-scene/articleshow/129915542.cms",
                "i": null
            },
            {
                "h": "Divya Hits Back At Prince: Reality star slams ‘2 peg’ jibe",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/divya-agarwal-hits-back-at-prince-narulas-2-peg-kum-lagao-remark-says-kisi-ke-baap-se-nahi-darti/articleshow/129913890.cms",
                "i": null
            },
            {
                "h": "Internet REACTS to Soundarya's dance at Honey Singh concert",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/netizens-slam-soundarya-sharmas-dance-moves-at-honey-singh-concert-in-mumbai-call-it-cringe-and-vulgar/articleshow/129915204.cms",
                "i": null
            },
            {
                "h": "Backstreet Boys release new song for 'Paw Patrol: The Dino Movie'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/music/news/paw-patrol-the-dino-movie-trailer-backstreet-boys-return-with-new-song-for-childrens-film/articleshow/129915217.cms",
                "i": null
            },
            {
                "h": "Russel Brand’s rape trial postponed to October",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/russell-brands-trial-postponed-new-date-set-for-october-this-year/articleshow/129914863.cms",
                "i": null
            },
            {
                "h": "Dakota Johnson on how she lost a role because of politeness",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/dakota-johnson-admits-shaking-everyones-hand-cost-her-a-role-they-said-that-i-was-being-cocky/articleshow/129914498.cms",
                "i": null
            },
            {
                "h": "'Dhurandhar 2' actor Vivek Sinha DEFENDS playing hijacker",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/dhurandhar-the-revenge-actor-vivek-sinha-defends-playing-hijacker-and-his-dialogue-says-should-we-hire-a-real-terrorist/articleshow/129914209.cms",
                "i": null
            },
            {
                "h": "Gold prices dip: 5 must-buy gold jewellery items for brides of 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/jewellery/gold-prices-dip-5-must-buy-gold-jewellery-items-for-brides-of-2026/photostory/129896751.cms",
                "i": null
            },
            {
                "h": "Happy Mahavir Jayanti 2026: Best wishes, messages, quotes and images to share with your family and friends",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/happy-mahavir-jayanti-2026-best-wishes-messages-quotes-and-images-to-share-with-your-family-and-friends/articleshow/129904942.cms",
                "i": null
            },
            {
                "h": "Meet Palmer Luckey: He built a $2 billion company at 19, got ousted from Facebook, and returned with a defence empire that powers Pentagon",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/meet-palmer-luckey-he-built-a-2-billion-company-at-19-got-ousted-from-facebook-and-returned-with-a-defence-empire-that-powers-pentagon/articleshow/129907090.cms",
                "i": null
            },
            {
                "h": "Sunil recalls fan posing as brother to trespass his home during Ramayan",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/sunil-lahiri-recalls-fan-posing-as-brother-to-trespass-his-home-during-ramayan-days/articleshow/129907728.cms",
                "i": null
            },
            {
                "h": "Rajat Dalal’s Surprise Wedding: Chahat Pandey calls him Bhaiya",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/chahat-pandey-congratulates-bigg-boss-18-co-contestant-rajat-dalal-on-his-wedding-says-big-congratulations-to-you-and-bhabhi/articleshow/129906074.cms",
                "i": "https://static.toiimg.com/thumb/114243360.jpg?photoid=114243360&imgsize=31480&width=600&resizemode=4"
            },
            {
                "h": "Dipika, Shoaib host Dhurandhar singer Shahzad Ali",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/dipika-kakar-and-shoaib-ibrahim-host-dhurandhar-singer-shahzad-ali-he-performs-karvaan-for-them/articleshow/129903351.cms",
                "i": null
            },
            {
                "h": "AR Murugadoss faces allegations over Sivakarthikeyan's 'Madharaasi' budget",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/ar-murugadoss-faces-allegations-over-sivakarthikeyans-madharaasi-budget-producer-demands-rs-10-crore-compensation-from-the-director/articleshow/129898950.cms",
                "i": null
            },
            {
                "h": "Vijay Election Affidavit: 'Jana Nayagan' star declares Rs 404cr movable assets; wife’s gold",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/thalapathy-vijays-net-worth-revealed-jana-nayagan-actor-declares-assets-of-rs-404-crore-a-bank-balance-of-rs-213-crore-and-luxury-cars/articleshow/129904210.cms",
                "i": null
            },
            {
                "h": "Dia Mirza's ethnic wear",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/dia-mirzas-ethnic-wear-is-a-captivating-display-of-timeless-elegance-and-grace/articleshow/114243360.cms",
                "i": null
            },
            {
                "h": "Sonakshi-Zaheer's adorable pics",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/sonakshi-and-zaheer-dazzle-in-matching-red-outfits-perfectly-coordinating-their-festive-look/articleshow/113655480.cms",
                "i": "https://static.toiimg.com/thumb/113655480.jpg?photoid=113655480&imgsize=33114&width=600&resizemode=4"
            },
            {
                "h": "Amyra Dastur's golden glamour",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/amyra-dasturs-golden-off-shoulder-dress-is-a-fashion-polices-delight-see-pics/articleshow/113627162.cms",
                "i": "https://static.toiimg.com/thumb/113627162.jpg?photoid=113627162&imgsize=20568&width=600&resizemode=4"
            },
            {
                "h": "Tamannaah's animal print outfit",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/tamannaah-bhatia-turns-heads-in-bold-animal-print-and-furry-ensemble-see-pics/articleshow/113484820.cms",
                "i": "https://static.toiimg.com/thumb/113484820.jpg?photoid=113484820&imgsize=51992&width=600&resizemode=4"
            },
            {
                "h": "Madhuri's white Patola saree",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/in-pics-madhuri-dixits-unmissable-elegance-shines-in-a-white-patola-saree/articleshow/113385665.cms",
                "i": "https://static.toiimg.com/thumb/113385665.jpg?photoid=113385665&imgsize=25122&width=600&resizemode=4"
            },
            {
                "h": "Sanya redefines power dressing",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/sanya-malhotra-redefines-power-dressing-with-her-bold-and-chic-style/articleshow/113286980.cms",
                "i": "https://static.toiimg.com/thumb/113286980.jpg?photoid=113286980&imgsize=10796&width=600&resizemode=4"
            },
            {
                "h": "B-Town divas welcome Bappa in style",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/from-kareena-kapoor-to-ananya-panday-bollywood-divas-welcome-bappa-in-style/articleshow/113189471.cms",
                "i": "https://static.toiimg.com/thumb/113189471.jpg?photoid=113189471&imgsize=40996&width=600&resizemode=4"
            },
            {
                "h": "Urmila Matondkar the timeless beauty",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/in-pics-urmila-matondkar-is-the-ultimate-fashion-diva-with-timeless-beauty/articleshow/113020243.cms",
                "i": "https://static.toiimg.com/thumb/113020243.jpg?photoid=113020243&imgsize=24916&width=600&resizemode=4"
            },
            {
                "h": "Ananya Panday's style file",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/ananya-pandays-style-the-versatile-journey-down-fashions-many-roads/articleshow/112898574.cms",
                "i": "https://static.toiimg.com/thumb/112898574.jpg?photoid=112898574&imgsize=16574&width=600&resizemode=4"
            },
            {
                "h": "Sunny Sanskari Ki Tulsi Kumari",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/sunny-sanskari-ki-tulsi-kumari/movie-review/124270424.cms",
                "i": "https://static.toiimg.com/thumb/47529300.jpg?photoid=47529300&imgsize=11111111&resizemode=4"
            },
            {
                "h": "The Lost Bus‘The Lost Bus’ leaves you shaken not by special effects but by the thought of what people endured.Critic Rating4.0",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/movie-reviews/the-lost-bus/ottmoviereview/124273759.cms",
                "i": null
            },
            {
                "h": "Play DirtyA brutal, funny, and fitfully entertaining romp that never quite lives up to its promise—just about qualifying as an average, one-time watch.Critic Rating3.0",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/movie-reviews/play-dirty/ottmoviereview/124257535.cms",
                "i": null
            },
            {
                "h": "Best Bollywood Movies 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/top-rated-movies/hindi/best-movies/2026/2742919",
                "i": null
            },
            {
                "h": "Malayalam Movies 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/top-rated-movies/malayalam/best-movies/2026/12198692",
                "i": "https://static.toiimg.com/thumb/129916585.jpg?photoid=129916585&imgsize=129916585&width=600&resizemode=4"
            },
            {
                "h": "Latest Kannada Movies",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/latest-new-movies/kannada-movies",
                "i": null
            },
            {
                "h": "Tamil Nadu: TVK chief Vijay booked for violating election rules day after entering polls",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/tamil-nadu-tvk-chief-vijay-booked-for-violating-election-rules-day-after-entering-polls/articleshow/129915104.cms",
                "i": null
            },
            {
                "h": "10 India-bound ships carrying energy cargo stuck in Persian Gulf",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/10-india-bound-ships-carrying-energy-cargo-stuck-in-persian-gulf/articleshow/129913720.cms",
                "i": null
            },
            {
                "h": "India sends 7,000 tonnes diesel to Bangladesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/india-sends-7000-tonnes-diesel-to-bangladesh/articleshow/129913706.cms",
                "i": null
            },
            {
                "h": "Energy imports from Africa are steadily on the rise as India diversifies to plug Hormuz gap",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/energy-imports-from-africa-are-steadily-on-the-rise-as-india-diversifies-to-plug-hormuz-gap/articleshow/129913689.cms",
                "i": null
            },
            {
                "h": "Big boost for maritime strength: Navy gets delivery of 2 warships, 1 survey vessel in one day",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/big-boost-for-maritime-strength-navy-gets-delivery-of-2-warships-1-survey-vessel-in-one-day/articleshow/129913631.cms",
                "i": null
            },
            {
                "h": "Chennai’s crucial constituencies: Will DMK’s governance translate to votes in the Tamil Nadu 2026 Assembly elections?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/chennais-crucial-constituencies-will-dmks-governance-translate-to-votes-in-the-tamil-nadu-2026-assembly-elections/photostory/129914364.cms",
                "i": null
            },
            {
                "h": "‘Dweep Shakti': Three services conduct amphibious assaults, maritime dominance ops",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/dweep-shakti-three-services-conduct-amphibious-assaults-maritime-dominance-ops/articleshow/129914097.cms",
                "i": null
            },
            {
                "h": "Indian killed in Kuwait desalination plant attack",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/indian-killed-in-kuwait-desalination-plant-attack/articleshow/129913740.cms",
                "i": null
            },
            {
                "h": "Supreme Court junks retrial order in 2007 murder case, says procedural lapse can’t nullify 17-year trial",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/supreme-court-junks-retrial-order-in-2007-murder-case-says-procedural-lapse-cant-nullify-17-year-trial/articleshow/129913582.cms",
                "i": null
            },
            {
                "h": "Urea output drops to 18L tonnes from 24L due to West Asia conflict",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/urea-output-drops-to-18l-tonnes-from-24l-due-to-west-asia-conflict/articleshow/129913561.cms",
                "i": null
            },
            {
                "h": "Former PM Indira Gandhi's killer’s kin ran global drug cartel to fund Khalistan terror",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/former-pm-indira-gandhis-killers-kin-ran-global-drug-cartel-to-fund-khalistan-terror/articleshow/129913517.cms",
                "i": null
            },
            {
                "h": "AIIMS Delhi trained nurse Nisha Mehta appointed as Nepal health minister",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/aiims-delhi-trained-nurse-nisha-mehta-appointed-as-nepal-health-minister/articleshow/129913372.cms",
                "i": null
            },
            {
                "h": "LiveRajasthan class 12 board result out; check details",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-result-2026-live-updates-official-website-link-bser-rajeduboard-rajasthan-gov-steps-to-check-marksheet-arts-science-commerce-stream/liveblog/129894300.cms",
                "i": null
            },
            {
                "h": "Russian photographer’s ‘pink elephant’ shoot in Jaipur sparks animal safety concern",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/jaipur/viral-photo-shoot-of-pink-jumbo-in-jaipur-sparks-animal-safety-concern/articleshow/129910754.cms",
                "i": null
            },
            {
                "h": "Radio-collared tiger killed as it brought its trackers close to illegal opium field in Madhya Pradesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bhopal/tiger-killed-by-opium-cultivators-to-keep-forest-patrol-teams-away-finds-probe/articleshow/129907588.cms",
                "i": null
            },
            {
                "h": "Tenant and landlord’s clash over rent turns violent in Bengaluru",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/tenant-and-landlords-clash-over-rent-turns-violent-in-bengaluru/articleshow/129907590.cms",
                "i": null
            },
            {
                "h": "LPG crisis: Just bread & fruits at old age home in Delhi, but whose fault is it?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/inmates-get-only-bread-fruits-as-old-age-home-runs-out-of-gas-but-whose-fault-is-it/articleshow/129908925.cms",
                "i": null
            },
            {
                "h": "Visakhapatnam house horror: Affair disclosure threat behind murder, say police",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/visakhapatnam/visakhapatnam-house-horror-affair-disclosure-threatbehind-murder-say-police/articleshow/129913813.cms",
                "i": null
            },
            {
                "h": "2 women, 2 kids go missing on Bengaluru-Delhi train; husband seeks help",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/family-travelling-to-delhi-from-bengaluru-on-train-goes-missing/articleshow/129885030.cms",
                "i": null
            },
            {
                "h": "‘Kalkaji temple among targets’: LeT man Shabbir Ahmed Lone’s arrest exposes Kolkata base set up for Delhi attacks",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/let-commander-shabbir-ahmed-lone-arrested/articleshow/129909943.cms",
                "i": null
            },
            {
                "h": "3 Bengaluru cops suspended for switching off body cams, collecting money from motorists",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/three-bengaluru-cops-suspended-for-switching-off-cams-collecting-money-from-motorists/articleshow/129910468.cms",
                "i": null
            },
            {
                "h": "05:57Stunning prediction! 'Shreyas Iyer can captain India to a World Cup win'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/shreyas-iyer-can-captain-india-to-a-world-cup-win-stunning-prediction-on-iyer-after-asia-cup-snub/articleshow/123525465.cms",
                "i": null
            },
            {
                "h": "From Clarke to Yuvraj: Cricketers who battled cancer with courage",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/from-michael-clarke-to-yuvraj-singh-cricketers-who-battled-cancer-with-courage/articleshow/123544122.cms",
                "i": null
            },
            {
                "h": "201 wickets, one favourite: Tendulkar's pick will surprise you",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sachin-tendulkars-pick-will-surprise-you-201-international-wickets-one-favourite/articleshow/123530492.cms",
                "i": null
            },
            {
                "h": "Asia Cup 2025: Indian-origin Jatinder Singh to led Oman",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/asia-cup/asia-cup-2025-indian-origin-jatinder-singh-to-led-oman/articleshow/123519899.cms",
                "i": null
            },
            {
                "h": "Diamond League Final: Neeraj Chopra's event preview, time and live telecast in India",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/more-sports/athletics/diamond-league-final-neeraj-chopras-event-preview-time-and-live-telecast-in-india/articleshow/123543024.cms",
                "i": null
            },
            {
                "h": "FIDE WC in India: PM Modi says 'Chess is gaining popularity among our youth'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/chess/fide-world-cup-2025-in-india-pm-narendra-modi-says-chess-is-gaining-popularity-among-our-youth/articleshow/123532712.cms",
                "i": null
            },
            {
                "h": "16:15Gully To Glory: Ramandeep Singh's journey from Chandigarh to Team India via KKR",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/sports/cricket/gully-to-glory-ep-1-ramandeep-singhs-journey-from-chandigarh-to-team-india-via-kkr/videoshow/119947551.cms",
                "i": null
            },
            {
                "h": "10:19Jos Buttler Exclusive Interview: I owe Jayawardene for letting me open in T20",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/sports/cricket/jos-buttler-exclusive-interview-i-owe-jayawardene-for-letting-me-open-in-t20/videoshow/119984908.cms",
                "i": null
            },
            {
                "h": "'We can't forget Pahalgam': Sehwag under fire for promoting IND vs PAK",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/asia-cup/we-cant-forget-pahalgam-virender-sehwag-under-fire-for-promoting-india-vs-pakistan-asia-cup-clash/articleshow/123545990.cms",
                "i": null
            },
            {
                "h": "Sehwag junior arrives! Aaryavir Sehwag smashes boundaries for fun",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sehwag-junior-arrives-aaryavir-sehwag-smashes-boundaries-for-fun/articleshow/123547571.cms",
                "i": null
            },
            {
                "h": "'Two reasons': Why was Dhoni promoted over Yuvraj? Sachin breaks silence",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sachin-tendulkar-breaks-silence-on-promoting-ms-dhoni-over-yuvraj-singh/articleshow/123503518.cms",
                "i": null
            },
            {
                "h": "Hanuma Vihari joins Tripura after leaving Andhra Pradesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/fresh-challenge-hanuma-vihari-joins-tripura-after-leaving-andhra-pradesh/articleshow/123529151.cms",
                "i": null
            },
            {
                "h": "'I have to go back again ... ': Rohit Sharma opens up",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/i-have-to-go-back-again-rohit-sharma-opens-up-leaves-fans-emotional/articleshow/123507252.cms",
                "i": null
            },
            {
                "h": "'GSL not in competition with other T20 leagues but a partnership': Guyana President",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/gsl-not-in-competition-with-other-t20-leagues-but-a-partnership-guyana-president/articleshow/123525632.cms",
                "i": null
            },
            {
                "h": "Sarfaraz on fire! Back-to-back tons send strong message to selectors",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sarfaraz-khan-on-fire-back-to-back-tons-send-strong-message-to-selectors-ahead-of-windies-tests/articleshow/123523814.cms",
                "i": null
            },
            {
                "h": "KCL thriller: Samson smashes century, but Muhammad steals show – Watch",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/kcl-thriller-sanju-samson-smashes-century-but-muhammad-ashik-steals-the-show-with-last-ball-six-watch/articleshow/123492813.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/travis-kelce-makes-bold-money-move-to-close-the-gap-with-taylor-swifts-massive-net-worth/articleshow/129910948.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/shirtless-joe-burrow-spotted-with-girlfriend-olivia-ponton-in-bikini-at-la-pool-party-shutting-down-breakup-rumors/articleshow/129911041.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/travis-kelce-reportedly-had-a-reason-for-ditching-taylor-swift-as-she-stepped-out-alone-before-their-big-day/articleshow/129911050.cms",
                "i": null
            },
            {
                "h": "Astronaut Shubhanshu Shukla revisits NDA, surprises Hunter Squadron Cadets with push-ups",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/astronaut-shubhanshu-shukla-revisits-nda-surprises-hunter-squadron-cadets-with-push-ups/articleshow/129916261.cms",
                "i": null
            },
            {
                "h": "Not Kashmir! Pune wakes up to ‘snowfall’ scenes as hailstorm blankets Hinjewadi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/not-kashmir-pune-wakes-up-to-snowfall-scenes-as-hailstorm-blankets-hinjewadi/articleshow/129914943.cms",
                "i": null
            },
            {
                "h": "Happy Mahavir Jayanti 2026: 30+ Messages, Images, WhatsApp Messages, Wishes, Status, Quotes, GIF Pics, Photos, Greetings, Wallpapers",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/happy-mahavir-jayanti-2026-30-messages-images-whatsapp-messages-wishes-status-quotes-gif-pics-photos-greetings-wallpapers/articleshow/129906603.cms",
                "i": null
            },
            {
                "h": "Meet the mango master Shri Kishan Suman: The genius farmer behind the unusual ‘Sadabahar’ mango that blooms 3 times a year",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/meet-the-mango-master-shri-kishan-suman-the-genius-farmer-behind-the-unusual-sadabahar-mango-that-blooms-3-times-a-year/articleshow/129899583.cms",
                "i": null
            },
            {
                "h": "‘He ate’, ‘he’s cooked’, ‘NPC behaviour’: The new language taking over your feed in 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/he-ate-hes-cooked-npc-behaviour-the-new-language-taking-over-your-feed-in-2026/articleshow/129901978.cms",
                "i": null
            },
            {
                "h": "5 Indian airports so stunning they feel like destinations themselves",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/5-indian-airports-so-stunning-they-feel-like-destinations-themselves/articleshow/129909898.cms",
                "i": null
            },
            {
                "h": "Love Horoscope Today, March 31, 2026: What the stars say about your love life",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/love-horoscope-today-march-31-2026-what-the-stars-say-about-your-love-life/articleshow/129902965.cms",
                "i": null
            },
            {
                "h": "Sagittarius Daily Horoscope: Faith boosts love and work; start plans with a cash buffer",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/sagittarius-horoscope-today-march-31-2026-lucky-day-for-love-life/articleshow/129879121.cms",
                "i": null
            },
            {
                "h": "Scorpio Daily Guidance: Horoscope urges emotional balance and wise decisions; limit speculation",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/scorpio-horoscope-today-march-31-2026-dont-make-big-promises-today/articleshow/129879031.cms",
                "i": null
            },
            {
                "h": "Daily Libra Horoscope: Focus on one sensible investment; avoid overwork and impulse buys",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/libra-horoscope-today-march-31-2026-set-strict-limits-on-risky-spending/articleshow/129879033.cms",
                "i": null
            },
            {
                "h": "Leo Horoscope Guidance: Stars boost family bonding and finances; protect your eyes today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/leo-horoscope-today-march-31-2026-singles-may-attract-attention-through-speech-and-humour-at-the-gathering/articleshow/129878930.cms",
                "i": null
            },
            {
                "h": "March 31, 2026 Forecast: Virgo faces mood dips, work delays; Moon mantra calms anxiety",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/virgo-horoscope-today-march-31-2026-saturn-asks-for-patience-not-perfection/articleshow/129878933.cms",
                "i": null
            },
            {
                "h": "Daily Pisces Horoscope: Hidden tensions surround you; protect privacy and health today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/pisces-horoscope-today-march-31-2026-dont-share-your-thoughts-and-strategy-with-anybody/articleshow/129879172.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026: Date, time, history, celebration and significance",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/religion/festivals/mahavir-jayanti-2026-date-time-history-celebration-and-significance/articleshow/129895975.cms",
                "i": null
            },
            {
                "h": "Aquarius Horoscope Today, March 31, 2026: Young couples may get a long awaited chance to meet",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/aquarius-horoscope-today-march-31-2026-young-couples-may-get-a-long-awaited-chance-to-meet/articleshow/129879167.cms",
                "i": null
            },
            {
                "h": "Daily Capricorn Horoscope: Saturn tests mood and patience; drive slow, avoid arguments",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/capricorn-horoscope-today-march-31-2026-difference-of-views-with-spouse-can-turn-into-an-argument/articleshow/129879116.cms",
                "i": null
            },
            {
                "h": "Daily Gemini Horoscope: Manage work stress and restless mind; skip street food today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/gemini-horoscope-today-march-31-2026-students-should-break-study-into-small-blocks/articleshow/129877678.cms",
                "i": null
            },
            {
                "h": "Daily Cancer Horoscope: Manage stress and money with care; focus on one brave decision",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/cancer-horoscope-today-march-31-2026-a-simple-youve-got-this-message-changes-your-mood/articleshow/129877682.cms",
                "i": null
            },
            {
                "h": "Aries Horoscope: Strong focus steers love and work; Saturn warns on greed",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/aries-horoscope-today-march-31-2026-health-stays-sound-and-your-energy-feels-clean/articleshow/129877518.cms",
                "i": null
            },
            {
                "h": "March 31, 2026 Taurus Forecast: Family support boosts home changes; set a firm spending cap",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/taurus-horoscope-today-march-31-2026-youll-feel-pulled-towards-improving-your-space/articleshow/129877521.cms",
                "i": null
            },
            {
                "h": "President Donald J. Trump International Airport: Florida's Palm Beach airport to get new name",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/president-donald-j-trump-international-airport-floridas-palm-beach-airport-to-get-new-name/articleshow/129915584.cms",
                "i": null
            },
            {
                "h": "Pete Hegseth’s broker explored investment in defence firms before Iran attack: Report",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/hegseths-broker-explored-investment-in-defence-firms-before-iran-attack-report/articleshow/129913681.cms",
                "i": null
            },
            {
                "h": "Michigan synagogue shooter Ayman Mohamad Ghazali was inspired by Iran-backed Hezbollah, FBI says",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/michigan-synagogue-shooter-ayman-mohamad-ghazali-was-inspired-by-hezbollah-fbi-says/articleshow/129911020.cms",
                "i": null
            },
            {
                "h": "H-1B lottery results: 6 reasons why selected candidates can still be rejected. How many H-1B chances does one get?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/h-1b-lottery-results-6-reasons-why-selected-candidates-can-still-be-rejected-how-many-h-1b-chances-does-one-get/articleshow/129910974.cms",
                "i": null
            },
            {
                "h": "Apache helicopters seen flying near Kid Rock’s home, US army launches probe",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/apache-helicopters-seen-flying-near-kid-rocks-home-us-army-launches-probe/articleshow/129910631.cms",
                "i": null
            },
            {
                "h": "'I grew up in a family of two': Usha Vance on deciding to go for a fourth child",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/i-grew-up-in-a-family-of-two-usha-vance-on-deciding-to-go-for-a-fourth-child/articleshow/129910593.cms",
                "i": null
            },
            {
                "h": "Willing to end war without re-opening Hormuz, Donald Trump tells aides as Iran refuses to budge",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/willing-to-end-war-without-re-opening-hormuz-donald-trump-tells-aides-as-iran-refuses-to-budge/articleshow/129915322.cms",
                "i": null
            },
            {
                "h": "White House ballroom project to sit atop underground military complex",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/white-house-ballroom-project-to-sit-atop-underground-military-complex/articleshow/129914310.cms",
                "i": null
            },
            {
                "h": "'Fabricated': Pentagon rejects report that Pete Hegseth attempted defence investments before US-Israel attacked Iran",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/fabricated-pentagon-rejects-report-that-pete-hegseth-attempted-defence-investments-before-us-israel-attacked-iran/articleshow/129914507.cms",
                "i": null
            },
            {
                "h": "A 35-year-old ‘crypto bro’ helped Pakistan win over Trump’s world",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/a-35-year-old-crypto-bro-helped-pakistan-win-over-trumps-world/articleshow/129914154.cms",
                "i": null
            },
            {
                "h": "Airtel’s data centre arm Nxtra raises $1bn",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/airtels-data-centre-arm-nxtra-raises-1bn/articleshow/129914200.cms",
                "i": null
            },
            {
                "h": "E-commerce turns deal breaker at WTO meet",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/e-commerce-turns-deal-breaker-at-wto-meet/articleshow/129914117.cms",
                "i": null
            },
            {
                "h": "10-year gilt yield tops 7 per cent, hits 20-month high",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/10-year-gilt-yield-tops-7-per-cent-hits-20-month-high/articleshow/129914076.cms",
                "i": null
            },
            {
                "h": "Volatile ride for stocks, bullion sees big bets",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/volatile-ride-for-stocks-bullion-sees-big-bets/articleshow/129914024.cms",
                "i": null
            },
            {
                "h": "India plays for global glory as companies back the game",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/india-plays-for-global-glory-as-companies-back-the-game/articleshow/129913988.cms",
                "i": null
            },
            {
                "h": "Bank holiday March 31: Are banks open or closed today for Mahavir Jayanti? Check state-wise list",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/bank-holiday-march-31-are-banks-open-or-closed-today-for-mahavir-jayanti-check-state-wise-list/articleshow/129915443.cms",
                "i": null
            },
            {
                "h": "Stock market holiday today: Are BSE, NSE closed for trading on March 31, 2026?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/stock-market-holiday-today-are-bse-nse-closed-for-trading-on-march-31-2026-shri-mahavir-jayanti/articleshow/129914802.cms",
                "i": null
            },
            {
                "h": "Oil prices today: Crude jumps after war disrupts supply routes, global shortage fear looms",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/oil-prices-today-31-march-2026-crude-jumps-after-war-disrupts-supply-routes-global-shortage-fear-looms/articleshow/129914341.cms",
                "i": null
            },
            {
                "h": "Industrial output grows 5.2 per cent as manufacturing rebounds",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/industrial-output-grows-5-2-per-cent-as-manufacturing-rebounds/articleshow/129914248.cms",
                "i": null
            },
            {
                "h": "Govt gives 30-day relief to gems, jewellery exporters amid Middle East disruptions; shipment delays prompt easing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/govt-gives-30-day-relief-to-gems-jewellery-exporters-amid-middle-east-disruptions-shipment-delays-prompt-easing/articleshow/129907547.cms",
                "i": null
            },
            {
                "h": "PNGRB notifies Ombudsman mechanism to strengthen consumer grievance redressal",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/pngrb-notifies-ombudsman-mechanism-to-strengthen-consumer-grievance-redressal/articleshow/129907114.cms",
                "i": null
            },
            {
                "h": "Fed chair Jerome Powell says US can look past oil shock; flags risk if inflation expectations shift",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/fed-chair-jerome-powell-says-us-can-look-past-oil-shock-flags-risk-if-inflation-expectations-shift/articleshow/129907169.cms",
                "i": null
            },
            {
                "h": "Rupee tumbles 9.88% in FY26, worst annual fall in 14 years - what lies ahead?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/rupee-tumbles-9-88-in-fy26-worst-annual-fall-in-14-years-what-lies-ahead/articleshow/129906881.cms",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/banking/axis-bank",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/topic/Employment-Provident-Fund-Organisation",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/topic/GST-bill",
                "i": null
            },
            {
                "h": "8What happens when you eat eggs daily for 14 days",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/what-happens-when-you-eat-eggs-daily-for-14-days/photostory/129914991.cms",
                "i": null
            },
            {
                "h": "87 traditional cooling alternatives to coffee for your summer morning routine",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/7-traditional-cooling-alternatives-to-coffee-for-your-summer-morning-routine/photostory/129909333.cms",
                "i": null
            },
            {
                "h": "9World Idli Day 2026: 8 traditional varieties of South Indian idlis that are perfect for breakfast",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/world-idli-day-2026-8-traditional-varieties-of-south-indian-idlis-that-are-perfect-for-breakfast/photostory/129902618.cms",
                "i": null
            },
            {
                "h": "How did astronauts bake a cake in space with just 4 simple ingredients? Shubham Shukla reveals the secret",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/how-did-astronauts-bake-a-cake-in-space-with-just-4-simple-ingredients-shubham-shukla-reveals-the-secret/articleshow/129899912.cms",
                "i": null
            },
            {
                "h": "10Why this food is called 'poor man's protein' and 9 ways to consume it in summer months",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/why-this-food-is-called-poor-mans-protein-and-9-ways-to-consume-it-in-summer-months/photostory/129898318.cms",
                "i": null
            },
            {
                "h": "6Why Sadhguru recommends only 2 meals a day and no snacking in between",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/why-sadhguru-recommends-only-2-meals-a-day-and-no-snacking-in-between/photostory/129896773.cms",
                "i": null
            },
            {
                "h": "Shocking Epstein Files leak: Modeling executive's 40-yr secret brought her down",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/buzz/shocking-epstein-files-leak-how-a-top-modeling-executives-40-year-secret-finally-brought-her-down/articleshow/129915676.cms",
                "i": null
            },
            {
                "h": "Is Kriti Sanon channelling her ‘Cocktail’ era already?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/celeb-style/is-kriti-sanon-channelling-her-cocktail-era-already-this-nensi-dojaka-bold-cutout-gown-look-says-yes/articleshow/129906082.cms",
                "i": null
            },
            {
                "h": "A look at Mohammed Siraj’s girlfriend Mahira Sharma & her style",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/web-stories/who-is-mohammed-sirajs-girlfriend-mahira-sharma-inside-her-fashion-forward-wardrobe/photostory/129905119.cms",
                "i": null
            },
            {
                "h": "6Most people get this wrong about BP checks: Here’s what a doctor says",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/high-bp-most-people-get-this-wrong-about-bp-checks-heres-what-a-doctor-says/photostory/129765662.cms",
                "i": null
            },
            {
                "h": "Craving sugar all the time? What your body may be lacking and simple ways to regain balance",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/craving-sugar-all-the-time-what-your-body-may-be-lacking-and-simple-ways-to-regain-balance/articleshow/129738282.cms",
                "i": null
            },
            {
                "h": "Why your eyes feel tired even without much screen time: Hidden causes and ways to reduce strain",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/why-your-eyes-feel-tired-even-without-much-screen-time-hidden-causes-and-ways-to-reduce-strain/photostory/129738595.cms",
                "i": null
            },
            {
                "h": "5Beautiful and inspiring Sheikhas of the UAE: Trailblazers redefining royalty",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/beautiful-and-inspiring-sheikhas-of-the-uae-trailblazers-redefining-royalty/photostory/129906521.cms",
                "i": null
            },
            {
                "h": "IPL 2026: When 15-year-old Vaibhav Suryavanshi touched MS Dhoni's feet— The heartwarming nod to Hindu tradition",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/ipl-2026-when-15-year-old-vaibhav-suryavanshi-touched-ms-dhonis-feet-the-heartwarming-nod-to-hindu-tradition/articleshow/129906084.cms",
                "i": null
            },
            {
                "h": "Life lessons from Rachel Green",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/6-things-friends-rachel-green-taught-us-about-love-and-life/articleshow/129903706.cms",
                "i": null
            },
            {
                "h": "What is 'Shepu?' The humble herb that could be the secret to stronger hair",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/what-is-shepu-the-humble-herb-that-could-be-the-secret-to-stronger-hair/articleshow/129906934.cms",
                "i": null
            },
            {
                "h": "5 summer juices for naturally glowing skin that actually work",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/5-summer-juices-for-naturally-glowing-skin-that-actually-work/photostory/129903570.cms",
                "i": null
            },
            {
                "h": "How to make the viral 7-day olive oil and lemon shot for inflammatory acne: Recipe, benefits, and more",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/how-to-make-the-viral-7-day-olive-oil-and-lemon-shot-for-inflammatory-acne-recipe-benefits-and-more/photostory/129900240.cms",
                "i": null
            },
            {
                "h": "Curiosity corner for kids: How old is the Earth?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/curiosity-corner-for-kids-how-old-is-the-earth/articleshow/129915340.cms",
                "i": null
            },
            {
                "h": "Inside Arjun Rampal’s life as a father of four: Parenting lessons for modern parents",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/inside-arjun-rampals-life-as-a-father-of-four-parenting-lessons-for-modern-parents/articleshow/129897174.cms",
                "i": null
            },
            {
                "h": "Doctor explains ‘nursemaid’s elbow’ in viral reel; parents urged to avoid pulling kids’ arms",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/doctor-explains-nursemaids-elbow-in-viral-reel-parents-urged-to-avoid-pulling-kids-arms/articleshow/129894977.cms",
                "i": null
            },
            {
                "h": "Quote of the day by Helen Keller: “Your success and happiness lies in you. Resolve to keep happy, and your joy and you shall…”",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/quote-of-the-day-by-helen-keller-your-success-and-happiness-lies-in-you-resolve-to-keep-happy-and-your-joy-and-you-shall/articleshow/129899038.cms",
                "i": null
            },
            {
                "h": "Quote of the day by H. G. Wells: “The only true measure of success is the ratio between what we might…”",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/quote-of-the-day-by-h-g-wells-the-only-true-measure-of-success-is-the-ratio-between-what-we-might/articleshow/129860155.cms",
                "i": null
            },
            {
                "h": "Word of the Day: Gossamer",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/word-of-the-day-gossamer/articleshow/129858836.cms",
                "i": null
            },
            {
                "h": "32:03Exclusive: Author Amish on writing 'The Chola Tigers', lessons from India’s forgotten heroes, and more",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/books/exclusive-author-amish-on-writing-the-chola-tigers-lessons-from-indias-forgotten-heroes-and-more/videoshow/125152704.cms",
                "i": null
            },
            {
                "h": "Senior Living in India-- Myths, Realities & the Future of Purposeful Ageing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/health-fitness/senior-living-in-india-myths-realities-the-future-of-purposeful-ageing/videoshow/123323888.cms",
                "i": null
            },
            {
                "h": "Life After 60: How To Redefine Life Post-Retirement",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/health-fitness/life-after-60-how-to-redefine-life-post-retirement/videoshow/123145868.cms",
                "i": null
            },
            {
                "h": "8How to start a kitchen garden in limited space",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-start-a-kitchen-garden-in-limited-space/photostory/129900479.cms",
                "i": null
            },
            {
                "h": "Quote of the day by Gaur Gopal Das: \"Feeling peaceful, happy and content is not about avoiding challenges in our life, but about how...\"",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/soul-search/quote-of-the-day-by-gaur-gopal-das-feeling-peaceful-happy-and-content-is-not-about-avoiding-challenges-in-our-life-but-about-how-/articleshow/129897457.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti WishesSrideviSmriti MandhanaAfrican IslandJuices For Skin",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/style-guide/sridevi-to-madhuri-dixit-decoding-the-appeal-of-the-sunset-hued-saree-and-who-truly-owned-it/photostory/129903140.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti WishesSrideviSmriti MandhanaAfrican IslandJuices For Skin",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/travel/destinations/this-island-nation-is-africas-best-kept-secretand-hardly-anyone-is-visiting/photostory/129903497.cms",
                "i": null
            },
            {
                "h": "9Gold prices dip: 5 must-buy gold jewellery items for brides of 2026",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/fashion/jewellery/gold-prices-dip-5-must-buy-gold-jewellery-items-for-brides-of-2026/photostory/129896751.cms",
                "i": null
            },
            {
                "h": "9What is DHT Hair Loss and how to know if you are suffering from it",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/beauty/what-is-dht-hair-loss-and-how-to-know-if-you-are-suffering-from-it/photostory/129895931.cms",
                "i": null
            },
            {
                "h": "5Madhuri Dixit woos Banaras in a royal purple saree",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/fashion/celeb-style/banaras-wasnt-ready-madhuri-dixit-steals-the-spotlight-in-a-royal-purple-saree-at-jewellery-store-launch/photostory/129894386.cms",
                "i": null
            },
            {
                "h": "65 Brain-boosting games for kids in this holiday",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/parenting/moments/5-brain-boosting-games-for-kids-in-this-holiday/photostory/129877342.cms",
                "i": null
            },
            {
                "h": "8Baby names inspired by success and leadership",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/parenting/moments/baby-names-inspired-by-success-and-leadership/photostory/129878039.cms",
                "i": null
            },
            {
                "h": "4Could your daily coffee be affecting your skin more than you think?",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/beauty/could-your-daily-coffee-be-affecting-your-skin-more-than-you-think/photostory/129890558.cms",
                "i": null
            },
            {
                "h": "US proposes sharp hike in H-1B, PERM wage thresholds; may adversely impact entry-level hiring",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/us-proposes-sharp-hike-in-h-1b-perm-wage-thresholds-may-adversely-impact-entry-level-hiring/articleshow/129861634.cms",
                "i": null
            },
            {
                "h": "'Obnoxious India-India chant': Professor says felt embarrassed as 'Delhi bros' created ruckus at Iguaçu Falls",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/obnoxious-india-india-chant-professor-says-felt-embarrassed-as-delhi-bros-created-ruckus-at-iguau-falls/articleshow/129721146.cms",
                "i": null
            },
            {
                "h": "US lawmakers move to spare H-1B healthcare workers from $100K entry-fee",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/us-lawmakers-move-to-spare-h-1b-healthcare-workers-from-100k-entry-fee-bill-gains-bipartisan-backing/articleshow/129676107.cms",
                "i": null
            },
            {
                "h": "Indian origin Sital Singh gets 4 years in US for $9.3 million elder fraud scheme",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-sital-singh-gets-4-years-in-us-for-9-3-million-elder-fraud-scheme-court-ordered-him-to-pay-6-6-million-in-restitution/articleshow/129677955.cms",
                "i": null
            },
            {
                "h": "Indian killed in sudden highway shooting in Canada: Pick-up truck stopped, man inside opened fire",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/rest-of-world/indian-man-killed-in-sudden-highway-shooting-in-canada-pick-up-truck-stopped-man-inside-opened-fire/articleshow/129665533.cms",
                "i": null
            },
            {
                "h": "Indians are buying Irish homes: Amazon techie says quality of life improved after leaving India, Internet reacts",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/indians-are-buying-irish-homes-amazon-techie-says-quality-of-life-improved-after-leaving-india-internet-reacts/articleshow/129641641.cms",
                "i": null
            },
            {
                "h": "US expands social media vetting to more visa categories; move may have limited impact on Indians",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/us-expands-social-media-vetting-to-more-visa-categories-move-may-have-limited-impact-on-indians/articleshow/129819030.cms",
                "i": null
            },
            {
                "h": "Indian-origin man in US steals $1 million in loan fraud, buys land in Fresno with pandemic relief money",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-man-in-us-steals-1-million-in-loan-fraud-buys-land-in-fresno-with-pandemic-relief-money/articleshow/129802267.cms",
                "i": null
            },
            {
                "h": "Indian-origin liquor store owner Kulvir Brar faces 39 charges in US; offered underage girls drugs for sex",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-liquor-store-owner-kulvir-brar-faces-39-charges-in-us-offered-underage-girls-drugs-for-sex/articleshow/129777273.cms",
                "i": null
            },
            {
                "h": "We have beautiful eyes, we don't claim Kash Patel as our own: Indian-origin surgeon trolls FBI chief in viral video",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/we-have-beautiful-eyes-we-dont-claim-kash-patel-as-our-own-indian-origin-surgeon-trolls-fbi-chief-in-viral-video/articleshow/129733985.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/gaming/pubg-blindspot-shut-down-today-march-30-2026-krafton-ends-game-after-under-2-months-of-early-access-run/articleshow/129897175.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/nvidia-ceo-jensen-huang-who-has-60-direct-reportees-says-i-manage-mostly-engineers-with-expertise-in-/articleshow/129854333.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/google-cofounder-sergey-brin-to-employees-at-town-hall-this-year-a-big-role-will-be-played-by-/articleshow/129891289.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/ross-nordeen-last-of-the-11-who-cofounded-xai-alongside-elon-musk-has-reportedly-left/articleshow/129868464.cms",
                "i": null
            },
            {
                "h": "Gurugram Water Crisis",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/gurgaon/gmda-lodge-police-complain-against-ikeas-contractor-after-pipeline-damage-disrupts-water-supply-in-34-sectors-in-gurgaon/articleshow/129910735.cms",
                "i": "https://static.toiimg.com/photo/111986287.cms"
            },
            {
                "h": "CSK vs RR Highlights",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/csk-vs-rr-today-ipl-2026-match-live-score-chennai-super-kings-vs-rajasthan-royals-scorecard-player-to-watch-playing-11-ms-dhoni-sanju-samson-guwahati-aca-stadium/liveblog/129898482.cms",
                "i": null
            },
            {
                "h": "Yesterday Match Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/yesterday-match-result-vaibhav-sooryavanshi-lights-up-ipl-as-rr-crush-csk/articleshow/129914616.cms",
                "i": null
            },
            {
                "h": "Hardik Pandya Girlfriend",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/agastya-are-you-ok-hardik-pandyas-girlfriend-mahieka-sharma-snaps-at-paps-watch/articleshow/129914765.cms",
                "i": null
            },
            {
                "h": "How to check RBSE 12th Result on Digilocker",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-how-to-check-scorecards-on-digilocker-and-umang-app/articleshow/129914606.cms",
                "i": null
            },
            {
                "h": "How to check Rajasthan 12th Result by Roll Number",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-how-to-check-scorecards-by-roll-numbers-on-toi-portal/articleshow/129914915.cms",
                "i": null
            },
            {
                "h": "Rajasthan Board Science Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-science-result-2026-students-to-check-results-online-at-rajeduboard-rajasthan-gov-in/articleshow/129915002.cms",
                "i": null
            },
            {
                "h": "Where to Check Rajasthan Class 12 result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-result-2026-when-and-where-to-check-rajasthan-board-class-12-results-online-with-official-link-details/articleshow/129904325.cms",
                "i": null
            },
            {
                "h": "RBSE Commerce Result 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-commerce-result-2026-around-80000-students-await-scores/articleshow/129914864.cms",
                "i": null
            },
            {
                "h": "RBSE Rajasthan Board 12th Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/results/board-exam-results/rbse-rajasthan-board-12th-result/109063206",
                "i": null
            },
            {
                "h": "Karnataka 1st PUC Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/karnataka-1st-puc-results-2026-declared-at-kseab-karnataka-gov-in-kseab-releases-marks-memo-via-official-portal/articleshow/129916454.cms",
                "i": null
            },
            {
                "h": "Terms of Use and Grievance Redressal Policy",
                "d": null,
                "l": "https://www.indiatimes.com/termsandcondition",
                "i": null
            },
            {
                "h": "Hanuman Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/religion/festivals/hanuman-jayanti-2026-when-is-hanuman-jayanti-on-april-1-or-2-know-correct-date-shubh-muhurat-and-significance/articleshow/129891923.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/mahavir-jayanti-2026-when-is-mahavir-jayanti-know-the-correct-date-trayodashi-tithi-history-and-significance/articleshow/129895327.cms",
                "i": null
            },
            {
                "h": "Ghost Taxi Drivers China",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/how-ghost-taxi-drivers-in-china-tricked-customers-into-paying-without-rides/articleshow/129884105.cms",
                "i": null
            },
            {
                "h": "Rahul Arunoday Banerjee Death",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/bengali/movies/news/rahul-arunoday-banerjee-passes-away-after-drowning-during-shoot-in-digha/articleshow/129882154.cms",
                "i": null
            },
            {
                "h": "Successful People Quote",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/bill-gates-to-elon-musk-5-famous-quotes-on-how-to-achieve-success/photostory/129891550.cms",
                "i": null
            },
            {
                "h": "Snake Hole vs Rodent Hole",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-differentiate-between-a-snake-hole-and-a-rodent-hole-in-your-garden/articleshow/129791583.cms",
                "i": null
            },
            {
                "h": "Panchhi 2 Movie Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/punjabi/movie-reviews/panchhi-2/ottmoviereview/129806905.cms",
                "i": null
            },
            {
                "h": "Ustaad Bhagat Singh Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/telugu/movies/box-office/ustaad-bhagat-singh-box-office-collection-day-12-pawan-kalyan-sreleela-raashii-khanna-starrer-crashes-on-second-monday-earns-just-rs-35-lakh-amid-dhurandhar-the-revenge-wave/articleshow/129914809.cms",
                "i": null
            },
            {
                "h": "Strawberries Growing Tips",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-grow-strawberries-in-balcony-garden/photostory/129402715.cms",
                "i": null
            },
            {
                "h": "Without Electricity Refrigerator",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/how-a-village-potter-invented-a-refrigerator-that-works-without-electricity-what-makes-it-so-cool/articleshow/129876645.cms",
                "i": null
            },
            {
                "h": "Dhurandhar 2 Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/box-office/dhurandhar-2-the-revenge-box-office-collection-day-12-live-ranveer-singh-rakesh-bedi-sanjay-dutt-arjun-rampal-film-smashes-dhurandhar-1-lifetime-record-eyes-rs-1000-crore-india-net/articleshow/129893741.cms",
                "i": null
            },
            {
                "h": "Kaattaan Season 1 Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/reviews/tamil/kaattaan/kaattaan-season-1/seasonreview/129770978.cms",
                "i": null
            },
            {
                "h": "Late Bloomer Season 1 Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/reviews/english/late-bloomer/season-1/seasonreview/129794551.cms",
                "i": null
            },
            {
                "h": "Aadu 3 Box Office Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/aadu-3-box-office-collection-day-12-jayasuryas-film-hits-rs-109-cr-worldwide-india-net-crosses-rs-43-cr/articleshow/129889483.cms",
                "i": null
            },
            {
                "h": "Today Gold Rate in Chennai",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/gold-rates-today/gold-price-in-chennai",
                "i": null
            },
            {
                "h": "Maharashtra Public Holidays 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/public-holidays/maharashtra",
                "i": null
            },
            {
                "h": "Basketball Zero Codes",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/gaming/basketball-zero-codes-march-2026-free-lucky-spins-money-and-steps-to-redeem-in-roblox/articleshow/129802738.cms",
                "i": null
            },
            {
                "h": "CSK IPL 2026 Full Schedule",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/brock-purdy-contract-details-breakdown-in-2026-how-much-the-49ers-quarterback-earns/articleshow/129909853.cms",
                "i": null
            },
            {
                "h": "CM Nitish Kumar Resigns",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/nitish-to-resign-as-mlc-today-race-for-cm-post-on/articleshow/129889206.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/mahavir-jayanti-2026-will-schools-remain-closed-on-march-31-in-your-state/articleshow/129899176.cms",
                "i": null
            },
            {
                "h": "Electronic Price Increase",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/phones-tvs-acs-indias-electronics-are-quietly-getting-a-lot-more-expensive/articleshow/129894628.cms",
                "i": null
            },
            {
                "h": "Anthropic Goes Viral",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/as-openai-goes-to-washington-anthropic-goes-viral-how-the-pentagon-feud-fueled-growth-for-claude/articleshow/129897781.cms",
                "i": null
            },
            {
                "h": "How to watch ICC T20 World Cup 2026 in USA",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/how-to-watch-t20-world-cup-online/watch-t20-world-cup-live-in-usa/127620514",
                "i": null
            },
            {
                "h": "Gold Rate Today Delhi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/gold-rates-today/gold-price-in-delhi",
                "i": null
            },
            {
                "h": "Virat Kohli IPL Stats",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/player-stats/virat-kohli/3993",
                "i": null
            },
            {
                "h": "Hardik Pandya IPL Stats",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/player-stats/hardik-pandya/63751",
                "i": null
            },
            {
                "h": "Public Holidays April",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/public-holidays/april",
                "i": null
            },
            {
                "h": "'Sonia, Rahul's Communist Advisors': Kangana Ranaut Launches Attack On Congress, Lauds PM Modi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/news/sonia-rahuls-communist-advisors-kangana-ranaut-launches-attack-on-congress-lauds-pm-modi/videoshow/129914885.cms",
                "i": null
            },
            {
                "h": "Did Ravindra Jadeja get emotional and cry on the field vs CSK? Viral video leaves fans guessing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/did-ravindra-jadeja-get-emotional-and-cry-on-the-field-vs-csk-viral-video-leaves-fans-guessing/articleshow/129916366.cms",
                "i": "https://www.facebook.com/tr?id=593671331875494&ev=PageView&noscript=1"
            },
            {
                "h": "Apple releases iOS 26.5 beta 1 with Maps ads groundwork, RCS encryption, but no Siri upgrade",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/apple-releases-ios-26-5-beta-1-with-maps-ads-groundwork-rcs-encryption-but-no-siri-upgrade/articleshow/129916349.cms",
                "i": null
            },
            {
                "h": "Samarth Jurel dismisses rumours of his participation in Traitors 2; says, ‘Main nahi hoon’",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/samarth-jurel-dismisses-rumours-of-his-participation-in-traitors-2-says-main-nahi-hoon/articleshow/129916328.cms",
                "i": null
            },
            {
                "h": "BFI and IABF clash over control of national boxing federation",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/boxing/bfi-and-iabf-clash-over-control-of-national-boxing-federation/articleshow/129916105.cms",
                "i": null
            },
            {
                "h": "Forget full renovation: Refresh your space with 5 budget-friendly home decor, interior design tips to boost productivity, mood and improve mental energy this spring",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/forget-full-renovation-refresh-your-space-with-5-budget-friendly-home-decor-interior-design-tips-to-boost-productivity-mood-and-improve-mental-energy-this-spring/articleshow/129914904.cms",
                "i": null
            },
            {
                "h": "RBSE Class 12th result 2026 released, official websites down: Here's how you can download the scorecards",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-released-official-websites-down-heres-how-you-can-download-the-scorecards/articleshow/129915980.cms",
                "i": null
            },
            {
                "h": "PBKS vs GT: In this run-fest, can bowlers claw back?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/pbks-vs-gt-in-this-run-fest-can-bowlers-claw-back/articleshow/129915804.cms",
                "i": null
            },
            {
                "h": "Bruce Springsteen kicks off tour with free livestream from Minneapolis - Here's all we know",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/music/news/bruce-springsteen-kicks-off-tour-with-free-livestream-from-minneapolis-heres-all-we-know/articleshow/129915774.cms",
                "i": null
            },
            {
                "h": "THAAD vs ballistic missiles: Inside the high-stakes US–Iran defence battle in the Middle East",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/defence/international/thaad-vs-ballistic-missiles-inside-the-high-stakes-usiran-defence-battle-in-the-middle-east/articleshow/129915346.cms",
                "i": null
            }
        ],
        "img": [
            {
                "h": "'Ramayana': Ranbir Kapoor bowls audience over with 'Rama' first glimpse; fans say 'We are proud of you'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/ramayana-ranbir-kapoor-bowls-audience-over-with-rama-first-glimpse-fans-say-we-are-proud-of-you-watch/articleshow/129915525.cms",
                "i": "https://static.toiimg.com/thumb/129915525.jpg?photoid=129915525&imgsize=77798&width=220&resizemode=4"
            },
            {
                "h": "CityKerala polls: Star performer vs storm trooper",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/kochi/kerala-polls-star-performer-vs-storm-trooper/articleshow/129915509.cms",
                "i": "https://static.toiimg.com/thumb/imgsize-379730,msid-129913801,width-600,resizemode-4,quality-80/129913801.jpg"
            },
            {
                "h": "SportsIPL Preview: India’s overlooked stars Gill, Iyer in focus as PBKS host GT",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/ipl-preview-indias-overlooked-stars-gill-iyer-in-focus-as-pbks-host-gt/articleshow/129915564.cms",
                "i": "https://static.toiimg.com/thumb/129896519.jpg?photoid=129896519&imgsize=22814&width=600&resizemode=4"
            },
            {
                "h": "Humans will land on the Moon after 50 years. How India made it happenHow Chandrayaan-1, fitted with a key Nasa instrument, helped revive crewed lunar programme",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/toi-plus/science/why-astronauts-are-heading-to-the-moon-after-50-yearsand-how-india-made-it-happen/articleshow/129894928.cms",
                "i": "https://static.toiimg.com/thumb/129894928.jpg?photoid=129894928&imgsize=135854&width=220&resizemode=4"
            },
            {
                "h": "Spine surgery to knee replacement: 90s are the new 70s in modern medicinePatients in their late 80s and 90s are increasingly undergoing complex surgeries once considered too risky for their age",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/toi-plus/health/why-more-indians-in-their-90s-are-opting-for-major-surgeries/articleshow/129898242.cms",
                "i": "https://static.toiimg.com/thumb/129898242.jpg?photoid=129898242&imgsize=2980904&width=220&resizemode=4"
            },
            {
                "h": "Burqa-clad Hindu woman stopped at Varanasi airport on way to marry Muslim man, court lets her go",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/varanasi/burqa-clad-hindu-woman-muslim-youth-held-at-airport/articleshow/129910153.cms",
                "i": "https://static.toiimg.com/thumb/129910153.jpg?photoid=129910153&imgsize=91238&width=220&resizemode=4"
            },
            {
                "h": "'PROOF OUT': Iran’s Relentless Strikes Wreck US Camp Buehring; Troop Hubs, Hangars Left In Ruins",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/proof-out-irans-relentless-strikes-wreck-us-camp-buehring-troop-hubs-hangars-left-in-ruins/videoshow/129915465.cms",
                "i": "https://static.toiimg.com/thumb/129915465.jpg?photoid=129915465&imgsize=641448&width=360&resizemode=4"
            },
            {
                "h": "11:43 Iran Strikes US-Linked Sites In Gulf; Claims 200+ Officers Were Inside Bahrain Meeting | Details",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/iran-strikes-us-linked-sites-in-gulf-claims-200-officers-were-inside-bahrain-meeting-details/videoshow/129914877.cms",
                "i": "https://static.toiimg.com/thumb/129914877.jpg?photoid=129914877&imgsize=485861&width=360&resizemode=4"
            },
            {
                "h": "08:19 ‘EXECUTION NEXT…’: Iran BUSTS US-Israeli Spy Network, Over 130 Nabbed In Sweeping Raid | Watch",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/execution-next-iran-busts-us-israeli-spy-network-over-130-nabbed-in-sweeping-raid-watch/videoshow/129913747.cms",
                "i": "https://static.toiimg.com/thumb/129913747.jpg?photoid=129913747&imgsize=97040&width=360&resizemode=4"
            },
            {
                "h": "08:00 Defiant Iran Snubs 'Talks' As Trump Vows To 'Blow Up' Power, Oil, Kharg If…",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/defiant-iran-snubs-talks-as-trump-vows-to-blow-up-power-oil-kharg-if/videoshow/129911069.cms",
                "i": "https://static.toiimg.com/thumb/129911069.jpg?photoid=129911069&imgsize=481969&width=360&resizemode=4"
            },
            {
                "h": "10:03 Nuclear Strike On Iran Loading? UN Insider Drops Bombshell War Plan, Quits",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/nuclear-strike-on-iran-loading-un-insider-drops-bombshell-war-plan-quits/videoshow/129911065.cms",
                "i": "https://static.toiimg.com/thumb/129911065.jpg?photoid=129911065&imgsize=583377&width=360&resizemode=4"
            },
            {
                "h": "14:31 Karoline Leavitt REVEALS Trump’s Huge War Plan For Iran ‘Invasion’ | ‘BOOTS ON THE GROUND…’",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/karoline-leavitt-reveals-trumps-huge-war-plan-for-iran-invasion-boots-on-the-ground/videoshow/129910807.cms",
                "i": "https://static.toiimg.com/thumb/129910807.jpg?photoid=129910807&imgsize=556647&width=360&resizemode=4"
            },
            {
                "h": "RBSE Result official Site",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-result-2026-official-and-unofficial-websites-to-check-rajasthan-board-class-12-scores-online/articleshow/129904478.cms",
                "i": "https://static.toiimg.com/photo/83033472.cms"
            },
            {
                "h": "Rajat Dalal’s Surprise Wedding: Chahat Pandey calls him Bhaiya",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/chahat-pandey-congratulates-bigg-boss-18-co-contestant-rajat-dalal-on-his-wedding-says-big-congratulations-to-you-and-bhabhi/articleshow/129906074.cms",
                "i": "https://static.toiimg.com/thumb/114243360.jpg?photoid=114243360&imgsize=31480&width=600&resizemode=4"
            },
            {
                "h": "Sonakshi-Zaheer's adorable pics",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/sonakshi-and-zaheer-dazzle-in-matching-red-outfits-perfectly-coordinating-their-festive-look/articleshow/113655480.cms",
                "i": "https://static.toiimg.com/thumb/113655480.jpg?photoid=113655480&imgsize=33114&width=600&resizemode=4"
            },
            {
                "h": "Amyra Dastur's golden glamour",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/amyra-dasturs-golden-off-shoulder-dress-is-a-fashion-polices-delight-see-pics/articleshow/113627162.cms",
                "i": "https://static.toiimg.com/thumb/113627162.jpg?photoid=113627162&imgsize=20568&width=600&resizemode=4"
            },
            {
                "h": "Tamannaah's animal print outfit",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/tamannaah-bhatia-turns-heads-in-bold-animal-print-and-furry-ensemble-see-pics/articleshow/113484820.cms",
                "i": "https://static.toiimg.com/thumb/113484820.jpg?photoid=113484820&imgsize=51992&width=600&resizemode=4"
            },
            {
                "h": "Madhuri's white Patola saree",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/in-pics-madhuri-dixits-unmissable-elegance-shines-in-a-white-patola-saree/articleshow/113385665.cms",
                "i": "https://static.toiimg.com/thumb/113385665.jpg?photoid=113385665&imgsize=25122&width=600&resizemode=4"
            },
            {
                "h": "Sanya redefines power dressing",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/sanya-malhotra-redefines-power-dressing-with-her-bold-and-chic-style/articleshow/113286980.cms",
                "i": "https://static.toiimg.com/thumb/113286980.jpg?photoid=113286980&imgsize=10796&width=600&resizemode=4"
            },
            {
                "h": "B-Town divas welcome Bappa in style",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/from-kareena-kapoor-to-ananya-panday-bollywood-divas-welcome-bappa-in-style/articleshow/113189471.cms",
                "i": "https://static.toiimg.com/thumb/113189471.jpg?photoid=113189471&imgsize=40996&width=600&resizemode=4"
            },
            {
                "h": "Urmila Matondkar the timeless beauty",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/in-pics-urmila-matondkar-is-the-ultimate-fashion-diva-with-timeless-beauty/articleshow/113020243.cms",
                "i": "https://static.toiimg.com/thumb/113020243.jpg?photoid=113020243&imgsize=24916&width=600&resizemode=4"
            },
            {
                "h": "Ananya Panday's style file",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/ananya-pandays-style-the-versatile-journey-down-fashions-many-roads/articleshow/112898574.cms",
                "i": "https://static.toiimg.com/thumb/112898574.jpg?photoid=112898574&imgsize=16574&width=600&resizemode=4"
            },
            {
                "h": "Sunny Sanskari Ki Tulsi Kumari",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/sunny-sanskari-ki-tulsi-kumari/movie-review/124270424.cms",
                "i": "https://static.toiimg.com/thumb/47529300.jpg?photoid=47529300&imgsize=11111111&resizemode=4"
            },
            {
                "h": "Malayalam Movies 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/top-rated-movies/malayalam/best-movies/2026/12198692",
                "i": "https://static.toiimg.com/thumb/129916585.jpg?photoid=129916585&imgsize=129916585&width=600&resizemode=4"
            },
            {
                "h": "Gurugram Water Crisis",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/gurgaon/gmda-lodge-police-complain-against-ikeas-contractor-after-pipeline-damage-disrupts-water-supply-in-34-sectors-in-gurgaon/articleshow/129910735.cms",
                "i": "https://static.toiimg.com/photo/111986287.cms"
            },
            {
                "h": "Did Ravindra Jadeja get emotional and cry on the field vs CSK? Viral video leaves fans guessing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/did-ravindra-jadeja-get-emotional-and-cry-on-the-field-vs-csk-viral-video-leaves-fans-guessing/articleshow/129916366.cms",
                "i": "https://www.facebook.com/tr?id=593671331875494&ev=PageView&noscript=1"
            }
        ],
        "noImg": [
            {
                "h": "AstrologyNumerology horoscope today, March 31, 2026: What your name's first letter reveals today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/numerology-tarot/numerology-horoscope-today-march-31-2026-what-your-names-first-letter-reveals-today/articleshow/129903286.cms",
                "i": null
            },
            {
                "h": "EducationRBSE Class 12th results released: Direct link to download stream-wise scorecards here",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-results-released-direct-link-to-download-stream-wise-scorecards-here/articleshow/129916285.cms",
                "i": null
            },
            {
                "h": "AstrologyDaily Career Horoscope, March 31, 2026: Success, challenges, and breakthroughs; Know about your Career",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/daily-career-horoscope-march-31-2026-success-challenges-and-breakthroughs-know-about-your-career/articleshow/129902719.cms",
                "i": null
            },
            {
                "h": "IndiaLiveBreaking News Live March 31: Jammu-Srinagar National Highway blocked due to a landslide at Mehar area",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/india-international-breaking-news-march-31/liveblog/129914002.cms",
                "i": null
            },
            {
                "h": "Life StyleDubai Airports Update March 31: IndiGo, Air India continue operations; Qatar Airways, Lufthansa and other airlines also issue advisories",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/travel/news/dubai-airports-update-march-31-indigo-air-india-continue-operations-qatar-airways-lufthansa-and-other-airlines-also-issue-advisories/articleshow/129916267.cms",
                "i": null
            },
            {
                "h": "Life StyleInside Patanjali’s herbal research division: Documenting 50,000 medicinal plants for global Ayurveda",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/health-plus/inside-patanjalis-herbal-research-division-documenting-50000-medicinal-plants-for-global-ayurveda/articleshow/129859672.cms",
                "i": null
            },
            {
                "h": "EntertainmentTaylor Swift slapped with lawsuit over alleged trademark infringement for 'The Life of a Showgirl' album title",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/taylor-swift-slapped-with-lawsuit-over-alleged-trademark-infringement-for-the-life-of-a-showgirl-album-title/articleshow/129914575.cms",
                "i": null
            },
            {
                "h": "Sports'Two-year ban rok di': How Mohsin Naqvi saved Naseem Shah's career in last-minute call",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/two-year-ban-rok-di-how-mohsin-naqvi-saved-naseem-shahs-career-in-last-minute-call/articleshow/129915604.cms",
                "i": null
            },
            {
                "h": "BusinessAsian stocks today: Markets trail as Middle East conflict deepens; Nikkei drops 0.9%, MSCI Asia Pacific slips 0.5%",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/asian-stocks-today-markets-trail-as-middle-east-conflict-deepens-nikkei-drops-0-9-msci-asia-pacific-slips-0-5/articleshow/129914739.cms",
                "i": null
            },
            {
                "h": "SportsDisney reportedly interested in buying Fortnite creator Epic Games",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/esports/fortnite/disney-reportedly-interested-in-buying-fortnite-creator-epic-games/articleshow/129915799.cms",
                "i": null
            },
            {
                "h": "SportsSKY as impact sub just precautionary: MI coach Jayawardene",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/sky-as-impact-sub-just-precautionary-mi-coach-jayawardene/articleshow/129916521.cms",
                "i": null
            },
            {
                "h": "Videos 08:08 Iran War 'Nears' End? Trump Signals US May 'End Operation' Despite Hormuz Closure | Report",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/iran-war-nears-end-trump-signals-us-may-end-operation-despite-hormuz-closure-report/videoshow/129916585.cms",
                "i": null
            },
            {
                "h": "LiveTehran sees power outages after Israel missile attack; 3 Indonesian peacekeepers killed in Lebanon",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/middle-east/us-israel-iran-war-news-live-udates-middle-east-crisis-iran-drone-missile-attack-gulf-dubai-qatar-news-strait-of-hormuz-crude-oil-latest-news/liveblog/129896519.cms",
                "i": null
            },
            {
                "h": "12th RBSE Result Time",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12-result-2026-date-and-time-confirmed-students-can-view-science-commerce-humanities-results-online/articleshow/129903977.cms",
                "i": null
            },
            {
                "h": "A US warship heads toward the Middle East from Singapore with Marines",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/a-us-warship-heads-toward-the-middle-east-from-singapore-with-marines/articleshow/129636531.html",
                "i": null
            },
            {
                "h": "The Oscars after-party showcases bold, daring fashion statements by stars",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/the-oscars-after-party-showcases-bold-daring-fashion-statements-by-stars/articleshow/129636079.html",
                "i": null
            },
            {
                "h": "The US considers Iran troop deployment amid growing public resistance",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/the-us-considers-iran-troop-deployment-amid-growing-public-resistance/articleshow/129635906.html",
                "i": null
            },
            {
                "h": "Javier Bardem Oscars speech: Palestine freedom call sparks debate, best picture winner \"One Battle After Another\" criticized",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/javier-bardems-oscars-speech-on-palestine-ignites-controversy-over-best-picture-winner-one-battle-after-another/articleshow/129615477.html",
                "i": null
            },
            {
                "h": "97th Academy Awards: One Battle After Another wins best picture as full Oscar winners list highlights major triumphs across categories",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/97th-academy-awards-highlights-one-battle-after-another-takes-best-picture-emotional-tributes-and-historic-wins/articleshow/129615457.html",
                "i": null
            },
            {
                "h": "BBC seeks dismissal of $10 billion lawsuit filed by Donald Trump over edited documentary dispute",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/bbc-moves-to-dismiss-trumps-10-billion-lawsuit-over-controversial-documentary-editing/articleshow/129614799.html",
                "i": null
            },
            {
                "h": "‘Dhurandhar: The Revenge’ inches close to Rs 1,400 cr in 12 days",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/box-office/dhurandhar-the-revenge-box-office-collection-day-12-ranveer-singh-rakesh-bedi-sanjay-dutt-arjun-rampals-film-inches-close-to-rs-1400-crore-globally/articleshow/129913797.cms",
                "i": null
            },
            {
                "h": "‘Something Very Bad Is Going To Happen’ ending explained by creator",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/news/english/something-very-bad-is-going-to-happen-ending-explained-creator-haley-z-boston-reveals-the-greatest-sin/articleshow/129915705.cms",
                "i": null
            },
            {
                "h": "Danish reacts to CBFC trimming football scene in 'Dhurandhar'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/danish-pandor-aka-uzair-of-dhurandhar-the-revenge-reacts-to-cbfc-trimming-down-25-seconds-of-crucial-football-scene/articleshow/129915542.cms",
                "i": null
            },
            {
                "h": "Divya Hits Back At Prince: Reality star slams ‘2 peg’ jibe",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/divya-agarwal-hits-back-at-prince-narulas-2-peg-kum-lagao-remark-says-kisi-ke-baap-se-nahi-darti/articleshow/129913890.cms",
                "i": null
            },
            {
                "h": "Internet REACTS to Soundarya's dance at Honey Singh concert",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/netizens-slam-soundarya-sharmas-dance-moves-at-honey-singh-concert-in-mumbai-call-it-cringe-and-vulgar/articleshow/129915204.cms",
                "i": null
            },
            {
                "h": "Backstreet Boys release new song for 'Paw Patrol: The Dino Movie'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/music/news/paw-patrol-the-dino-movie-trailer-backstreet-boys-return-with-new-song-for-childrens-film/articleshow/129915217.cms",
                "i": null
            },
            {
                "h": "Russel Brand’s rape trial postponed to October",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/russell-brands-trial-postponed-new-date-set-for-october-this-year/articleshow/129914863.cms",
                "i": null
            },
            {
                "h": "Dakota Johnson on how she lost a role because of politeness",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/dakota-johnson-admits-shaking-everyones-hand-cost-her-a-role-they-said-that-i-was-being-cocky/articleshow/129914498.cms",
                "i": null
            },
            {
                "h": "'Dhurandhar 2' actor Vivek Sinha DEFENDS playing hijacker",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/dhurandhar-the-revenge-actor-vivek-sinha-defends-playing-hijacker-and-his-dialogue-says-should-we-hire-a-real-terrorist/articleshow/129914209.cms",
                "i": null
            },
            {
                "h": "Gold prices dip: 5 must-buy gold jewellery items for brides of 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/jewellery/gold-prices-dip-5-must-buy-gold-jewellery-items-for-brides-of-2026/photostory/129896751.cms",
                "i": null
            },
            {
                "h": "Happy Mahavir Jayanti 2026: Best wishes, messages, quotes and images to share with your family and friends",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/happy-mahavir-jayanti-2026-best-wishes-messages-quotes-and-images-to-share-with-your-family-and-friends/articleshow/129904942.cms",
                "i": null
            },
            {
                "h": "Meet Palmer Luckey: He built a $2 billion company at 19, got ousted from Facebook, and returned with a defence empire that powers Pentagon",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/meet-palmer-luckey-he-built-a-2-billion-company-at-19-got-ousted-from-facebook-and-returned-with-a-defence-empire-that-powers-pentagon/articleshow/129907090.cms",
                "i": null
            },
            {
                "h": "Sunil recalls fan posing as brother to trespass his home during Ramayan",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/sunil-lahiri-recalls-fan-posing-as-brother-to-trespass-his-home-during-ramayan-days/articleshow/129907728.cms",
                "i": null
            },
            {
                "h": "Dipika, Shoaib host Dhurandhar singer Shahzad Ali",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/dipika-kakar-and-shoaib-ibrahim-host-dhurandhar-singer-shahzad-ali-he-performs-karvaan-for-them/articleshow/129903351.cms",
                "i": null
            },
            {
                "h": "AR Murugadoss faces allegations over Sivakarthikeyan's 'Madharaasi' budget",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/ar-murugadoss-faces-allegations-over-sivakarthikeyans-madharaasi-budget-producer-demands-rs-10-crore-compensation-from-the-director/articleshow/129898950.cms",
                "i": null
            },
            {
                "h": "Vijay Election Affidavit: 'Jana Nayagan' star declares Rs 404cr movable assets; wife’s gold",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/thalapathy-vijays-net-worth-revealed-jana-nayagan-actor-declares-assets-of-rs-404-crore-a-bank-balance-of-rs-213-crore-and-luxury-cars/articleshow/129904210.cms",
                "i": null
            },
            {
                "h": "Dia Mirza's ethnic wear",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/dia-mirzas-ethnic-wear-is-a-captivating-display-of-timeless-elegance-and-grace/articleshow/114243360.cms",
                "i": null
            },
            {
                "h": "The Lost Bus‘The Lost Bus’ leaves you shaken not by special effects but by the thought of what people endured.Critic Rating4.0",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/movie-reviews/the-lost-bus/ottmoviereview/124273759.cms",
                "i": null
            },
            {
                "h": "Play DirtyA brutal, funny, and fitfully entertaining romp that never quite lives up to its promise—just about qualifying as an average, one-time watch.Critic Rating3.0",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/movie-reviews/play-dirty/ottmoviereview/124257535.cms",
                "i": null
            },
            {
                "h": "Best Bollywood Movies 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/top-rated-movies/hindi/best-movies/2026/2742919",
                "i": null
            },
            {
                "h": "Latest Kannada Movies",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/latest-new-movies/kannada-movies",
                "i": null
            },
            {
                "h": "Tamil Nadu: TVK chief Vijay booked for violating election rules day after entering polls",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/tamil-nadu-tvk-chief-vijay-booked-for-violating-election-rules-day-after-entering-polls/articleshow/129915104.cms",
                "i": null
            },
            {
                "h": "10 India-bound ships carrying energy cargo stuck in Persian Gulf",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/10-india-bound-ships-carrying-energy-cargo-stuck-in-persian-gulf/articleshow/129913720.cms",
                "i": null
            },
            {
                "h": "India sends 7,000 tonnes diesel to Bangladesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/india-sends-7000-tonnes-diesel-to-bangladesh/articleshow/129913706.cms",
                "i": null
            },
            {
                "h": "Energy imports from Africa are steadily on the rise as India diversifies to plug Hormuz gap",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/energy-imports-from-africa-are-steadily-on-the-rise-as-india-diversifies-to-plug-hormuz-gap/articleshow/129913689.cms",
                "i": null
            },
            {
                "h": "Big boost for maritime strength: Navy gets delivery of 2 warships, 1 survey vessel in one day",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/big-boost-for-maritime-strength-navy-gets-delivery-of-2-warships-1-survey-vessel-in-one-day/articleshow/129913631.cms",
                "i": null
            },
            {
                "h": "Chennai’s crucial constituencies: Will DMK’s governance translate to votes in the Tamil Nadu 2026 Assembly elections?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/chennais-crucial-constituencies-will-dmks-governance-translate-to-votes-in-the-tamil-nadu-2026-assembly-elections/photostory/129914364.cms",
                "i": null
            },
            {
                "h": "‘Dweep Shakti': Three services conduct amphibious assaults, maritime dominance ops",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/dweep-shakti-three-services-conduct-amphibious-assaults-maritime-dominance-ops/articleshow/129914097.cms",
                "i": null
            },
            {
                "h": "Indian killed in Kuwait desalination plant attack",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/indian-killed-in-kuwait-desalination-plant-attack/articleshow/129913740.cms",
                "i": null
            },
            {
                "h": "Supreme Court junks retrial order in 2007 murder case, says procedural lapse can’t nullify 17-year trial",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/supreme-court-junks-retrial-order-in-2007-murder-case-says-procedural-lapse-cant-nullify-17-year-trial/articleshow/129913582.cms",
                "i": null
            },
            {
                "h": "Urea output drops to 18L tonnes from 24L due to West Asia conflict",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/urea-output-drops-to-18l-tonnes-from-24l-due-to-west-asia-conflict/articleshow/129913561.cms",
                "i": null
            },
            {
                "h": "Former PM Indira Gandhi's killer’s kin ran global drug cartel to fund Khalistan terror",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/former-pm-indira-gandhis-killers-kin-ran-global-drug-cartel-to-fund-khalistan-terror/articleshow/129913517.cms",
                "i": null
            },
            {
                "h": "AIIMS Delhi trained nurse Nisha Mehta appointed as Nepal health minister",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/aiims-delhi-trained-nurse-nisha-mehta-appointed-as-nepal-health-minister/articleshow/129913372.cms",
                "i": null
            },
            {
                "h": "LiveRajasthan class 12 board result out; check details",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-result-2026-live-updates-official-website-link-bser-rajeduboard-rajasthan-gov-steps-to-check-marksheet-arts-science-commerce-stream/liveblog/129894300.cms",
                "i": null
            },
            {
                "h": "Russian photographer’s ‘pink elephant’ shoot in Jaipur sparks animal safety concern",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/jaipur/viral-photo-shoot-of-pink-jumbo-in-jaipur-sparks-animal-safety-concern/articleshow/129910754.cms",
                "i": null
            },
            {
                "h": "Radio-collared tiger killed as it brought its trackers close to illegal opium field in Madhya Pradesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bhopal/tiger-killed-by-opium-cultivators-to-keep-forest-patrol-teams-away-finds-probe/articleshow/129907588.cms",
                "i": null
            },
            {
                "h": "Tenant and landlord’s clash over rent turns violent in Bengaluru",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/tenant-and-landlords-clash-over-rent-turns-violent-in-bengaluru/articleshow/129907590.cms",
                "i": null
            },
            {
                "h": "LPG crisis: Just bread & fruits at old age home in Delhi, but whose fault is it?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/inmates-get-only-bread-fruits-as-old-age-home-runs-out-of-gas-but-whose-fault-is-it/articleshow/129908925.cms",
                "i": null
            },
            {
                "h": "Visakhapatnam house horror: Affair disclosure threat behind murder, say police",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/visakhapatnam/visakhapatnam-house-horror-affair-disclosure-threatbehind-murder-say-police/articleshow/129913813.cms",
                "i": null
            },
            {
                "h": "2 women, 2 kids go missing on Bengaluru-Delhi train; husband seeks help",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/family-travelling-to-delhi-from-bengaluru-on-train-goes-missing/articleshow/129885030.cms",
                "i": null
            },
            {
                "h": "‘Kalkaji temple among targets’: LeT man Shabbir Ahmed Lone’s arrest exposes Kolkata base set up for Delhi attacks",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/let-commander-shabbir-ahmed-lone-arrested/articleshow/129909943.cms",
                "i": null
            },
            {
                "h": "3 Bengaluru cops suspended for switching off body cams, collecting money from motorists",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/three-bengaluru-cops-suspended-for-switching-off-cams-collecting-money-from-motorists/articleshow/129910468.cms",
                "i": null
            },
            {
                "h": "05:57Stunning prediction! 'Shreyas Iyer can captain India to a World Cup win'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/shreyas-iyer-can-captain-india-to-a-world-cup-win-stunning-prediction-on-iyer-after-asia-cup-snub/articleshow/123525465.cms",
                "i": null
            },
            {
                "h": "From Clarke to Yuvraj: Cricketers who battled cancer with courage",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/from-michael-clarke-to-yuvraj-singh-cricketers-who-battled-cancer-with-courage/articleshow/123544122.cms",
                "i": null
            },
            {
                "h": "201 wickets, one favourite: Tendulkar's pick will surprise you",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sachin-tendulkars-pick-will-surprise-you-201-international-wickets-one-favourite/articleshow/123530492.cms",
                "i": null
            },
            {
                "h": "Asia Cup 2025: Indian-origin Jatinder Singh to led Oman",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/asia-cup/asia-cup-2025-indian-origin-jatinder-singh-to-led-oman/articleshow/123519899.cms",
                "i": null
            },
            {
                "h": "Diamond League Final: Neeraj Chopra's event preview, time and live telecast in India",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/more-sports/athletics/diamond-league-final-neeraj-chopras-event-preview-time-and-live-telecast-in-india/articleshow/123543024.cms",
                "i": null
            },
            {
                "h": "FIDE WC in India: PM Modi says 'Chess is gaining popularity among our youth'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/chess/fide-world-cup-2025-in-india-pm-narendra-modi-says-chess-is-gaining-popularity-among-our-youth/articleshow/123532712.cms",
                "i": null
            },
            {
                "h": "16:15Gully To Glory: Ramandeep Singh's journey from Chandigarh to Team India via KKR",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/sports/cricket/gully-to-glory-ep-1-ramandeep-singhs-journey-from-chandigarh-to-team-india-via-kkr/videoshow/119947551.cms",
                "i": null
            },
            {
                "h": "10:19Jos Buttler Exclusive Interview: I owe Jayawardene for letting me open in T20",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/sports/cricket/jos-buttler-exclusive-interview-i-owe-jayawardene-for-letting-me-open-in-t20/videoshow/119984908.cms",
                "i": null
            },
            {
                "h": "'We can't forget Pahalgam': Sehwag under fire for promoting IND vs PAK",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/asia-cup/we-cant-forget-pahalgam-virender-sehwag-under-fire-for-promoting-india-vs-pakistan-asia-cup-clash/articleshow/123545990.cms",
                "i": null
            },
            {
                "h": "Sehwag junior arrives! Aaryavir Sehwag smashes boundaries for fun",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sehwag-junior-arrives-aaryavir-sehwag-smashes-boundaries-for-fun/articleshow/123547571.cms",
                "i": null
            },
            {
                "h": "'Two reasons': Why was Dhoni promoted over Yuvraj? Sachin breaks silence",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sachin-tendulkar-breaks-silence-on-promoting-ms-dhoni-over-yuvraj-singh/articleshow/123503518.cms",
                "i": null
            },
            {
                "h": "Hanuma Vihari joins Tripura after leaving Andhra Pradesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/fresh-challenge-hanuma-vihari-joins-tripura-after-leaving-andhra-pradesh/articleshow/123529151.cms",
                "i": null
            },
            {
                "h": "'I have to go back again ... ': Rohit Sharma opens up",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/i-have-to-go-back-again-rohit-sharma-opens-up-leaves-fans-emotional/articleshow/123507252.cms",
                "i": null
            },
            {
                "h": "'GSL not in competition with other T20 leagues but a partnership': Guyana President",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/gsl-not-in-competition-with-other-t20-leagues-but-a-partnership-guyana-president/articleshow/123525632.cms",
                "i": null
            },
            {
                "h": "Sarfaraz on fire! Back-to-back tons send strong message to selectors",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sarfaraz-khan-on-fire-back-to-back-tons-send-strong-message-to-selectors-ahead-of-windies-tests/articleshow/123523814.cms",
                "i": null
            },
            {
                "h": "KCL thriller: Samson smashes century, but Muhammad steals show – Watch",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/kcl-thriller-sanju-samson-smashes-century-but-muhammad-ashik-steals-the-show-with-last-ball-six-watch/articleshow/123492813.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/travis-kelce-makes-bold-money-move-to-close-the-gap-with-taylor-swifts-massive-net-worth/articleshow/129910948.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/shirtless-joe-burrow-spotted-with-girlfriend-olivia-ponton-in-bikini-at-la-pool-party-shutting-down-breakup-rumors/articleshow/129911041.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/travis-kelce-reportedly-had-a-reason-for-ditching-taylor-swift-as-she-stepped-out-alone-before-their-big-day/articleshow/129911050.cms",
                "i": null
            },
            {
                "h": "Astronaut Shubhanshu Shukla revisits NDA, surprises Hunter Squadron Cadets with push-ups",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/astronaut-shubhanshu-shukla-revisits-nda-surprises-hunter-squadron-cadets-with-push-ups/articleshow/129916261.cms",
                "i": null
            },
            {
                "h": "Not Kashmir! Pune wakes up to ‘snowfall’ scenes as hailstorm blankets Hinjewadi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/not-kashmir-pune-wakes-up-to-snowfall-scenes-as-hailstorm-blankets-hinjewadi/articleshow/129914943.cms",
                "i": null
            },
            {
                "h": "Happy Mahavir Jayanti 2026: 30+ Messages, Images, WhatsApp Messages, Wishes, Status, Quotes, GIF Pics, Photos, Greetings, Wallpapers",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/happy-mahavir-jayanti-2026-30-messages-images-whatsapp-messages-wishes-status-quotes-gif-pics-photos-greetings-wallpapers/articleshow/129906603.cms",
                "i": null
            },
            {
                "h": "Meet the mango master Shri Kishan Suman: The genius farmer behind the unusual ‘Sadabahar’ mango that blooms 3 times a year",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/meet-the-mango-master-shri-kishan-suman-the-genius-farmer-behind-the-unusual-sadabahar-mango-that-blooms-3-times-a-year/articleshow/129899583.cms",
                "i": null
            },
            {
                "h": "‘He ate’, ‘he’s cooked’, ‘NPC behaviour’: The new language taking over your feed in 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/he-ate-hes-cooked-npc-behaviour-the-new-language-taking-over-your-feed-in-2026/articleshow/129901978.cms",
                "i": null
            },
            {
                "h": "5 Indian airports so stunning they feel like destinations themselves",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/5-indian-airports-so-stunning-they-feel-like-destinations-themselves/articleshow/129909898.cms",
                "i": null
            },
            {
                "h": "Love Horoscope Today, March 31, 2026: What the stars say about your love life",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/love-horoscope-today-march-31-2026-what-the-stars-say-about-your-love-life/articleshow/129902965.cms",
                "i": null
            },
            {
                "h": "Sagittarius Daily Horoscope: Faith boosts love and work; start plans with a cash buffer",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/sagittarius-horoscope-today-march-31-2026-lucky-day-for-love-life/articleshow/129879121.cms",
                "i": null
            },
            {
                "h": "Scorpio Daily Guidance: Horoscope urges emotional balance and wise decisions; limit speculation",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/scorpio-horoscope-today-march-31-2026-dont-make-big-promises-today/articleshow/129879031.cms",
                "i": null
            },
            {
                "h": "Daily Libra Horoscope: Focus on one sensible investment; avoid overwork and impulse buys",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/libra-horoscope-today-march-31-2026-set-strict-limits-on-risky-spending/articleshow/129879033.cms",
                "i": null
            },
            {
                "h": "Leo Horoscope Guidance: Stars boost family bonding and finances; protect your eyes today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/leo-horoscope-today-march-31-2026-singles-may-attract-attention-through-speech-and-humour-at-the-gathering/articleshow/129878930.cms",
                "i": null
            },
            {
                "h": "March 31, 2026 Forecast: Virgo faces mood dips, work delays; Moon mantra calms anxiety",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/virgo-horoscope-today-march-31-2026-saturn-asks-for-patience-not-perfection/articleshow/129878933.cms",
                "i": null
            },
            {
                "h": "Daily Pisces Horoscope: Hidden tensions surround you; protect privacy and health today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/pisces-horoscope-today-march-31-2026-dont-share-your-thoughts-and-strategy-with-anybody/articleshow/129879172.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026: Date, time, history, celebration and significance",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/religion/festivals/mahavir-jayanti-2026-date-time-history-celebration-and-significance/articleshow/129895975.cms",
                "i": null
            },
            {
                "h": "Aquarius Horoscope Today, March 31, 2026: Young couples may get a long awaited chance to meet",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/aquarius-horoscope-today-march-31-2026-young-couples-may-get-a-long-awaited-chance-to-meet/articleshow/129879167.cms",
                "i": null
            },
            {
                "h": "Daily Capricorn Horoscope: Saturn tests mood and patience; drive slow, avoid arguments",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/capricorn-horoscope-today-march-31-2026-difference-of-views-with-spouse-can-turn-into-an-argument/articleshow/129879116.cms",
                "i": null
            },
            {
                "h": "Daily Gemini Horoscope: Manage work stress and restless mind; skip street food today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/gemini-horoscope-today-march-31-2026-students-should-break-study-into-small-blocks/articleshow/129877678.cms",
                "i": null
            },
            {
                "h": "Daily Cancer Horoscope: Manage stress and money with care; focus on one brave decision",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/cancer-horoscope-today-march-31-2026-a-simple-youve-got-this-message-changes-your-mood/articleshow/129877682.cms",
                "i": null
            },
            {
                "h": "Aries Horoscope: Strong focus steers love and work; Saturn warns on greed",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/aries-horoscope-today-march-31-2026-health-stays-sound-and-your-energy-feels-clean/articleshow/129877518.cms",
                "i": null
            },
            {
                "h": "March 31, 2026 Taurus Forecast: Family support boosts home changes; set a firm spending cap",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/taurus-horoscope-today-march-31-2026-youll-feel-pulled-towards-improving-your-space/articleshow/129877521.cms",
                "i": null
            },
            {
                "h": "President Donald J. Trump International Airport: Florida's Palm Beach airport to get new name",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/president-donald-j-trump-international-airport-floridas-palm-beach-airport-to-get-new-name/articleshow/129915584.cms",
                "i": null
            },
            {
                "h": "Pete Hegseth’s broker explored investment in defence firms before Iran attack: Report",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/hegseths-broker-explored-investment-in-defence-firms-before-iran-attack-report/articleshow/129913681.cms",
                "i": null
            },
            {
                "h": "Michigan synagogue shooter Ayman Mohamad Ghazali was inspired by Iran-backed Hezbollah, FBI says",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/michigan-synagogue-shooter-ayman-mohamad-ghazali-was-inspired-by-hezbollah-fbi-says/articleshow/129911020.cms",
                "i": null
            },
            {
                "h": "H-1B lottery results: 6 reasons why selected candidates can still be rejected. How many H-1B chances does one get?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/h-1b-lottery-results-6-reasons-why-selected-candidates-can-still-be-rejected-how-many-h-1b-chances-does-one-get/articleshow/129910974.cms",
                "i": null
            },
            {
                "h": "Apache helicopters seen flying near Kid Rock’s home, US army launches probe",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/apache-helicopters-seen-flying-near-kid-rocks-home-us-army-launches-probe/articleshow/129910631.cms",
                "i": null
            },
            {
                "h": "'I grew up in a family of two': Usha Vance on deciding to go for a fourth child",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/i-grew-up-in-a-family-of-two-usha-vance-on-deciding-to-go-for-a-fourth-child/articleshow/129910593.cms",
                "i": null
            },
            {
                "h": "Willing to end war without re-opening Hormuz, Donald Trump tells aides as Iran refuses to budge",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/willing-to-end-war-without-re-opening-hormuz-donald-trump-tells-aides-as-iran-refuses-to-budge/articleshow/129915322.cms",
                "i": null
            },
            {
                "h": "White House ballroom project to sit atop underground military complex",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/white-house-ballroom-project-to-sit-atop-underground-military-complex/articleshow/129914310.cms",
                "i": null
            },
            {
                "h": "'Fabricated': Pentagon rejects report that Pete Hegseth attempted defence investments before US-Israel attacked Iran",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/fabricated-pentagon-rejects-report-that-pete-hegseth-attempted-defence-investments-before-us-israel-attacked-iran/articleshow/129914507.cms",
                "i": null
            },
            {
                "h": "A 35-year-old ‘crypto bro’ helped Pakistan win over Trump’s world",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/a-35-year-old-crypto-bro-helped-pakistan-win-over-trumps-world/articleshow/129914154.cms",
                "i": null
            },
            {
                "h": "Airtel’s data centre arm Nxtra raises $1bn",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/airtels-data-centre-arm-nxtra-raises-1bn/articleshow/129914200.cms",
                "i": null
            },
            {
                "h": "E-commerce turns deal breaker at WTO meet",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/e-commerce-turns-deal-breaker-at-wto-meet/articleshow/129914117.cms",
                "i": null
            },
            {
                "h": "10-year gilt yield tops 7 per cent, hits 20-month high",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/10-year-gilt-yield-tops-7-per-cent-hits-20-month-high/articleshow/129914076.cms",
                "i": null
            },
            {
                "h": "Volatile ride for stocks, bullion sees big bets",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/volatile-ride-for-stocks-bullion-sees-big-bets/articleshow/129914024.cms",
                "i": null
            },
            {
                "h": "India plays for global glory as companies back the game",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/india-plays-for-global-glory-as-companies-back-the-game/articleshow/129913988.cms",
                "i": null
            },
            {
                "h": "Bank holiday March 31: Are banks open or closed today for Mahavir Jayanti? Check state-wise list",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/bank-holiday-march-31-are-banks-open-or-closed-today-for-mahavir-jayanti-check-state-wise-list/articleshow/129915443.cms",
                "i": null
            },
            {
                "h": "Stock market holiday today: Are BSE, NSE closed for trading on March 31, 2026?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/stock-market-holiday-today-are-bse-nse-closed-for-trading-on-march-31-2026-shri-mahavir-jayanti/articleshow/129914802.cms",
                "i": null
            },
            {
                "h": "Oil prices today: Crude jumps after war disrupts supply routes, global shortage fear looms",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/oil-prices-today-31-march-2026-crude-jumps-after-war-disrupts-supply-routes-global-shortage-fear-looms/articleshow/129914341.cms",
                "i": null
            },
            {
                "h": "Industrial output grows 5.2 per cent as manufacturing rebounds",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/industrial-output-grows-5-2-per-cent-as-manufacturing-rebounds/articleshow/129914248.cms",
                "i": null
            },
            {
                "h": "Govt gives 30-day relief to gems, jewellery exporters amid Middle East disruptions; shipment delays prompt easing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/govt-gives-30-day-relief-to-gems-jewellery-exporters-amid-middle-east-disruptions-shipment-delays-prompt-easing/articleshow/129907547.cms",
                "i": null
            },
            {
                "h": "PNGRB notifies Ombudsman mechanism to strengthen consumer grievance redressal",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/pngrb-notifies-ombudsman-mechanism-to-strengthen-consumer-grievance-redressal/articleshow/129907114.cms",
                "i": null
            },
            {
                "h": "Fed chair Jerome Powell says US can look past oil shock; flags risk if inflation expectations shift",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/fed-chair-jerome-powell-says-us-can-look-past-oil-shock-flags-risk-if-inflation-expectations-shift/articleshow/129907169.cms",
                "i": null
            },
            {
                "h": "Rupee tumbles 9.88% in FY26, worst annual fall in 14 years - what lies ahead?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/rupee-tumbles-9-88-in-fy26-worst-annual-fall-in-14-years-what-lies-ahead/articleshow/129906881.cms",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/banking/axis-bank",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/topic/Employment-Provident-Fund-Organisation",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/topic/GST-bill",
                "i": null
            },
            {
                "h": "8What happens when you eat eggs daily for 14 days",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/what-happens-when-you-eat-eggs-daily-for-14-days/photostory/129914991.cms",
                "i": null
            },
            {
                "h": "87 traditional cooling alternatives to coffee for your summer morning routine",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/7-traditional-cooling-alternatives-to-coffee-for-your-summer-morning-routine/photostory/129909333.cms",
                "i": null
            },
            {
                "h": "9World Idli Day 2026: 8 traditional varieties of South Indian idlis that are perfect for breakfast",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/world-idli-day-2026-8-traditional-varieties-of-south-indian-idlis-that-are-perfect-for-breakfast/photostory/129902618.cms",
                "i": null
            },
            {
                "h": "How did astronauts bake a cake in space with just 4 simple ingredients? Shubham Shukla reveals the secret",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/how-did-astronauts-bake-a-cake-in-space-with-just-4-simple-ingredients-shubham-shukla-reveals-the-secret/articleshow/129899912.cms",
                "i": null
            },
            {
                "h": "10Why this food is called 'poor man's protein' and 9 ways to consume it in summer months",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/why-this-food-is-called-poor-mans-protein-and-9-ways-to-consume-it-in-summer-months/photostory/129898318.cms",
                "i": null
            },
            {
                "h": "6Why Sadhguru recommends only 2 meals a day and no snacking in between",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/why-sadhguru-recommends-only-2-meals-a-day-and-no-snacking-in-between/photostory/129896773.cms",
                "i": null
            },
            {
                "h": "Shocking Epstein Files leak: Modeling executive's 40-yr secret brought her down",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/buzz/shocking-epstein-files-leak-how-a-top-modeling-executives-40-year-secret-finally-brought-her-down/articleshow/129915676.cms",
                "i": null
            },
            {
                "h": "Is Kriti Sanon channelling her ‘Cocktail’ era already?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/celeb-style/is-kriti-sanon-channelling-her-cocktail-era-already-this-nensi-dojaka-bold-cutout-gown-look-says-yes/articleshow/129906082.cms",
                "i": null
            },
            {
                "h": "A look at Mohammed Siraj’s girlfriend Mahira Sharma & her style",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/web-stories/who-is-mohammed-sirajs-girlfriend-mahira-sharma-inside-her-fashion-forward-wardrobe/photostory/129905119.cms",
                "i": null
            },
            {
                "h": "6Most people get this wrong about BP checks: Here’s what a doctor says",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/high-bp-most-people-get-this-wrong-about-bp-checks-heres-what-a-doctor-says/photostory/129765662.cms",
                "i": null
            },
            {
                "h": "Craving sugar all the time? What your body may be lacking and simple ways to regain balance",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/craving-sugar-all-the-time-what-your-body-may-be-lacking-and-simple-ways-to-regain-balance/articleshow/129738282.cms",
                "i": null
            },
            {
                "h": "Why your eyes feel tired even without much screen time: Hidden causes and ways to reduce strain",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/why-your-eyes-feel-tired-even-without-much-screen-time-hidden-causes-and-ways-to-reduce-strain/photostory/129738595.cms",
                "i": null
            },
            {
                "h": "5Beautiful and inspiring Sheikhas of the UAE: Trailblazers redefining royalty",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/beautiful-and-inspiring-sheikhas-of-the-uae-trailblazers-redefining-royalty/photostory/129906521.cms",
                "i": null
            },
            {
                "h": "IPL 2026: When 15-year-old Vaibhav Suryavanshi touched MS Dhoni's feet— The heartwarming nod to Hindu tradition",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/ipl-2026-when-15-year-old-vaibhav-suryavanshi-touched-ms-dhonis-feet-the-heartwarming-nod-to-hindu-tradition/articleshow/129906084.cms",
                "i": null
            },
            {
                "h": "Life lessons from Rachel Green",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/6-things-friends-rachel-green-taught-us-about-love-and-life/articleshow/129903706.cms",
                "i": null
            },
            {
                "h": "What is 'Shepu?' The humble herb that could be the secret to stronger hair",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/what-is-shepu-the-humble-herb-that-could-be-the-secret-to-stronger-hair/articleshow/129906934.cms",
                "i": null
            },
            {
                "h": "5 summer juices for naturally glowing skin that actually work",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/5-summer-juices-for-naturally-glowing-skin-that-actually-work/photostory/129903570.cms",
                "i": null
            },
            {
                "h": "How to make the viral 7-day olive oil and lemon shot for inflammatory acne: Recipe, benefits, and more",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/how-to-make-the-viral-7-day-olive-oil-and-lemon-shot-for-inflammatory-acne-recipe-benefits-and-more/photostory/129900240.cms",
                "i": null
            },
            {
                "h": "Curiosity corner for kids: How old is the Earth?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/curiosity-corner-for-kids-how-old-is-the-earth/articleshow/129915340.cms",
                "i": null
            },
            {
                "h": "Inside Arjun Rampal’s life as a father of four: Parenting lessons for modern parents",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/inside-arjun-rampals-life-as-a-father-of-four-parenting-lessons-for-modern-parents/articleshow/129897174.cms",
                "i": null
            },
            {
                "h": "Doctor explains ‘nursemaid’s elbow’ in viral reel; parents urged to avoid pulling kids’ arms",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/doctor-explains-nursemaids-elbow-in-viral-reel-parents-urged-to-avoid-pulling-kids-arms/articleshow/129894977.cms",
                "i": null
            },
            {
                "h": "Quote of the day by Helen Keller: “Your success and happiness lies in you. Resolve to keep happy, and your joy and you shall…”",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/quote-of-the-day-by-helen-keller-your-success-and-happiness-lies-in-you-resolve-to-keep-happy-and-your-joy-and-you-shall/articleshow/129899038.cms",
                "i": null
            },
            {
                "h": "Quote of the day by H. G. Wells: “The only true measure of success is the ratio between what we might…”",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/quote-of-the-day-by-h-g-wells-the-only-true-measure-of-success-is-the-ratio-between-what-we-might/articleshow/129860155.cms",
                "i": null
            },
            {
                "h": "Word of the Day: Gossamer",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/word-of-the-day-gossamer/articleshow/129858836.cms",
                "i": null
            },
            {
                "h": "32:03Exclusive: Author Amish on writing 'The Chola Tigers', lessons from India’s forgotten heroes, and more",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/books/exclusive-author-amish-on-writing-the-chola-tigers-lessons-from-indias-forgotten-heroes-and-more/videoshow/125152704.cms",
                "i": null
            },
            {
                "h": "Senior Living in India-- Myths, Realities & the Future of Purposeful Ageing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/health-fitness/senior-living-in-india-myths-realities-the-future-of-purposeful-ageing/videoshow/123323888.cms",
                "i": null
            },
            {
                "h": "Life After 60: How To Redefine Life Post-Retirement",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/health-fitness/life-after-60-how-to-redefine-life-post-retirement/videoshow/123145868.cms",
                "i": null
            },
            {
                "h": "8How to start a kitchen garden in limited space",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-start-a-kitchen-garden-in-limited-space/photostory/129900479.cms",
                "i": null
            },
            {
                "h": "Quote of the day by Gaur Gopal Das: \"Feeling peaceful, happy and content is not about avoiding challenges in our life, but about how...\"",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/soul-search/quote-of-the-day-by-gaur-gopal-das-feeling-peaceful-happy-and-content-is-not-about-avoiding-challenges-in-our-life-but-about-how-/articleshow/129897457.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti WishesSrideviSmriti MandhanaAfrican IslandJuices For Skin",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/style-guide/sridevi-to-madhuri-dixit-decoding-the-appeal-of-the-sunset-hued-saree-and-who-truly-owned-it/photostory/129903140.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti WishesSrideviSmriti MandhanaAfrican IslandJuices For Skin",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/travel/destinations/this-island-nation-is-africas-best-kept-secretand-hardly-anyone-is-visiting/photostory/129903497.cms",
                "i": null
            },
            {
                "h": "9Gold prices dip: 5 must-buy gold jewellery items for brides of 2026",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/fashion/jewellery/gold-prices-dip-5-must-buy-gold-jewellery-items-for-brides-of-2026/photostory/129896751.cms",
                "i": null
            },
            {
                "h": "9What is DHT Hair Loss and how to know if you are suffering from it",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/beauty/what-is-dht-hair-loss-and-how-to-know-if-you-are-suffering-from-it/photostory/129895931.cms",
                "i": null
            },
            {
                "h": "5Madhuri Dixit woos Banaras in a royal purple saree",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/fashion/celeb-style/banaras-wasnt-ready-madhuri-dixit-steals-the-spotlight-in-a-royal-purple-saree-at-jewellery-store-launch/photostory/129894386.cms",
                "i": null
            },
            {
                "h": "65 Brain-boosting games for kids in this holiday",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/parenting/moments/5-brain-boosting-games-for-kids-in-this-holiday/photostory/129877342.cms",
                "i": null
            },
            {
                "h": "8Baby names inspired by success and leadership",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/parenting/moments/baby-names-inspired-by-success-and-leadership/photostory/129878039.cms",
                "i": null
            },
            {
                "h": "4Could your daily coffee be affecting your skin more than you think?",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/beauty/could-your-daily-coffee-be-affecting-your-skin-more-than-you-think/photostory/129890558.cms",
                "i": null
            },
            {
                "h": "US proposes sharp hike in H-1B, PERM wage thresholds; may adversely impact entry-level hiring",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/us-proposes-sharp-hike-in-h-1b-perm-wage-thresholds-may-adversely-impact-entry-level-hiring/articleshow/129861634.cms",
                "i": null
            },
            {
                "h": "'Obnoxious India-India chant': Professor says felt embarrassed as 'Delhi bros' created ruckus at Iguaçu Falls",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/obnoxious-india-india-chant-professor-says-felt-embarrassed-as-delhi-bros-created-ruckus-at-iguau-falls/articleshow/129721146.cms",
                "i": null
            },
            {
                "h": "US lawmakers move to spare H-1B healthcare workers from $100K entry-fee",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/us-lawmakers-move-to-spare-h-1b-healthcare-workers-from-100k-entry-fee-bill-gains-bipartisan-backing/articleshow/129676107.cms",
                "i": null
            },
            {
                "h": "Indian origin Sital Singh gets 4 years in US for $9.3 million elder fraud scheme",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-sital-singh-gets-4-years-in-us-for-9-3-million-elder-fraud-scheme-court-ordered-him-to-pay-6-6-million-in-restitution/articleshow/129677955.cms",
                "i": null
            },
            {
                "h": "Indian killed in sudden highway shooting in Canada: Pick-up truck stopped, man inside opened fire",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/rest-of-world/indian-man-killed-in-sudden-highway-shooting-in-canada-pick-up-truck-stopped-man-inside-opened-fire/articleshow/129665533.cms",
                "i": null
            },
            {
                "h": "Indians are buying Irish homes: Amazon techie says quality of life improved after leaving India, Internet reacts",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/indians-are-buying-irish-homes-amazon-techie-says-quality-of-life-improved-after-leaving-india-internet-reacts/articleshow/129641641.cms",
                "i": null
            },
            {
                "h": "US expands social media vetting to more visa categories; move may have limited impact on Indians",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/us-expands-social-media-vetting-to-more-visa-categories-move-may-have-limited-impact-on-indians/articleshow/129819030.cms",
                "i": null
            },
            {
                "h": "Indian-origin man in US steals $1 million in loan fraud, buys land in Fresno with pandemic relief money",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-man-in-us-steals-1-million-in-loan-fraud-buys-land-in-fresno-with-pandemic-relief-money/articleshow/129802267.cms",
                "i": null
            },
            {
                "h": "Indian-origin liquor store owner Kulvir Brar faces 39 charges in US; offered underage girls drugs for sex",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-liquor-store-owner-kulvir-brar-faces-39-charges-in-us-offered-underage-girls-drugs-for-sex/articleshow/129777273.cms",
                "i": null
            },
            {
                "h": "We have beautiful eyes, we don't claim Kash Patel as our own: Indian-origin surgeon trolls FBI chief in viral video",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/we-have-beautiful-eyes-we-dont-claim-kash-patel-as-our-own-indian-origin-surgeon-trolls-fbi-chief-in-viral-video/articleshow/129733985.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/gaming/pubg-blindspot-shut-down-today-march-30-2026-krafton-ends-game-after-under-2-months-of-early-access-run/articleshow/129897175.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/nvidia-ceo-jensen-huang-who-has-60-direct-reportees-says-i-manage-mostly-engineers-with-expertise-in-/articleshow/129854333.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/google-cofounder-sergey-brin-to-employees-at-town-hall-this-year-a-big-role-will-be-played-by-/articleshow/129891289.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/ross-nordeen-last-of-the-11-who-cofounded-xai-alongside-elon-musk-has-reportedly-left/articleshow/129868464.cms",
                "i": null
            },
            {
                "h": "CSK vs RR Highlights",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/csk-vs-rr-today-ipl-2026-match-live-score-chennai-super-kings-vs-rajasthan-royals-scorecard-player-to-watch-playing-11-ms-dhoni-sanju-samson-guwahati-aca-stadium/liveblog/129898482.cms",
                "i": null
            },
            {
                "h": "Yesterday Match Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/yesterday-match-result-vaibhav-sooryavanshi-lights-up-ipl-as-rr-crush-csk/articleshow/129914616.cms",
                "i": null
            },
            {
                "h": "Hardik Pandya Girlfriend",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/agastya-are-you-ok-hardik-pandyas-girlfriend-mahieka-sharma-snaps-at-paps-watch/articleshow/129914765.cms",
                "i": null
            },
            {
                "h": "How to check RBSE 12th Result on Digilocker",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-how-to-check-scorecards-on-digilocker-and-umang-app/articleshow/129914606.cms",
                "i": null
            },
            {
                "h": "How to check Rajasthan 12th Result by Roll Number",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-how-to-check-scorecards-by-roll-numbers-on-toi-portal/articleshow/129914915.cms",
                "i": null
            },
            {
                "h": "Rajasthan Board Science Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-science-result-2026-students-to-check-results-online-at-rajeduboard-rajasthan-gov-in/articleshow/129915002.cms",
                "i": null
            },
            {
                "h": "Where to Check Rajasthan Class 12 result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-result-2026-when-and-where-to-check-rajasthan-board-class-12-results-online-with-official-link-details/articleshow/129904325.cms",
                "i": null
            },
            {
                "h": "RBSE Commerce Result 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-commerce-result-2026-around-80000-students-await-scores/articleshow/129914864.cms",
                "i": null
            },
            {
                "h": "RBSE Rajasthan Board 12th Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/results/board-exam-results/rbse-rajasthan-board-12th-result/109063206",
                "i": null
            },
            {
                "h": "Karnataka 1st PUC Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/karnataka-1st-puc-results-2026-declared-at-kseab-karnataka-gov-in-kseab-releases-marks-memo-via-official-portal/articleshow/129916454.cms",
                "i": null
            },
            {
                "h": "Terms of Use and Grievance Redressal Policy",
                "d": null,
                "l": "https://www.indiatimes.com/termsandcondition",
                "i": null
            },
            {
                "h": "Hanuman Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/religion/festivals/hanuman-jayanti-2026-when-is-hanuman-jayanti-on-april-1-or-2-know-correct-date-shubh-muhurat-and-significance/articleshow/129891923.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/mahavir-jayanti-2026-when-is-mahavir-jayanti-know-the-correct-date-trayodashi-tithi-history-and-significance/articleshow/129895327.cms",
                "i": null
            },
            {
                "h": "Ghost Taxi Drivers China",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/how-ghost-taxi-drivers-in-china-tricked-customers-into-paying-without-rides/articleshow/129884105.cms",
                "i": null
            },
            {
                "h": "Rahul Arunoday Banerjee Death",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/bengali/movies/news/rahul-arunoday-banerjee-passes-away-after-drowning-during-shoot-in-digha/articleshow/129882154.cms",
                "i": null
            },
            {
                "h": "Successful People Quote",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/bill-gates-to-elon-musk-5-famous-quotes-on-how-to-achieve-success/photostory/129891550.cms",
                "i": null
            },
            {
                "h": "Snake Hole vs Rodent Hole",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-differentiate-between-a-snake-hole-and-a-rodent-hole-in-your-garden/articleshow/129791583.cms",
                "i": null
            },
            {
                "h": "Panchhi 2 Movie Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/punjabi/movie-reviews/panchhi-2/ottmoviereview/129806905.cms",
                "i": null
            },
            {
                "h": "Ustaad Bhagat Singh Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/telugu/movies/box-office/ustaad-bhagat-singh-box-office-collection-day-12-pawan-kalyan-sreleela-raashii-khanna-starrer-crashes-on-second-monday-earns-just-rs-35-lakh-amid-dhurandhar-the-revenge-wave/articleshow/129914809.cms",
                "i": null
            },
            {
                "h": "Strawberries Growing Tips",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-grow-strawberries-in-balcony-garden/photostory/129402715.cms",
                "i": null
            },
            {
                "h": "Without Electricity Refrigerator",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/how-a-village-potter-invented-a-refrigerator-that-works-without-electricity-what-makes-it-so-cool/articleshow/129876645.cms",
                "i": null
            },
            {
                "h": "Dhurandhar 2 Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/box-office/dhurandhar-2-the-revenge-box-office-collection-day-12-live-ranveer-singh-rakesh-bedi-sanjay-dutt-arjun-rampal-film-smashes-dhurandhar-1-lifetime-record-eyes-rs-1000-crore-india-net/articleshow/129893741.cms",
                "i": null
            },
            {
                "h": "Kaattaan Season 1 Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/reviews/tamil/kaattaan/kaattaan-season-1/seasonreview/129770978.cms",
                "i": null
            },
            {
                "h": "Late Bloomer Season 1 Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/reviews/english/late-bloomer/season-1/seasonreview/129794551.cms",
                "i": null
            },
            {
                "h": "Aadu 3 Box Office Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/aadu-3-box-office-collection-day-12-jayasuryas-film-hits-rs-109-cr-worldwide-india-net-crosses-rs-43-cr/articleshow/129889483.cms",
                "i": null
            },
            {
                "h": "Today Gold Rate in Chennai",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/gold-rates-today/gold-price-in-chennai",
                "i": null
            },
            {
                "h": "Maharashtra Public Holidays 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/public-holidays/maharashtra",
                "i": null
            },
            {
                "h": "Basketball Zero Codes",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/gaming/basketball-zero-codes-march-2026-free-lucky-spins-money-and-steps-to-redeem-in-roblox/articleshow/129802738.cms",
                "i": null
            },
            {
                "h": "CSK IPL 2026 Full Schedule",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/brock-purdy-contract-details-breakdown-in-2026-how-much-the-49ers-quarterback-earns/articleshow/129909853.cms",
                "i": null
            },
            {
                "h": "CM Nitish Kumar Resigns",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/nitish-to-resign-as-mlc-today-race-for-cm-post-on/articleshow/129889206.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/mahavir-jayanti-2026-will-schools-remain-closed-on-march-31-in-your-state/articleshow/129899176.cms",
                "i": null
            },
            {
                "h": "Electronic Price Increase",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/phones-tvs-acs-indias-electronics-are-quietly-getting-a-lot-more-expensive/articleshow/129894628.cms",
                "i": null
            },
            {
                "h": "Anthropic Goes Viral",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/as-openai-goes-to-washington-anthropic-goes-viral-how-the-pentagon-feud-fueled-growth-for-claude/articleshow/129897781.cms",
                "i": null
            },
            {
                "h": "How to watch ICC T20 World Cup 2026 in USA",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/how-to-watch-t20-world-cup-online/watch-t20-world-cup-live-in-usa/127620514",
                "i": null
            },
            {
                "h": "Gold Rate Today Delhi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/gold-rates-today/gold-price-in-delhi",
                "i": null
            },
            {
                "h": "Virat Kohli IPL Stats",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/player-stats/virat-kohli/3993",
                "i": null
            },
            {
                "h": "Hardik Pandya IPL Stats",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/player-stats/hardik-pandya/63751",
                "i": null
            },
            {
                "h": "Public Holidays April",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/public-holidays/april",
                "i": null
            },
            {
                "h": "'Sonia, Rahul's Communist Advisors': Kangana Ranaut Launches Attack On Congress, Lauds PM Modi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/news/sonia-rahuls-communist-advisors-kangana-ranaut-launches-attack-on-congress-lauds-pm-modi/videoshow/129914885.cms",
                "i": null
            },
            {
                "h": "Apple releases iOS 26.5 beta 1 with Maps ads groundwork, RCS encryption, but no Siri upgrade",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/apple-releases-ios-26-5-beta-1-with-maps-ads-groundwork-rcs-encryption-but-no-siri-upgrade/articleshow/129916349.cms",
                "i": null
            },
            {
                "h": "Samarth Jurel dismisses rumours of his participation in Traitors 2; says, ‘Main nahi hoon’",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/samarth-jurel-dismisses-rumours-of-his-participation-in-traitors-2-says-main-nahi-hoon/articleshow/129916328.cms",
                "i": null
            },
            {
                "h": "BFI and IABF clash over control of national boxing federation",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/boxing/bfi-and-iabf-clash-over-control-of-national-boxing-federation/articleshow/129916105.cms",
                "i": null
            },
            {
                "h": "Forget full renovation: Refresh your space with 5 budget-friendly home decor, interior design tips to boost productivity, mood and improve mental energy this spring",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/forget-full-renovation-refresh-your-space-with-5-budget-friendly-home-decor-interior-design-tips-to-boost-productivity-mood-and-improve-mental-energy-this-spring/articleshow/129914904.cms",
                "i": null
            },
            {
                "h": "RBSE Class 12th result 2026 released, official websites down: Here's how you can download the scorecards",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-released-official-websites-down-heres-how-you-can-download-the-scorecards/articleshow/129915980.cms",
                "i": null
            },
            {
                "h": "PBKS vs GT: In this run-fest, can bowlers claw back?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/pbks-vs-gt-in-this-run-fest-can-bowlers-claw-back/articleshow/129915804.cms",
                "i": null
            },
            {
                "h": "Bruce Springsteen kicks off tour with free livestream from Minneapolis - Here's all we know",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/music/news/bruce-springsteen-kicks-off-tour-with-free-livestream-from-minneapolis-heres-all-we-know/articleshow/129915774.cms",
                "i": null
            },
            {
                "h": "THAAD vs ballistic missiles: Inside the high-stakes US–Iran defence battle in the Middle East",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/defence/international/thaad-vs-ballistic-missiles-inside-the-high-stakes-usiran-defence-battle-in-the-middle-east/articleshow/129915346.cms",
                "i": null
            }
        ],
        "descImg": [],
        "descNoImg": [],
        "noDesc": [
            {
                "h": "'Ramayana': Ranbir Kapoor bowls audience over with 'Rama' first glimpse; fans say 'We are proud of you'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/ramayana-ranbir-kapoor-bowls-audience-over-with-rama-first-glimpse-fans-say-we-are-proud-of-you-watch/articleshow/129915525.cms",
                "i": "https://static.toiimg.com/thumb/129915525.jpg?photoid=129915525&imgsize=77798&width=220&resizemode=4"
            },
            {
                "h": "AstrologyNumerology horoscope today, March 31, 2026: What your name's first letter reveals today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/numerology-tarot/numerology-horoscope-today-march-31-2026-what-your-names-first-letter-reveals-today/articleshow/129903286.cms",
                "i": null
            },
            {
                "h": "EducationRBSE Class 12th results released: Direct link to download stream-wise scorecards here",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-results-released-direct-link-to-download-stream-wise-scorecards-here/articleshow/129916285.cms",
                "i": null
            },
            {
                "h": "AstrologyDaily Career Horoscope, March 31, 2026: Success, challenges, and breakthroughs; Know about your Career",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/daily-career-horoscope-march-31-2026-success-challenges-and-breakthroughs-know-about-your-career/articleshow/129902719.cms",
                "i": null
            },
            {
                "h": "CityKerala polls: Star performer vs storm trooper",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/kochi/kerala-polls-star-performer-vs-storm-trooper/articleshow/129915509.cms",
                "i": "https://static.toiimg.com/thumb/imgsize-379730,msid-129913801,width-600,resizemode-4,quality-80/129913801.jpg"
            },
            {
                "h": "IndiaLiveBreaking News Live March 31: Jammu-Srinagar National Highway blocked due to a landslide at Mehar area",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/india-international-breaking-news-march-31/liveblog/129914002.cms",
                "i": null
            },
            {
                "h": "Life StyleDubai Airports Update March 31: IndiGo, Air India continue operations; Qatar Airways, Lufthansa and other airlines also issue advisories",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/travel/news/dubai-airports-update-march-31-indigo-air-india-continue-operations-qatar-airways-lufthansa-and-other-airlines-also-issue-advisories/articleshow/129916267.cms",
                "i": null
            },
            {
                "h": "Life StyleInside Patanjali’s herbal research division: Documenting 50,000 medicinal plants for global Ayurveda",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/health-plus/inside-patanjalis-herbal-research-division-documenting-50000-medicinal-plants-for-global-ayurveda/articleshow/129859672.cms",
                "i": null
            },
            {
                "h": "EntertainmentTaylor Swift slapped with lawsuit over alleged trademark infringement for 'The Life of a Showgirl' album title",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/taylor-swift-slapped-with-lawsuit-over-alleged-trademark-infringement-for-the-life-of-a-showgirl-album-title/articleshow/129914575.cms",
                "i": null
            },
            {
                "h": "Sports'Two-year ban rok di': How Mohsin Naqvi saved Naseem Shah's career in last-minute call",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/two-year-ban-rok-di-how-mohsin-naqvi-saved-naseem-shahs-career-in-last-minute-call/articleshow/129915604.cms",
                "i": null
            },
            {
                "h": "BusinessAsian stocks today: Markets trail as Middle East conflict deepens; Nikkei drops 0.9%, MSCI Asia Pacific slips 0.5%",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/asian-stocks-today-markets-trail-as-middle-east-conflict-deepens-nikkei-drops-0-9-msci-asia-pacific-slips-0-5/articleshow/129914739.cms",
                "i": null
            },
            {
                "h": "SportsIPL Preview: India’s overlooked stars Gill, Iyer in focus as PBKS host GT",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/ipl-preview-indias-overlooked-stars-gill-iyer-in-focus-as-pbks-host-gt/articleshow/129915564.cms",
                "i": "https://static.toiimg.com/thumb/129896519.jpg?photoid=129896519&imgsize=22814&width=600&resizemode=4"
            },
            {
                "h": "SportsDisney reportedly interested in buying Fortnite creator Epic Games",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/esports/fortnite/disney-reportedly-interested-in-buying-fortnite-creator-epic-games/articleshow/129915799.cms",
                "i": null
            },
            {
                "h": "SportsSKY as impact sub just precautionary: MI coach Jayawardene",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/sky-as-impact-sub-just-precautionary-mi-coach-jayawardene/articleshow/129916521.cms",
                "i": null
            },
            {
                "h": "Videos 08:08 Iran War 'Nears' End? Trump Signals US May 'End Operation' Despite Hormuz Closure | Report",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/iran-war-nears-end-trump-signals-us-may-end-operation-despite-hormuz-closure-report/videoshow/129916585.cms",
                "i": null
            },
            {
                "h": "LiveTehran sees power outages after Israel missile attack; 3 Indonesian peacekeepers killed in Lebanon",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/middle-east/us-israel-iran-war-news-live-udates-middle-east-crisis-iran-drone-missile-attack-gulf-dubai-qatar-news-strait-of-hormuz-crude-oil-latest-news/liveblog/129896519.cms",
                "i": null
            },
            {
                "h": "Humans will land on the Moon after 50 years. How India made it happenHow Chandrayaan-1, fitted with a key Nasa instrument, helped revive crewed lunar programme",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/toi-plus/science/why-astronauts-are-heading-to-the-moon-after-50-yearsand-how-india-made-it-happen/articleshow/129894928.cms",
                "i": "https://static.toiimg.com/thumb/129894928.jpg?photoid=129894928&imgsize=135854&width=220&resizemode=4"
            },
            {
                "h": "Spine surgery to knee replacement: 90s are the new 70s in modern medicinePatients in their late 80s and 90s are increasingly undergoing complex surgeries once considered too risky for their age",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/toi-plus/health/why-more-indians-in-their-90s-are-opting-for-major-surgeries/articleshow/129898242.cms",
                "i": "https://static.toiimg.com/thumb/129898242.jpg?photoid=129898242&imgsize=2980904&width=220&resizemode=4"
            },
            {
                "h": "Burqa-clad Hindu woman stopped at Varanasi airport on way to marry Muslim man, court lets her go",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/varanasi/burqa-clad-hindu-woman-muslim-youth-held-at-airport/articleshow/129910153.cms",
                "i": "https://static.toiimg.com/thumb/129910153.jpg?photoid=129910153&imgsize=91238&width=220&resizemode=4"
            },
            {
                "h": "'PROOF OUT': Iran’s Relentless Strikes Wreck US Camp Buehring; Troop Hubs, Hangars Left In Ruins",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/proof-out-irans-relentless-strikes-wreck-us-camp-buehring-troop-hubs-hangars-left-in-ruins/videoshow/129915465.cms",
                "i": "https://static.toiimg.com/thumb/129915465.jpg?photoid=129915465&imgsize=641448&width=360&resizemode=4"
            },
            {
                "h": "11:43 Iran Strikes US-Linked Sites In Gulf; Claims 200+ Officers Were Inside Bahrain Meeting | Details",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/iran-strikes-us-linked-sites-in-gulf-claims-200-officers-were-inside-bahrain-meeting-details/videoshow/129914877.cms",
                "i": "https://static.toiimg.com/thumb/129914877.jpg?photoid=129914877&imgsize=485861&width=360&resizemode=4"
            },
            {
                "h": "08:19 ‘EXECUTION NEXT…’: Iran BUSTS US-Israeli Spy Network, Over 130 Nabbed In Sweeping Raid | Watch",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/execution-next-iran-busts-us-israeli-spy-network-over-130-nabbed-in-sweeping-raid-watch/videoshow/129913747.cms",
                "i": "https://static.toiimg.com/thumb/129913747.jpg?photoid=129913747&imgsize=97040&width=360&resizemode=4"
            },
            {
                "h": "08:00 Defiant Iran Snubs 'Talks' As Trump Vows To 'Blow Up' Power, Oil, Kharg If…",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/defiant-iran-snubs-talks-as-trump-vows-to-blow-up-power-oil-kharg-if/videoshow/129911069.cms",
                "i": "https://static.toiimg.com/thumb/129911069.jpg?photoid=129911069&imgsize=481969&width=360&resizemode=4"
            },
            {
                "h": "10:03 Nuclear Strike On Iran Loading? UN Insider Drops Bombshell War Plan, Quits",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/nuclear-strike-on-iran-loading-un-insider-drops-bombshell-war-plan-quits/videoshow/129911065.cms",
                "i": "https://static.toiimg.com/thumb/129911065.jpg?photoid=129911065&imgsize=583377&width=360&resizemode=4"
            },
            {
                "h": "14:31 Karoline Leavitt REVEALS Trump’s Huge War Plan For Iran ‘Invasion’ | ‘BOOTS ON THE GROUND…’",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/international/karoline-leavitt-reveals-trumps-huge-war-plan-for-iran-invasion-boots-on-the-ground/videoshow/129910807.cms",
                "i": "https://static.toiimg.com/thumb/129910807.jpg?photoid=129910807&imgsize=556647&width=360&resizemode=4"
            },
            {
                "h": "12th RBSE Result Time",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12-result-2026-date-and-time-confirmed-students-can-view-science-commerce-humanities-results-online/articleshow/129903977.cms",
                "i": null
            },
            {
                "h": "RBSE Result official Site",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-result-2026-official-and-unofficial-websites-to-check-rajasthan-board-class-12-scores-online/articleshow/129904478.cms",
                "i": "https://static.toiimg.com/photo/83033472.cms"
            },
            {
                "h": "A US warship heads toward the Middle East from Singapore with Marines",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/a-us-warship-heads-toward-the-middle-east-from-singapore-with-marines/articleshow/129636531.html",
                "i": null
            },
            {
                "h": "The Oscars after-party showcases bold, daring fashion statements by stars",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/the-oscars-after-party-showcases-bold-daring-fashion-statements-by-stars/articleshow/129636079.html",
                "i": null
            },
            {
                "h": "The US considers Iran troop deployment amid growing public resistance",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/the-us-considers-iran-troop-deployment-amid-growing-public-resistance/articleshow/129635906.html",
                "i": null
            },
            {
                "h": "Javier Bardem Oscars speech: Palestine freedom call sparks debate, best picture winner \"One Battle After Another\" criticized",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/javier-bardems-oscars-speech-on-palestine-ignites-controversy-over-best-picture-winner-one-battle-after-another/articleshow/129615477.html",
                "i": null
            },
            {
                "h": "97th Academy Awards: One Battle After Another wins best picture as full Oscar winners list highlights major triumphs across categories",
                "d": null,
                "l": "https://www.toiglobal.com/entertainment/97th-academy-awards-highlights-one-battle-after-another-takes-best-picture-emotional-tributes-and-historic-wins/articleshow/129615457.html",
                "i": null
            },
            {
                "h": "BBC seeks dismissal of $10 billion lawsuit filed by Donald Trump over edited documentary dispute",
                "d": null,
                "l": "https://www.toiglobal.com/usa-news/bbc-moves-to-dismiss-trumps-10-billion-lawsuit-over-controversial-documentary-editing/articleshow/129614799.html",
                "i": null
            },
            {
                "h": "‘Dhurandhar: The Revenge’ inches close to Rs 1,400 cr in 12 days",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/box-office/dhurandhar-the-revenge-box-office-collection-day-12-ranveer-singh-rakesh-bedi-sanjay-dutt-arjun-rampals-film-inches-close-to-rs-1400-crore-globally/articleshow/129913797.cms",
                "i": null
            },
            {
                "h": "‘Something Very Bad Is Going To Happen’ ending explained by creator",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/news/english/something-very-bad-is-going-to-happen-ending-explained-creator-haley-z-boston-reveals-the-greatest-sin/articleshow/129915705.cms",
                "i": null
            },
            {
                "h": "Danish reacts to CBFC trimming football scene in 'Dhurandhar'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/danish-pandor-aka-uzair-of-dhurandhar-the-revenge-reacts-to-cbfc-trimming-down-25-seconds-of-crucial-football-scene/articleshow/129915542.cms",
                "i": null
            },
            {
                "h": "Divya Hits Back At Prince: Reality star slams ‘2 peg’ jibe",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/divya-agarwal-hits-back-at-prince-narulas-2-peg-kum-lagao-remark-says-kisi-ke-baap-se-nahi-darti/articleshow/129913890.cms",
                "i": null
            },
            {
                "h": "Internet REACTS to Soundarya's dance at Honey Singh concert",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/netizens-slam-soundarya-sharmas-dance-moves-at-honey-singh-concert-in-mumbai-call-it-cringe-and-vulgar/articleshow/129915204.cms",
                "i": null
            },
            {
                "h": "Backstreet Boys release new song for 'Paw Patrol: The Dino Movie'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/music/news/paw-patrol-the-dino-movie-trailer-backstreet-boys-return-with-new-song-for-childrens-film/articleshow/129915217.cms",
                "i": null
            },
            {
                "h": "Russel Brand’s rape trial postponed to October",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/russell-brands-trial-postponed-new-date-set-for-october-this-year/articleshow/129914863.cms",
                "i": null
            },
            {
                "h": "Dakota Johnson on how she lost a role because of politeness",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/hollywood/news/dakota-johnson-admits-shaking-everyones-hand-cost-her-a-role-they-said-that-i-was-being-cocky/articleshow/129914498.cms",
                "i": null
            },
            {
                "h": "'Dhurandhar 2' actor Vivek Sinha DEFENDS playing hijacker",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/news/dhurandhar-the-revenge-actor-vivek-sinha-defends-playing-hijacker-and-his-dialogue-says-should-we-hire-a-real-terrorist/articleshow/129914209.cms",
                "i": null
            },
            {
                "h": "Gold prices dip: 5 must-buy gold jewellery items for brides of 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/jewellery/gold-prices-dip-5-must-buy-gold-jewellery-items-for-brides-of-2026/photostory/129896751.cms",
                "i": null
            },
            {
                "h": "Happy Mahavir Jayanti 2026: Best wishes, messages, quotes and images to share with your family and friends",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/happy-mahavir-jayanti-2026-best-wishes-messages-quotes-and-images-to-share-with-your-family-and-friends/articleshow/129904942.cms",
                "i": null
            },
            {
                "h": "Meet Palmer Luckey: He built a $2 billion company at 19, got ousted from Facebook, and returned with a defence empire that powers Pentagon",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/meet-palmer-luckey-he-built-a-2-billion-company-at-19-got-ousted-from-facebook-and-returned-with-a-defence-empire-that-powers-pentagon/articleshow/129907090.cms",
                "i": null
            },
            {
                "h": "Sunil recalls fan posing as brother to trespass his home during Ramayan",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/sunil-lahiri-recalls-fan-posing-as-brother-to-trespass-his-home-during-ramayan-days/articleshow/129907728.cms",
                "i": null
            },
            {
                "h": "Rajat Dalal’s Surprise Wedding: Chahat Pandey calls him Bhaiya",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/chahat-pandey-congratulates-bigg-boss-18-co-contestant-rajat-dalal-on-his-wedding-says-big-congratulations-to-you-and-bhabhi/articleshow/129906074.cms",
                "i": "https://static.toiimg.com/thumb/114243360.jpg?photoid=114243360&imgsize=31480&width=600&resizemode=4"
            },
            {
                "h": "Dipika, Shoaib host Dhurandhar singer Shahzad Ali",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/dipika-kakar-and-shoaib-ibrahim-host-dhurandhar-singer-shahzad-ali-he-performs-karvaan-for-them/articleshow/129903351.cms",
                "i": null
            },
            {
                "h": "AR Murugadoss faces allegations over Sivakarthikeyan's 'Madharaasi' budget",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/ar-murugadoss-faces-allegations-over-sivakarthikeyans-madharaasi-budget-producer-demands-rs-10-crore-compensation-from-the-director/articleshow/129898950.cms",
                "i": null
            },
            {
                "h": "Vijay Election Affidavit: 'Jana Nayagan' star declares Rs 404cr movable assets; wife’s gold",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/tamil/movies/news/thalapathy-vijays-net-worth-revealed-jana-nayagan-actor-declares-assets-of-rs-404-crore-a-bank-balance-of-rs-213-crore-and-luxury-cars/articleshow/129904210.cms",
                "i": null
            },
            {
                "h": "Dia Mirza's ethnic wear",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/dia-mirzas-ethnic-wear-is-a-captivating-display-of-timeless-elegance-and-grace/articleshow/114243360.cms",
                "i": null
            },
            {
                "h": "Sonakshi-Zaheer's adorable pics",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/sonakshi-and-zaheer-dazzle-in-matching-red-outfits-perfectly-coordinating-their-festive-look/articleshow/113655480.cms",
                "i": "https://static.toiimg.com/thumb/113655480.jpg?photoid=113655480&imgsize=33114&width=600&resizemode=4"
            },
            {
                "h": "Amyra Dastur's golden glamour",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/amyra-dasturs-golden-off-shoulder-dress-is-a-fashion-polices-delight-see-pics/articleshow/113627162.cms",
                "i": "https://static.toiimg.com/thumb/113627162.jpg?photoid=113627162&imgsize=20568&width=600&resizemode=4"
            },
            {
                "h": "Tamannaah's animal print outfit",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/tamannaah-bhatia-turns-heads-in-bold-animal-print-and-furry-ensemble-see-pics/articleshow/113484820.cms",
                "i": "https://static.toiimg.com/thumb/113484820.jpg?photoid=113484820&imgsize=51992&width=600&resizemode=4"
            },
            {
                "h": "Madhuri's white Patola saree",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/in-pics-madhuri-dixits-unmissable-elegance-shines-in-a-white-patola-saree/articleshow/113385665.cms",
                "i": "https://static.toiimg.com/thumb/113385665.jpg?photoid=113385665&imgsize=25122&width=600&resizemode=4"
            },
            {
                "h": "Sanya redefines power dressing",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/sanya-malhotra-redefines-power-dressing-with-her-bold-and-chic-style/articleshow/113286980.cms",
                "i": "https://static.toiimg.com/thumb/113286980.jpg?photoid=113286980&imgsize=10796&width=600&resizemode=4"
            },
            {
                "h": "B-Town divas welcome Bappa in style",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/from-kareena-kapoor-to-ananya-panday-bollywood-divas-welcome-bappa-in-style/articleshow/113189471.cms",
                "i": "https://static.toiimg.com/thumb/113189471.jpg?photoid=113189471&imgsize=40996&width=600&resizemode=4"
            },
            {
                "h": "Urmila Matondkar the timeless beauty",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/in-pics-urmila-matondkar-is-the-ultimate-fashion-diva-with-timeless-beauty/articleshow/113020243.cms",
                "i": "https://static.toiimg.com/thumb/113020243.jpg?photoid=113020243&imgsize=24916&width=600&resizemode=4"
            },
            {
                "h": "Ananya Panday's style file",
                "d": null,
                "l": "https://photogallery.indiatimes.com/celebs/bollywood/ananya-pandays-style-the-versatile-journey-down-fashions-many-roads/articleshow/112898574.cms",
                "i": "https://static.toiimg.com/thumb/112898574.jpg?photoid=112898574&imgsize=16574&width=600&resizemode=4"
            },
            {
                "h": "Sunny Sanskari Ki Tulsi Kumari",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/movie-reviews/sunny-sanskari-ki-tulsi-kumari/movie-review/124270424.cms",
                "i": "https://static.toiimg.com/thumb/47529300.jpg?photoid=47529300&imgsize=11111111&resizemode=4"
            },
            {
                "h": "The Lost Bus‘The Lost Bus’ leaves you shaken not by special effects but by the thought of what people endured.Critic Rating4.0",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/movie-reviews/the-lost-bus/ottmoviereview/124273759.cms",
                "i": null
            },
            {
                "h": "Play DirtyA brutal, funny, and fitfully entertaining romp that never quite lives up to its promise—just about qualifying as an average, one-time watch.Critic Rating3.0",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/movie-reviews/play-dirty/ottmoviereview/124257535.cms",
                "i": null
            },
            {
                "h": "Best Bollywood Movies 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/top-rated-movies/hindi/best-movies/2026/2742919",
                "i": null
            },
            {
                "h": "Malayalam Movies 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/top-rated-movies/malayalam/best-movies/2026/12198692",
                "i": "https://static.toiimg.com/thumb/129916585.jpg?photoid=129916585&imgsize=129916585&width=600&resizemode=4"
            },
            {
                "h": "Latest Kannada Movies",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/latest-new-movies/kannada-movies",
                "i": null
            },
            {
                "h": "Tamil Nadu: TVK chief Vijay booked for violating election rules day after entering polls",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/tamil-nadu-tvk-chief-vijay-booked-for-violating-election-rules-day-after-entering-polls/articleshow/129915104.cms",
                "i": null
            },
            {
                "h": "10 India-bound ships carrying energy cargo stuck in Persian Gulf",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/10-india-bound-ships-carrying-energy-cargo-stuck-in-persian-gulf/articleshow/129913720.cms",
                "i": null
            },
            {
                "h": "India sends 7,000 tonnes diesel to Bangladesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/india-sends-7000-tonnes-diesel-to-bangladesh/articleshow/129913706.cms",
                "i": null
            },
            {
                "h": "Energy imports from Africa are steadily on the rise as India diversifies to plug Hormuz gap",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/energy-imports-from-africa-are-steadily-on-the-rise-as-india-diversifies-to-plug-hormuz-gap/articleshow/129913689.cms",
                "i": null
            },
            {
                "h": "Big boost for maritime strength: Navy gets delivery of 2 warships, 1 survey vessel in one day",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/big-boost-for-maritime-strength-navy-gets-delivery-of-2-warships-1-survey-vessel-in-one-day/articleshow/129913631.cms",
                "i": null
            },
            {
                "h": "Chennai’s crucial constituencies: Will DMK’s governance translate to votes in the Tamil Nadu 2026 Assembly elections?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/chennais-crucial-constituencies-will-dmks-governance-translate-to-votes-in-the-tamil-nadu-2026-assembly-elections/photostory/129914364.cms",
                "i": null
            },
            {
                "h": "‘Dweep Shakti': Three services conduct amphibious assaults, maritime dominance ops",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/dweep-shakti-three-services-conduct-amphibious-assaults-maritime-dominance-ops/articleshow/129914097.cms",
                "i": null
            },
            {
                "h": "Indian killed in Kuwait desalination plant attack",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/indian-killed-in-kuwait-desalination-plant-attack/articleshow/129913740.cms",
                "i": null
            },
            {
                "h": "Supreme Court junks retrial order in 2007 murder case, says procedural lapse can’t nullify 17-year trial",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/supreme-court-junks-retrial-order-in-2007-murder-case-says-procedural-lapse-cant-nullify-17-year-trial/articleshow/129913582.cms",
                "i": null
            },
            {
                "h": "Urea output drops to 18L tonnes from 24L due to West Asia conflict",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/urea-output-drops-to-18l-tonnes-from-24l-due-to-west-asia-conflict/articleshow/129913561.cms",
                "i": null
            },
            {
                "h": "Former PM Indira Gandhi's killer’s kin ran global drug cartel to fund Khalistan terror",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/former-pm-indira-gandhis-killers-kin-ran-global-drug-cartel-to-fund-khalistan-terror/articleshow/129913517.cms",
                "i": null
            },
            {
                "h": "AIIMS Delhi trained nurse Nisha Mehta appointed as Nepal health minister",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/aiims-delhi-trained-nurse-nisha-mehta-appointed-as-nepal-health-minister/articleshow/129913372.cms",
                "i": null
            },
            {
                "h": "LiveRajasthan class 12 board result out; check details",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-result-2026-live-updates-official-website-link-bser-rajeduboard-rajasthan-gov-steps-to-check-marksheet-arts-science-commerce-stream/liveblog/129894300.cms",
                "i": null
            },
            {
                "h": "Russian photographer’s ‘pink elephant’ shoot in Jaipur sparks animal safety concern",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/jaipur/viral-photo-shoot-of-pink-jumbo-in-jaipur-sparks-animal-safety-concern/articleshow/129910754.cms",
                "i": null
            },
            {
                "h": "Radio-collared tiger killed as it brought its trackers close to illegal opium field in Madhya Pradesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bhopal/tiger-killed-by-opium-cultivators-to-keep-forest-patrol-teams-away-finds-probe/articleshow/129907588.cms",
                "i": null
            },
            {
                "h": "Tenant and landlord’s clash over rent turns violent in Bengaluru",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/tenant-and-landlords-clash-over-rent-turns-violent-in-bengaluru/articleshow/129907590.cms",
                "i": null
            },
            {
                "h": "LPG crisis: Just bread & fruits at old age home in Delhi, but whose fault is it?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/inmates-get-only-bread-fruits-as-old-age-home-runs-out-of-gas-but-whose-fault-is-it/articleshow/129908925.cms",
                "i": null
            },
            {
                "h": "Visakhapatnam house horror: Affair disclosure threat behind murder, say police",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/visakhapatnam/visakhapatnam-house-horror-affair-disclosure-threatbehind-murder-say-police/articleshow/129913813.cms",
                "i": null
            },
            {
                "h": "2 women, 2 kids go missing on Bengaluru-Delhi train; husband seeks help",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/family-travelling-to-delhi-from-bengaluru-on-train-goes-missing/articleshow/129885030.cms",
                "i": null
            },
            {
                "h": "‘Kalkaji temple among targets’: LeT man Shabbir Ahmed Lone’s arrest exposes Kolkata base set up for Delhi attacks",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/let-commander-shabbir-ahmed-lone-arrested/articleshow/129909943.cms",
                "i": null
            },
            {
                "h": "3 Bengaluru cops suspended for switching off body cams, collecting money from motorists",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/bengaluru/three-bengaluru-cops-suspended-for-switching-off-cams-collecting-money-from-motorists/articleshow/129910468.cms",
                "i": null
            },
            {
                "h": "05:57Stunning prediction! 'Shreyas Iyer can captain India to a World Cup win'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/shreyas-iyer-can-captain-india-to-a-world-cup-win-stunning-prediction-on-iyer-after-asia-cup-snub/articleshow/123525465.cms",
                "i": null
            },
            {
                "h": "From Clarke to Yuvraj: Cricketers who battled cancer with courage",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/from-michael-clarke-to-yuvraj-singh-cricketers-who-battled-cancer-with-courage/articleshow/123544122.cms",
                "i": null
            },
            {
                "h": "201 wickets, one favourite: Tendulkar's pick will surprise you",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sachin-tendulkars-pick-will-surprise-you-201-international-wickets-one-favourite/articleshow/123530492.cms",
                "i": null
            },
            {
                "h": "Asia Cup 2025: Indian-origin Jatinder Singh to led Oman",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/asia-cup/asia-cup-2025-indian-origin-jatinder-singh-to-led-oman/articleshow/123519899.cms",
                "i": null
            },
            {
                "h": "Diamond League Final: Neeraj Chopra's event preview, time and live telecast in India",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/more-sports/athletics/diamond-league-final-neeraj-chopras-event-preview-time-and-live-telecast-in-india/articleshow/123543024.cms",
                "i": null
            },
            {
                "h": "FIDE WC in India: PM Modi says 'Chess is gaining popularity among our youth'",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/chess/fide-world-cup-2025-in-india-pm-narendra-modi-says-chess-is-gaining-popularity-among-our-youth/articleshow/123532712.cms",
                "i": null
            },
            {
                "h": "16:15Gully To Glory: Ramandeep Singh's journey from Chandigarh to Team India via KKR",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/sports/cricket/gully-to-glory-ep-1-ramandeep-singhs-journey-from-chandigarh-to-team-india-via-kkr/videoshow/119947551.cms",
                "i": null
            },
            {
                "h": "10:19Jos Buttler Exclusive Interview: I owe Jayawardene for letting me open in T20",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/sports/cricket/jos-buttler-exclusive-interview-i-owe-jayawardene-for-letting-me-open-in-t20/videoshow/119984908.cms",
                "i": null
            },
            {
                "h": "'We can't forget Pahalgam': Sehwag under fire for promoting IND vs PAK",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/asia-cup/we-cant-forget-pahalgam-virender-sehwag-under-fire-for-promoting-india-vs-pakistan-asia-cup-clash/articleshow/123545990.cms",
                "i": null
            },
            {
                "h": "Sehwag junior arrives! Aaryavir Sehwag smashes boundaries for fun",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sehwag-junior-arrives-aaryavir-sehwag-smashes-boundaries-for-fun/articleshow/123547571.cms",
                "i": null
            },
            {
                "h": "'Two reasons': Why was Dhoni promoted over Yuvraj? Sachin breaks silence",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sachin-tendulkar-breaks-silence-on-promoting-ms-dhoni-over-yuvraj-singh/articleshow/123503518.cms",
                "i": null
            },
            {
                "h": "Hanuma Vihari joins Tripura after leaving Andhra Pradesh",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/fresh-challenge-hanuma-vihari-joins-tripura-after-leaving-andhra-pradesh/articleshow/123529151.cms",
                "i": null
            },
            {
                "h": "'I have to go back again ... ': Rohit Sharma opens up",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/i-have-to-go-back-again-rohit-sharma-opens-up-leaves-fans-emotional/articleshow/123507252.cms",
                "i": null
            },
            {
                "h": "'GSL not in competition with other T20 leagues but a partnership': Guyana President",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/gsl-not-in-competition-with-other-t20-leagues-but-a-partnership-guyana-president/articleshow/123525632.cms",
                "i": null
            },
            {
                "h": "Sarfaraz on fire! Back-to-back tons send strong message to selectors",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/sarfaraz-khan-on-fire-back-to-back-tons-send-strong-message-to-selectors-ahead-of-windies-tests/articleshow/123523814.cms",
                "i": null
            },
            {
                "h": "KCL thriller: Samson smashes century, but Muhammad steals show – Watch",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/news/kcl-thriller-sanju-samson-smashes-century-but-muhammad-ashik-steals-the-show-with-last-ball-six-watch/articleshow/123492813.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/travis-kelce-makes-bold-money-move-to-close-the-gap-with-taylor-swifts-massive-net-worth/articleshow/129910948.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/shirtless-joe-burrow-spotted-with-girlfriend-olivia-ponton-in-bikini-at-la-pool-party-shutting-down-breakup-rumors/articleshow/129911041.cms",
                "i": null
            },
            {
                "h": "Taylor SwiftJoe BurrowSerena WilliamsTravis KelceTristan Thompson",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/travis-kelce-reportedly-had-a-reason-for-ditching-taylor-swift-as-she-stepped-out-alone-before-their-big-day/articleshow/129911050.cms",
                "i": null
            },
            {
                "h": "Astronaut Shubhanshu Shukla revisits NDA, surprises Hunter Squadron Cadets with push-ups",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/astronaut-shubhanshu-shukla-revisits-nda-surprises-hunter-squadron-cadets-with-push-ups/articleshow/129916261.cms",
                "i": null
            },
            {
                "h": "Not Kashmir! Pune wakes up to ‘snowfall’ scenes as hailstorm blankets Hinjewadi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/not-kashmir-pune-wakes-up-to-snowfall-scenes-as-hailstorm-blankets-hinjewadi/articleshow/129914943.cms",
                "i": null
            },
            {
                "h": "Happy Mahavir Jayanti 2026: 30+ Messages, Images, WhatsApp Messages, Wishes, Status, Quotes, GIF Pics, Photos, Greetings, Wallpapers",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/happy-mahavir-jayanti-2026-30-messages-images-whatsapp-messages-wishes-status-quotes-gif-pics-photos-greetings-wallpapers/articleshow/129906603.cms",
                "i": null
            },
            {
                "h": "Meet the mango master Shri Kishan Suman: The genius farmer behind the unusual ‘Sadabahar’ mango that blooms 3 times a year",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/meet-the-mango-master-shri-kishan-suman-the-genius-farmer-behind-the-unusual-sadabahar-mango-that-blooms-3-times-a-year/articleshow/129899583.cms",
                "i": null
            },
            {
                "h": "‘He ate’, ‘he’s cooked’, ‘NPC behaviour’: The new language taking over your feed in 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/he-ate-hes-cooked-npc-behaviour-the-new-language-taking-over-your-feed-in-2026/articleshow/129901978.cms",
                "i": null
            },
            {
                "h": "5 Indian airports so stunning they feel like destinations themselves",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/5-indian-airports-so-stunning-they-feel-like-destinations-themselves/articleshow/129909898.cms",
                "i": null
            },
            {
                "h": "Love Horoscope Today, March 31, 2026: What the stars say about your love life",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/love-horoscope-today-march-31-2026-what-the-stars-say-about-your-love-life/articleshow/129902965.cms",
                "i": null
            },
            {
                "h": "Sagittarius Daily Horoscope: Faith boosts love and work; start plans with a cash buffer",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/sagittarius-horoscope-today-march-31-2026-lucky-day-for-love-life/articleshow/129879121.cms",
                "i": null
            },
            {
                "h": "Scorpio Daily Guidance: Horoscope urges emotional balance and wise decisions; limit speculation",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/scorpio-horoscope-today-march-31-2026-dont-make-big-promises-today/articleshow/129879031.cms",
                "i": null
            },
            {
                "h": "Daily Libra Horoscope: Focus on one sensible investment; avoid overwork and impulse buys",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/libra-horoscope-today-march-31-2026-set-strict-limits-on-risky-spending/articleshow/129879033.cms",
                "i": null
            },
            {
                "h": "Leo Horoscope Guidance: Stars boost family bonding and finances; protect your eyes today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/leo-horoscope-today-march-31-2026-singles-may-attract-attention-through-speech-and-humour-at-the-gathering/articleshow/129878930.cms",
                "i": null
            },
            {
                "h": "March 31, 2026 Forecast: Virgo faces mood dips, work delays; Moon mantra calms anxiety",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/virgo-horoscope-today-march-31-2026-saturn-asks-for-patience-not-perfection/articleshow/129878933.cms",
                "i": null
            },
            {
                "h": "Daily Pisces Horoscope: Hidden tensions surround you; protect privacy and health today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/pisces-horoscope-today-march-31-2026-dont-share-your-thoughts-and-strategy-with-anybody/articleshow/129879172.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026: Date, time, history, celebration and significance",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/religion/festivals/mahavir-jayanti-2026-date-time-history-celebration-and-significance/articleshow/129895975.cms",
                "i": null
            },
            {
                "h": "Aquarius Horoscope Today, March 31, 2026: Young couples may get a long awaited chance to meet",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/aquarius-horoscope-today-march-31-2026-young-couples-may-get-a-long-awaited-chance-to-meet/articleshow/129879167.cms",
                "i": null
            },
            {
                "h": "Daily Capricorn Horoscope: Saturn tests mood and patience; drive slow, avoid arguments",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/capricorn-horoscope-today-march-31-2026-difference-of-views-with-spouse-can-turn-into-an-argument/articleshow/129879116.cms",
                "i": null
            },
            {
                "h": "Daily Gemini Horoscope: Manage work stress and restless mind; skip street food today",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/gemini-horoscope-today-march-31-2026-students-should-break-study-into-small-blocks/articleshow/129877678.cms",
                "i": null
            },
            {
                "h": "Daily Cancer Horoscope: Manage stress and money with care; focus on one brave decision",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/cancer-horoscope-today-march-31-2026-a-simple-youve-got-this-message-changes-your-mood/articleshow/129877682.cms",
                "i": null
            },
            {
                "h": "Aries Horoscope: Strong focus steers love and work; Saturn warns on greed",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/aries-horoscope-today-march-31-2026-health-stays-sound-and-your-energy-feels-clean/articleshow/129877518.cms",
                "i": null
            },
            {
                "h": "March 31, 2026 Taurus Forecast: Family support boosts home changes; set a firm spending cap",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/astrology/horoscope/taurus-horoscope-today-march-31-2026-youll-feel-pulled-towards-improving-your-space/articleshow/129877521.cms",
                "i": null
            },
            {
                "h": "President Donald J. Trump International Airport: Florida's Palm Beach airport to get new name",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/president-donald-j-trump-international-airport-floridas-palm-beach-airport-to-get-new-name/articleshow/129915584.cms",
                "i": null
            },
            {
                "h": "Pete Hegseth’s broker explored investment in defence firms before Iran attack: Report",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/hegseths-broker-explored-investment-in-defence-firms-before-iran-attack-report/articleshow/129913681.cms",
                "i": null
            },
            {
                "h": "Michigan synagogue shooter Ayman Mohamad Ghazali was inspired by Iran-backed Hezbollah, FBI says",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/michigan-synagogue-shooter-ayman-mohamad-ghazali-was-inspired-by-hezbollah-fbi-says/articleshow/129911020.cms",
                "i": null
            },
            {
                "h": "H-1B lottery results: 6 reasons why selected candidates can still be rejected. How many H-1B chances does one get?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/h-1b-lottery-results-6-reasons-why-selected-candidates-can-still-be-rejected-how-many-h-1b-chances-does-one-get/articleshow/129910974.cms",
                "i": null
            },
            {
                "h": "Apache helicopters seen flying near Kid Rock’s home, US army launches probe",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/apache-helicopters-seen-flying-near-kid-rocks-home-us-army-launches-probe/articleshow/129910631.cms",
                "i": null
            },
            {
                "h": "'I grew up in a family of two': Usha Vance on deciding to go for a fourth child",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/i-grew-up-in-a-family-of-two-usha-vance-on-deciding-to-go-for-a-fourth-child/articleshow/129910593.cms",
                "i": null
            },
            {
                "h": "Willing to end war without re-opening Hormuz, Donald Trump tells aides as Iran refuses to budge",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/willing-to-end-war-without-re-opening-hormuz-donald-trump-tells-aides-as-iran-refuses-to-budge/articleshow/129915322.cms",
                "i": null
            },
            {
                "h": "White House ballroom project to sit atop underground military complex",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/white-house-ballroom-project-to-sit-atop-underground-military-complex/articleshow/129914310.cms",
                "i": null
            },
            {
                "h": "'Fabricated': Pentagon rejects report that Pete Hegseth attempted defence investments before US-Israel attacked Iran",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/fabricated-pentagon-rejects-report-that-pete-hegseth-attempted-defence-investments-before-us-israel-attacked-iran/articleshow/129914507.cms",
                "i": null
            },
            {
                "h": "A 35-year-old ‘crypto bro’ helped Pakistan win over Trump’s world",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/a-35-year-old-crypto-bro-helped-pakistan-win-over-trumps-world/articleshow/129914154.cms",
                "i": null
            },
            {
                "h": "Airtel’s data centre arm Nxtra raises $1bn",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/airtels-data-centre-arm-nxtra-raises-1bn/articleshow/129914200.cms",
                "i": null
            },
            {
                "h": "E-commerce turns deal breaker at WTO meet",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/e-commerce-turns-deal-breaker-at-wto-meet/articleshow/129914117.cms",
                "i": null
            },
            {
                "h": "10-year gilt yield tops 7 per cent, hits 20-month high",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/10-year-gilt-yield-tops-7-per-cent-hits-20-month-high/articleshow/129914076.cms",
                "i": null
            },
            {
                "h": "Volatile ride for stocks, bullion sees big bets",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/volatile-ride-for-stocks-bullion-sees-big-bets/articleshow/129914024.cms",
                "i": null
            },
            {
                "h": "India plays for global glory as companies back the game",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/india-plays-for-global-glory-as-companies-back-the-game/articleshow/129913988.cms",
                "i": null
            },
            {
                "h": "Bank holiday March 31: Are banks open or closed today for Mahavir Jayanti? Check state-wise list",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/bank-holiday-march-31-are-banks-open-or-closed-today-for-mahavir-jayanti-check-state-wise-list/articleshow/129915443.cms",
                "i": null
            },
            {
                "h": "Stock market holiday today: Are BSE, NSE closed for trading on March 31, 2026?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/stock-market-holiday-today-are-bse-nse-closed-for-trading-on-march-31-2026-shri-mahavir-jayanti/articleshow/129914802.cms",
                "i": null
            },
            {
                "h": "Oil prices today: Crude jumps after war disrupts supply routes, global shortage fear looms",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/oil-prices-today-31-march-2026-crude-jumps-after-war-disrupts-supply-routes-global-shortage-fear-looms/articleshow/129914341.cms",
                "i": null
            },
            {
                "h": "Industrial output grows 5.2 per cent as manufacturing rebounds",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/industrial-output-grows-5-2-per-cent-as-manufacturing-rebounds/articleshow/129914248.cms",
                "i": null
            },
            {
                "h": "Govt gives 30-day relief to gems, jewellery exporters amid Middle East disruptions; shipment delays prompt easing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/govt-gives-30-day-relief-to-gems-jewellery-exporters-amid-middle-east-disruptions-shipment-delays-prompt-easing/articleshow/129907547.cms",
                "i": null
            },
            {
                "h": "PNGRB notifies Ombudsman mechanism to strengthen consumer grievance redressal",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/pngrb-notifies-ombudsman-mechanism-to-strengthen-consumer-grievance-redressal/articleshow/129907114.cms",
                "i": null
            },
            {
                "h": "Fed chair Jerome Powell says US can look past oil shock; flags risk if inflation expectations shift",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/fed-chair-jerome-powell-says-us-can-look-past-oil-shock-flags-risk-if-inflation-expectations-shift/articleshow/129907169.cms",
                "i": null
            },
            {
                "h": "Rupee tumbles 9.88% in FY26, worst annual fall in 14 years - what lies ahead?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/india-business/rupee-tumbles-9-88-in-fy26-worst-annual-fall-in-14-years-what-lies-ahead/articleshow/129906881.cms",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/banking/axis-bank",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/topic/Employment-Provident-Fund-Organisation",
                "i": null
            },
            {
                "h": "Axis BankProvident FundIncome Tax SlabsGSTFixed Deposit rates",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/topic/GST-bill",
                "i": null
            },
            {
                "h": "8What happens when you eat eggs daily for 14 days",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/what-happens-when-you-eat-eggs-daily-for-14-days/photostory/129914991.cms",
                "i": null
            },
            {
                "h": "87 traditional cooling alternatives to coffee for your summer morning routine",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/7-traditional-cooling-alternatives-to-coffee-for-your-summer-morning-routine/photostory/129909333.cms",
                "i": null
            },
            {
                "h": "9World Idli Day 2026: 8 traditional varieties of South Indian idlis that are perfect for breakfast",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/world-idli-day-2026-8-traditional-varieties-of-south-indian-idlis-that-are-perfect-for-breakfast/photostory/129902618.cms",
                "i": null
            },
            {
                "h": "How did astronauts bake a cake in space with just 4 simple ingredients? Shubham Shukla reveals the secret",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/how-did-astronauts-bake-a-cake-in-space-with-just-4-simple-ingredients-shubham-shukla-reveals-the-secret/articleshow/129899912.cms",
                "i": null
            },
            {
                "h": "10Why this food is called 'poor man's protein' and 9 ways to consume it in summer months",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/why-this-food-is-called-poor-mans-protein-and-9-ways-to-consume-it-in-summer-months/photostory/129898318.cms",
                "i": null
            },
            {
                "h": "6Why Sadhguru recommends only 2 meals a day and no snacking in between",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/why-sadhguru-recommends-only-2-meals-a-day-and-no-snacking-in-between/photostory/129896773.cms",
                "i": null
            },
            {
                "h": "Shocking Epstein Files leak: Modeling executive's 40-yr secret brought her down",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/buzz/shocking-epstein-files-leak-how-a-top-modeling-executives-40-year-secret-finally-brought-her-down/articleshow/129915676.cms",
                "i": null
            },
            {
                "h": "Is Kriti Sanon channelling her ‘Cocktail’ era already?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/celeb-style/is-kriti-sanon-channelling-her-cocktail-era-already-this-nensi-dojaka-bold-cutout-gown-look-says-yes/articleshow/129906082.cms",
                "i": null
            },
            {
                "h": "A look at Mohammed Siraj’s girlfriend Mahira Sharma & her style",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/web-stories/who-is-mohammed-sirajs-girlfriend-mahira-sharma-inside-her-fashion-forward-wardrobe/photostory/129905119.cms",
                "i": null
            },
            {
                "h": "6Most people get this wrong about BP checks: Here’s what a doctor says",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/high-bp-most-people-get-this-wrong-about-bp-checks-heres-what-a-doctor-says/photostory/129765662.cms",
                "i": null
            },
            {
                "h": "Craving sugar all the time? What your body may be lacking and simple ways to regain balance",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/craving-sugar-all-the-time-what-your-body-may-be-lacking-and-simple-ways-to-regain-balance/articleshow/129738282.cms",
                "i": null
            },
            {
                "h": "Why your eyes feel tired even without much screen time: Hidden causes and ways to reduce strain",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/health/why-your-eyes-feel-tired-even-without-much-screen-time-hidden-causes-and-ways-to-reduce-strain/photostory/129738595.cms",
                "i": null
            },
            {
                "h": "5Beautiful and inspiring Sheikhas of the UAE: Trailblazers redefining royalty",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/beautiful-and-inspiring-sheikhas-of-the-uae-trailblazers-redefining-royalty/photostory/129906521.cms",
                "i": null
            },
            {
                "h": "IPL 2026: When 15-year-old Vaibhav Suryavanshi touched MS Dhoni's feet— The heartwarming nod to Hindu tradition",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/ipl-2026-when-15-year-old-vaibhav-suryavanshi-touched-ms-dhonis-feet-the-heartwarming-nod-to-hindu-tradition/articleshow/129906084.cms",
                "i": null
            },
            {
                "h": "Life lessons from Rachel Green",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/6-things-friends-rachel-green-taught-us-about-love-and-life/articleshow/129903706.cms",
                "i": null
            },
            {
                "h": "What is 'Shepu?' The humble herb that could be the secret to stronger hair",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/what-is-shepu-the-humble-herb-that-could-be-the-secret-to-stronger-hair/articleshow/129906934.cms",
                "i": null
            },
            {
                "h": "5 summer juices for naturally glowing skin that actually work",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/5-summer-juices-for-naturally-glowing-skin-that-actually-work/photostory/129903570.cms",
                "i": null
            },
            {
                "h": "How to make the viral 7-day olive oil and lemon shot for inflammatory acne: Recipe, benefits, and more",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/beauty/how-to-make-the-viral-7-day-olive-oil-and-lemon-shot-for-inflammatory-acne-recipe-benefits-and-more/photostory/129900240.cms",
                "i": null
            },
            {
                "h": "Curiosity corner for kids: How old is the Earth?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/curiosity-corner-for-kids-how-old-is-the-earth/articleshow/129915340.cms",
                "i": null
            },
            {
                "h": "Inside Arjun Rampal’s life as a father of four: Parenting lessons for modern parents",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/inside-arjun-rampals-life-as-a-father-of-four-parenting-lessons-for-modern-parents/articleshow/129897174.cms",
                "i": null
            },
            {
                "h": "Doctor explains ‘nursemaid’s elbow’ in viral reel; parents urged to avoid pulling kids’ arms",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/parenting/moments/doctor-explains-nursemaids-elbow-in-viral-reel-parents-urged-to-avoid-pulling-kids-arms/articleshow/129894977.cms",
                "i": null
            },
            {
                "h": "Quote of the day by Helen Keller: “Your success and happiness lies in you. Resolve to keep happy, and your joy and you shall…”",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/quote-of-the-day-by-helen-keller-your-success-and-happiness-lies-in-you-resolve-to-keep-happy-and-your-joy-and-you-shall/articleshow/129899038.cms",
                "i": null
            },
            {
                "h": "Quote of the day by H. G. Wells: “The only true measure of success is the ratio between what we might…”",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/quote-of-the-day-by-h-g-wells-the-only-true-measure-of-success-is-the-ratio-between-what-we-might/articleshow/129860155.cms",
                "i": null
            },
            {
                "h": "Word of the Day: Gossamer",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/books/features/word-of-the-day-gossamer/articleshow/129858836.cms",
                "i": null
            },
            {
                "h": "32:03Exclusive: Author Amish on writing 'The Chola Tigers', lessons from India’s forgotten heroes, and more",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/books/exclusive-author-amish-on-writing-the-chola-tigers-lessons-from-indias-forgotten-heroes-and-more/videoshow/125152704.cms",
                "i": null
            },
            {
                "h": "Senior Living in India-- Myths, Realities & the Future of Purposeful Ageing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/health-fitness/senior-living-in-india-myths-realities-the-future-of-purposeful-ageing/videoshow/123323888.cms",
                "i": null
            },
            {
                "h": "Life After 60: How To Redefine Life Post-Retirement",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/lifestyle/health-fitness/life-after-60-how-to-redefine-life-post-retirement/videoshow/123145868.cms",
                "i": null
            },
            {
                "h": "8How to start a kitchen garden in limited space",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-start-a-kitchen-garden-in-limited-space/photostory/129900479.cms",
                "i": null
            },
            {
                "h": "Quote of the day by Gaur Gopal Das: \"Feeling peaceful, happy and content is not about avoiding challenges in our life, but about how...\"",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/soul-search/quote-of-the-day-by-gaur-gopal-das-feeling-peaceful-happy-and-content-is-not-about-avoiding-challenges-in-our-life-but-about-how-/articleshow/129897457.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti WishesSrideviSmriti MandhanaAfrican IslandJuices For Skin",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/fashion/style-guide/sridevi-to-madhuri-dixit-decoding-the-appeal-of-the-sunset-hued-saree-and-who-truly-owned-it/photostory/129903140.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti WishesSrideviSmriti MandhanaAfrican IslandJuices For Skin",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/travel/destinations/this-island-nation-is-africas-best-kept-secretand-hardly-anyone-is-visiting/photostory/129903497.cms",
                "i": null
            },
            {
                "h": "9Gold prices dip: 5 must-buy gold jewellery items for brides of 2026",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/fashion/jewellery/gold-prices-dip-5-must-buy-gold-jewellery-items-for-brides-of-2026/photostory/129896751.cms",
                "i": null
            },
            {
                "h": "9What is DHT Hair Loss and how to know if you are suffering from it",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/beauty/what-is-dht-hair-loss-and-how-to-know-if-you-are-suffering-from-it/photostory/129895931.cms",
                "i": null
            },
            {
                "h": "5Madhuri Dixit woos Banaras in a royal purple saree",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/fashion/celeb-style/banaras-wasnt-ready-madhuri-dixit-steals-the-spotlight-in-a-royal-purple-saree-at-jewellery-store-launch/photostory/129894386.cms",
                "i": null
            },
            {
                "h": "65 Brain-boosting games for kids in this holiday",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/parenting/moments/5-brain-boosting-games-for-kids-in-this-holiday/photostory/129877342.cms",
                "i": null
            },
            {
                "h": "8Baby names inspired by success and leadership",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/parenting/moments/baby-names-inspired-by-success-and-leadership/photostory/129878039.cms",
                "i": null
            },
            {
                "h": "4Could your daily coffee be affecting your skin more than you think?",
                "d": null,
                "l": "http://timesofindia.indiatimes.com/life-style/beauty/could-your-daily-coffee-be-affecting-your-skin-more-than-you-think/photostory/129890558.cms",
                "i": null
            },
            {
                "h": "US proposes sharp hike in H-1B, PERM wage thresholds; may adversely impact entry-level hiring",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/us-proposes-sharp-hike-in-h-1b-perm-wage-thresholds-may-adversely-impact-entry-level-hiring/articleshow/129861634.cms",
                "i": null
            },
            {
                "h": "'Obnoxious India-India chant': Professor says felt embarrassed as 'Delhi bros' created ruckus at Iguaçu Falls",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/obnoxious-india-india-chant-professor-says-felt-embarrassed-as-delhi-bros-created-ruckus-at-iguau-falls/articleshow/129721146.cms",
                "i": null
            },
            {
                "h": "US lawmakers move to spare H-1B healthcare workers from $100K entry-fee",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/us-lawmakers-move-to-spare-h-1b-healthcare-workers-from-100k-entry-fee-bill-gains-bipartisan-backing/articleshow/129676107.cms",
                "i": null
            },
            {
                "h": "Indian origin Sital Singh gets 4 years in US for $9.3 million elder fraud scheme",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-sital-singh-gets-4-years-in-us-for-9-3-million-elder-fraud-scheme-court-ordered-him-to-pay-6-6-million-in-restitution/articleshow/129677955.cms",
                "i": null
            },
            {
                "h": "Indian killed in sudden highway shooting in Canada: Pick-up truck stopped, man inside opened fire",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/rest-of-world/indian-man-killed-in-sudden-highway-shooting-in-canada-pick-up-truck-stopped-man-inside-opened-fire/articleshow/129665533.cms",
                "i": null
            },
            {
                "h": "Indians are buying Irish homes: Amazon techie says quality of life improved after leaving India, Internet reacts",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/nri/indians-are-buying-irish-homes-amazon-techie-says-quality-of-life-improved-after-leaving-india-internet-reacts/articleshow/129641641.cms",
                "i": null
            },
            {
                "h": "US expands social media vetting to more visa categories; move may have limited impact on Indians",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/international-business/us-expands-social-media-vetting-to-more-visa-categories-move-may-have-limited-impact-on-indians/articleshow/129819030.cms",
                "i": null
            },
            {
                "h": "Indian-origin man in US steals $1 million in loan fraud, buys land in Fresno with pandemic relief money",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-man-in-us-steals-1-million-in-loan-fraud-buys-land-in-fresno-with-pandemic-relief-money/articleshow/129802267.cms",
                "i": null
            },
            {
                "h": "Indian-origin liquor store owner Kulvir Brar faces 39 charges in US; offered underage girls drugs for sex",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/indian-origin-liquor-store-owner-kulvir-brar-faces-39-charges-in-us-offered-underage-girls-drugs-for-sex/articleshow/129777273.cms",
                "i": null
            },
            {
                "h": "We have beautiful eyes, we don't claim Kash Patel as our own: Indian-origin surgeon trolls FBI chief in viral video",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/world/us/we-have-beautiful-eyes-we-dont-claim-kash-patel-as-our-own-indian-origin-surgeon-trolls-fbi-chief-in-viral-video/articleshow/129733985.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/gaming/pubg-blindspot-shut-down-today-march-30-2026-krafton-ends-game-after-under-2-months-of-early-access-run/articleshow/129897175.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/nvidia-ceo-jensen-huang-who-has-60-direct-reportees-says-i-manage-mostly-engineers-with-expertise-in-/articleshow/129854333.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/google-cofounder-sergey-brin-to-employees-at-town-hall-this-year-a-big-role-will-be-played-by-/articleshow/129891289.cms",
                "i": null
            },
            {
                "h": "Mustafa SuleymanPUBGJensen HuangSergey BrinRoss Nordeen",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/ross-nordeen-last-of-the-11-who-cofounded-xai-alongside-elon-musk-has-reportedly-left/articleshow/129868464.cms",
                "i": null
            },
            {
                "h": "Gurugram Water Crisis",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/gurgaon/gmda-lodge-police-complain-against-ikeas-contractor-after-pipeline-damage-disrupts-water-supply-in-34-sectors-in-gurgaon/articleshow/129910735.cms",
                "i": "https://static.toiimg.com/photo/111986287.cms"
            },
            {
                "h": "CSK vs RR Highlights",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/csk-vs-rr-today-ipl-2026-match-live-score-chennai-super-kings-vs-rajasthan-royals-scorecard-player-to-watch-playing-11-ms-dhoni-sanju-samson-guwahati-aca-stadium/liveblog/129898482.cms",
                "i": null
            },
            {
                "h": "Yesterday Match Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/yesterday-match-result-vaibhav-sooryavanshi-lights-up-ipl-as-rr-crush-csk/articleshow/129914616.cms",
                "i": null
            },
            {
                "h": "Hardik Pandya Girlfriend",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/agastya-are-you-ok-hardik-pandyas-girlfriend-mahieka-sharma-snaps-at-paps-watch/articleshow/129914765.cms",
                "i": null
            },
            {
                "h": "How to check RBSE 12th Result on Digilocker",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-how-to-check-scorecards-on-digilocker-and-umang-app/articleshow/129914606.cms",
                "i": null
            },
            {
                "h": "How to check Rajasthan 12th Result by Roll Number",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-how-to-check-scorecards-by-roll-numbers-on-toi-portal/articleshow/129914915.cms",
                "i": null
            },
            {
                "h": "Rajasthan Board Science Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-science-result-2026-students-to-check-results-online-at-rajeduboard-rajasthan-gov-in/articleshow/129915002.cms",
                "i": null
            },
            {
                "h": "Where to Check Rajasthan Class 12 result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-result-2026-when-and-where-to-check-rajasthan-board-class-12-results-online-with-official-link-details/articleshow/129904325.cms",
                "i": null
            },
            {
                "h": "RBSE Commerce Result 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-rajasthan-board-12th-commerce-result-2026-around-80000-students-await-scores/articleshow/129914864.cms",
                "i": null
            },
            {
                "h": "RBSE Rajasthan Board 12th Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/results/board-exam-results/rbse-rajasthan-board-12th-result/109063206",
                "i": null
            },
            {
                "h": "Karnataka 1st PUC Result",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/karnataka-1st-puc-results-2026-declared-at-kseab-karnataka-gov-in-kseab-releases-marks-memo-via-official-portal/articleshow/129916454.cms",
                "i": null
            },
            {
                "h": "Terms of Use and Grievance Redressal Policy",
                "d": null,
                "l": "https://www.indiatimes.com/termsandcondition",
                "i": null
            },
            {
                "h": "Hanuman Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/religion/festivals/hanuman-jayanti-2026-when-is-hanuman-jayanti-on-april-1-or-2-know-correct-date-shubh-muhurat-and-significance/articleshow/129891923.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/mahavir-jayanti-2026-when-is-mahavir-jayanti-know-the-correct-date-trayodashi-tithi-history-and-significance/articleshow/129895327.cms",
                "i": null
            },
            {
                "h": "Ghost Taxi Drivers China",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/etimes/trending/how-ghost-taxi-drivers-in-china-tricked-customers-into-paying-without-rides/articleshow/129884105.cms",
                "i": null
            },
            {
                "h": "Rahul Arunoday Banerjee Death",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/bengali/movies/news/rahul-arunoday-banerjee-passes-away-after-drowning-during-shoot-in-digha/articleshow/129882154.cms",
                "i": null
            },
            {
                "h": "Successful People Quote",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/relationships/bill-gates-to-elon-musk-5-famous-quotes-on-how-to-achieve-success/photostory/129891550.cms",
                "i": null
            },
            {
                "h": "Snake Hole vs Rodent Hole",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-differentiate-between-a-snake-hole-and-a-rodent-hole-in-your-garden/articleshow/129791583.cms",
                "i": null
            },
            {
                "h": "Panchhi 2 Movie Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/punjabi/movie-reviews/panchhi-2/ottmoviereview/129806905.cms",
                "i": null
            },
            {
                "h": "Ustaad Bhagat Singh Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/telugu/movies/box-office/ustaad-bhagat-singh-box-office-collection-day-12-pawan-kalyan-sreleela-raashii-khanna-starrer-crashes-on-second-monday-earns-just-rs-35-lakh-amid-dhurandhar-the-revenge-wave/articleshow/129914809.cms",
                "i": null
            },
            {
                "h": "Strawberries Growing Tips",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/how-to-grow-strawberries-in-balcony-garden/photostory/129402715.cms",
                "i": null
            },
            {
                "h": "Without Electricity Refrigerator",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/food-news/how-a-village-potter-invented-a-refrigerator-that-works-without-electricity-what-makes-it-so-cool/articleshow/129876645.cms",
                "i": null
            },
            {
                "h": "Dhurandhar 2 Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/hindi/bollywood/box-office/dhurandhar-2-the-revenge-box-office-collection-day-12-live-ranveer-singh-rakesh-bedi-sanjay-dutt-arjun-rampal-film-smashes-dhurandhar-1-lifetime-record-eyes-rs-1000-crore-india-net/articleshow/129893741.cms",
                "i": null
            },
            {
                "h": "Kaattaan Season 1 Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/reviews/tamil/kaattaan/kaattaan-season-1/seasonreview/129770978.cms",
                "i": null
            },
            {
                "h": "Late Bloomer Season 1 Review",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/web-series/reviews/english/late-bloomer/season-1/seasonreview/129794551.cms",
                "i": null
            },
            {
                "h": "Aadu 3 Box Office Collection",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/malayalam/movies/news/aadu-3-box-office-collection-day-12-jayasuryas-film-hits-rs-109-cr-worldwide-india-net-crosses-rs-43-cr/articleshow/129889483.cms",
                "i": null
            },
            {
                "h": "Today Gold Rate in Chennai",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/gold-rates-today/gold-price-in-chennai",
                "i": null
            },
            {
                "h": "Maharashtra Public Holidays 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/public-holidays/maharashtra",
                "i": null
            },
            {
                "h": "Basketball Zero Codes",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/gaming/basketball-zero-codes-march-2026-free-lucky-spins-money-and-steps-to-redeem-in-roblox/articleshow/129802738.cms",
                "i": null
            },
            {
                "h": "CSK IPL 2026 Full Schedule",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/nfl/news/brock-purdy-contract-details-breakdown-in-2026-how-much-the-49ers-quarterback-earns/articleshow/129909853.cms",
                "i": null
            },
            {
                "h": "CM Nitish Kumar Resigns",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/city/delhi/nitish-to-resign-as-mlc-today-race-for-cm-post-on/articleshow/129889206.cms",
                "i": null
            },
            {
                "h": "Mahavir Jayanti 2026",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/mahavir-jayanti-2026-will-schools-remain-closed-on-march-31-in-your-state/articleshow/129899176.cms",
                "i": null
            },
            {
                "h": "Electronic Price Increase",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/phones-tvs-acs-indias-electronics-are-quietly-getting-a-lot-more-expensive/articleshow/129894628.cms",
                "i": null
            },
            {
                "h": "Anthropic Goes Viral",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/as-openai-goes-to-washington-anthropic-goes-viral-how-the-pentagon-feud-fueled-growth-for-claude/articleshow/129897781.cms",
                "i": null
            },
            {
                "h": "How to watch ICC T20 World Cup 2026 in USA",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/how-to-watch-t20-world-cup-online/watch-t20-world-cup-live-in-usa/127620514",
                "i": null
            },
            {
                "h": "Gold Rate Today Delhi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/business/gold-rates-today/gold-price-in-delhi",
                "i": null
            },
            {
                "h": "Virat Kohli IPL Stats",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/player-stats/virat-kohli/3993",
                "i": null
            },
            {
                "h": "Hardik Pandya IPL Stats",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/player-stats/hardik-pandya/63751",
                "i": null
            },
            {
                "h": "Public Holidays April",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/india/public-holidays/april",
                "i": null
            },
            {
                "h": "'Sonia, Rahul's Communist Advisors': Kangana Ranaut Launches Attack On Congress, Lauds PM Modi",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/videos/news/sonia-rahuls-communist-advisors-kangana-ranaut-launches-attack-on-congress-lauds-pm-modi/videoshow/129914885.cms",
                "i": null
            },
            {
                "h": "Did Ravindra Jadeja get emotional and cry on the field vs CSK? Viral video leaves fans guessing",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/did-ravindra-jadeja-get-emotional-and-cry-on-the-field-vs-csk-viral-video-leaves-fans-guessing/articleshow/129916366.cms",
                "i": "https://www.facebook.com/tr?id=593671331875494&ev=PageView&noscript=1"
            },
            {
                "h": "Apple releases iOS 26.5 beta 1 with Maps ads groundwork, RCS encryption, but no Siri upgrade",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/technology/tech-news/apple-releases-ios-26-5-beta-1-with-maps-ads-groundwork-rcs-encryption-but-no-siri-upgrade/articleshow/129916349.cms",
                "i": null
            },
            {
                "h": "Samarth Jurel dismisses rumours of his participation in Traitors 2; says, ‘Main nahi hoon’",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/tv/news/hindi/samarth-jurel-dismisses-rumours-of-his-participation-in-traitors-2-says-main-nahi-hoon/articleshow/129916328.cms",
                "i": null
            },
            {
                "h": "BFI and IABF clash over control of national boxing federation",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/boxing/bfi-and-iabf-clash-over-control-of-national-boxing-federation/articleshow/129916105.cms",
                "i": null
            },
            {
                "h": "Forget full renovation: Refresh your space with 5 budget-friendly home decor, interior design tips to boost productivity, mood and improve mental energy this spring",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/life-style/home-garden/forget-full-renovation-refresh-your-space-with-5-budget-friendly-home-decor-interior-design-tips-to-boost-productivity-mood-and-improve-mental-energy-this-spring/articleshow/129914904.cms",
                "i": null
            },
            {
                "h": "RBSE Class 12th result 2026 released, official websites down: Here's how you can download the scorecards",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/education/news/rbse-class-12th-result-2026-released-official-websites-down-heres-how-you-can-download-the-scorecards/articleshow/129915980.cms",
                "i": null
            },
            {
                "h": "PBKS vs GT: In this run-fest, can bowlers claw back?",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/sports/cricket/ipl/top-stories/pbks-vs-gt-in-this-run-fest-can-bowlers-claw-back/articleshow/129915804.cms",
                "i": null
            },
            {
                "h": "Bruce Springsteen kicks off tour with free livestream from Minneapolis - Here's all we know",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/entertainment/english/music/news/bruce-springsteen-kicks-off-tour-with-free-livestream-from-minneapolis-heres-all-we-know/articleshow/129915774.cms",
                "i": null
            },
            {
                "h": "THAAD vs ballistic missiles: Inside the high-stakes US–Iran defence battle in the Middle East",
                "d": null,
                "l": "https://timesofindia.indiatimes.com/defence/international/thaad-vs-ballistic-missiles-inside-the-high-stakes-usiran-defence-battle-in-the-middle-east/articleshow/129915346.cms",
                "i": null
            }
        ]
    },
    "Guardian": {
        "all": [
            {
                "h": "SpainSpain closes airspace to US military over Iran war, widening rift with US",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/spain-closes-airspace-to-us-military-over-iran-war-widening-rift-with-us",
                "i": "https://i.guim.co.uk/img/media/678adf8fc7631c9984a55d7ef8fd78745e070bc7/278_0_2998_2399/master/2998.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Tanker attackKuwaiti tanker hit by Iranian attack in Dubai port, raising oil spill fears",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/kuwaiti-tanker-hit-by-iranian-attack-in-dubai-port-raising-oil-spill-fears",
                "i": null
            },
            {
                "h": "US-Israel war on IranTrump threatens to ‘obliterate’ Iran’s energy grid if ceasefire not reached ‘shortly’",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/trump-threatens-to-obliterate-irans-energy-grid-if-ceasefire-not-reached-shortly",
                "i": null
            },
            {
                "h": "USHow could US forcibly reopen strait of Hormuz and what are the risks?",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/how-could-us-forcibly-reopen-strait-of-hormuz-iran-what-are-the-risks",
                "i": null
            },
            {
                "h": "AnalysisIslamabad talks signal emergence of new four-nation bloc in Middle East",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/egypt-pakistan-saudi-arabia-turkey-talks-embryo-new-order",
                "i": "https://i.guim.co.uk/img/media/ba03cf62184d60b9bf6454af5af30516585f910e/484_0_6340_5073/master/6340.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Donald Trump‘Battle of the titans’: Trump’s distorted reality on Iran war runs into a brick wall",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/trump-iran-war-reality",
                "i": null
            },
            {
                "h": "LiveIsraelIsrael passes law to give death penalty to Palestinians convicted of lethal attacksKnesset approves measure that has been criticised by European countries and rights groups",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/israel-passes-law-death-penalty-palestinian-convicted-terrorists",
                "i": "https://i.guim.co.uk/img/media/042ed794017eccc21db3dbf9953e36d98430ca54/414_0_2068_1655/master/2068.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Trump administrationUS directs American embassies to wage campaign against foreign ‘hostility’ – with Musk’s help",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/embassies-campaign-marco-rubio-elon-musk",
                "i": "https://i.guim.co.uk/img/media/60a530942d3c439cbcd775eca5b698f42caec091/333_0_3333_2668/master/3333.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaChina to ban storing remains of dead in ‘bone ash apartments’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/china-bans-storing-ashes-apartments",
                "i": "https://i.guim.co.uk/img/media/11c9ae6746cc78fa4941d9dafb781d399d1b4c37/239_0_4551_3640/master/4551.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Cricket15-year-old prodigy Vaibhav Sooryavanshi smashes 15-ball IPL half century",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/31/vaibhav-sooryavanshi-ipl-team-age-15-ball-half-century",
                "i": "https://i.guim.co.uk/img/media/438c7ef47a41c6e5bd7d7849357546d7b6b2692b/259_0_5000_4000/master/5000.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Kid RockArmy investigates after two helicopters hovered by Kid Rock’s pool as he saluted",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/kid-rock-army-helicopters",
                "i": "https://i.guim.co.uk/img/media/bde392fafd135489b8fd2afd580c55d0d46e81df/331_0_3309_2648/master/3309.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaUS-based dissident artist put on trial in China over satirical Mao sculptures, says rights group",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/dissident-artist-gao-zhen-tried-china-satirical-mao-sculptures-rights-group",
                "i": "https://i.guim.co.uk/img/media/b1bbc5caec0cd2ecd899cbf9294b8ca6672df039/0_215_2006_1604/master/2006.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "VapingVaping likely to cause lung and oral cancer, Australian researchers find in new review of evidence",
                "d": null,
                "l": "https://www.theguardian.com/australia-news/2026/mar/31/vaping-lung-cancer-risk",
                "i": "https://i.guim.co.uk/img/media/e396cd5f2602fa5dd4ff20968646a71c70afed3c/210_0_2500_2000/master/2500.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Bob Dylan‘Extremely rare’ draft lyrics discovered inside Allen Ginsberg book",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/31/rare-bob-dylan-draft-lyrics-allen-ginsberg-book",
                "i": "https://i.guim.co.uk/img/media/7e8be763a6b5d83af85679475774a767231d72d0/88_5_3642_2912/master/3642.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "BoliviaSad faces all round as Bolivia’s clowns protest over decree threatening their livelihoods",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/bolivia-clown-protests-decree-school-holiday-parties",
                "i": "https://i.guim.co.uk/img/media/fd2657934760db931b0d22d7341ca8f3a2c52d9c/827_0_6251_5001/master/6251.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "'Doorstep of the future'Florida space coast cities abuzz before Nasa’s Artemis launchCape Canaveral and Titusville, long ghost towns after 1969 moon landing, have witnessed space industry ‘renaissance’",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/nasa-artemis-launch-florida",
                "i": "https://i.guim.co.uk/img/media/121bc1c1664a19f97ea1af477df454074fb75ecf/333_0_3333_2667/master/3333.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaThe ‘Third Front’: China resurrects Mao’s military capabilitiesAs ties with Washington sour, China is reviving a cold war strategy to defend against a US attack",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/third-front-china-mao-military-factories-defences",
                "i": "https://i.guim.co.uk/img/media/f2cbea844dac0a0ee7f364aadf395d33c7d37a97/315_0_4932_3948/master/4932.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘Women who speak out must be exterminated’The rising tide of digital violence facing Ethiopian activists",
                "d": null,
                "l": "https://www.theguardian.com/global-development/2026/mar/31/digital-violence-facing-ethiopian-women-activists-online",
                "i": "https://i.guim.co.uk/img/media/9dc04aa135116e42f9cf9ef8b0e6a1960dda4fdc/629_0_3943_3153/master/3943.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Oil crisisManila’s transport workers struggle to make ends meet as Philippines feels force of oil crisis",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/manilas-transport-workers-struggle-to-make-ends-meet-as-philippines-feels-force-of-oil-crisis",
                "i": "https://i.guim.co.uk/img/media/6ddbfd60cfece026fa38e9865640ce5e264ccb95/356_0_3563_2851/master/3563.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "James McAvoy‘I’ve been “that Scottish person”, reduced to a noise that comes out of my mouth’",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/31/james-mcavoy-scottish-glasgow-hollywood-x-men-hip-hop-hoax",
                "i": "https://i.guim.co.uk/img/media/5fabc8a0e677d81e8d83ca289196de07d2637da5/102_0_4398_5499/master/4398.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "David Attenborough‘We didn’t want to be preachy’: Naturalist’s unexpected new show – which might enrage cat lovers",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/31/david-attenborough-secret-garden-bbc-one-iplayer",
                "i": "https://i.guim.co.uk/img/media/17bc4d669ceadde98e1fa72b6f664a908f74a220/1286_0_2990_2392/master/2990.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FoodSami Tamimi’s recipes for slow-cooked lamb with spicy pickled lemon and jewelled Easter rice",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/31/slow-cooked-lamb-with-spicy-pickled-lemon-and-jewelled-easter-rice-recipes-sami-tamimi",
                "i": "https://i.guim.co.uk/img/media/5cba392cf834a19f836782427ab83a908336fa94/167_1256_5587_4470/master/5587.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "How to startDon’t stop at Duolingo, set realistic goals, balance skills: how to start learning a new language",
                "d": null,
                "l": "https://www.theguardian.com/wellness/2026/mar/30/how-to-learn-new-language",
                "i": "https://i.guim.co.uk/img/media/aa8b6e7c2356e7caa0eb095d6699b74c781f38c8/0_0_4000_3199/master/4000.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Stage‘If I didn’t have dwarfism, I’d probably be quite normcore’: Midgitte Bardot on sex, drag and street harassment",
                "d": null,
                "l": "https://www.theguardian.com/stage/2026/mar/30/dwarfisme-midgitte-bardot-tamm-reynolds-sex-drag-shooting-from-below",
                "i": "https://i.guim.co.uk/img/media/7fe3e76bf7d72b3b92d8432b416b17101bfb32b7/1210_211_4208_3366/master/4208.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Cosmetic surgery‘He can say he went to the gym’: people are pumping themselves with fat from corpses to perk up their pecs, boobs and butts",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/alloclae-zombie-filler-injectable-corpse-fat",
                "i": "https://i.guim.co.uk/img/media/911d5f4e8606a1fb7b47f5e8c38a1377bb814a64/436_399_2075_1660/master/2075.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Pass notesBarbie Dream Fest: why did the ‘ultimate fan event’ leave visitors fuming?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/barbie-dream-fest-why-did-the-ultimate-fan-event-leave-visitors-fuming",
                "i": "https://i.guim.co.uk/img/media/02a2e006aaee49b691347fa8d9b560c51f312bd9/1099_125_2366_1893/master/2366.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AI lectures, Old West folk heroes and Mark Twain: what is Bob Dylan up to joining Patreon?Alexis Petridis",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/ai-lectures-old-west-folk-heroes-and-mark-twain-what-is-bob-dylan-up-to-joining-patreon",
                "i": "https://i.guim.co.uk/img/media/744e26cb37657b3e8af15efb34b986339c75715b/24_0_2962_2370/master/2962.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Expat influencers sold Dubai to the world and were paid to look the other way. Now the dream is crumblingBrigid DelaneyThe Maseratis are borrowed, the helicopters rented by the hour. But deep down Dubai is a lonely place, built by oppressed people",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/31/dubai-influencers-expats-denial-middle-east-crisis",
                "i": "https://i.guim.co.uk/img/media/05b47e119ca879f7848fdf1caff215a4ff9cb46e/435_0_4259_3407/master/4259.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘If my boyfriend did what my pastor did, I believe police could investigate’. The campaign to close a serious gap in UK law Barbara Speed",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/31/uk-law-gap-police-investigate-coercive-control",
                "i": "https://i.guim.co.uk/img/uploads/2022/11/05/Barbara_Speed,_L.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Never mind leading the free world, if Donald Trump were your ageing father, when would you take away his car keys?Gaby Hinsliff",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/donald-trump-leader-of-the-free-world-president-safeguards",
                "i": "https://i.guim.co.uk/img/uploads/2017/10/06/Gaby-Hinsliff,-L.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Trump is fighting a ‘boomer war’ in Iran: a relic unpopular with anyone under 60Stephen Wertheim",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/trump-boomer-war-iran",
                "i": "https://i.guim.co.uk/img/uploads/2023/11/15/Sidney_Blumenthal.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Trump’s Iran war is holding him hostageSidney Blumenthal",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/trump-iran-war",
                "i": null
            },
            {
                "h": "The Guardian viewTrump’s Iran war: escalation without end",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/the-guardian-view-on-trumps-iran-war-escalation-without-end",
                "i": null
            },
            {
                "h": "Ben JenningsDonald Trump and the moon missionIt’s only a few days until Artemis II is due to launch, taking four astronauts on a voyage around our nearest neighbour",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/picture/2026/mar/30/ben-jennings-donald-trump-moon-mission-cartoon",
                "i": "https://i.guim.co.uk/img/media/a1e416a23df89ceae9a7d8d347eb670a331fc958/0_0_5000_4000/master/5000.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Barney RonayTudor has gone but Spurs are still hollow, confused and in deep trouble",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/tottenham-igor-tudor-relegation-battle-premier-league",
                "i": "https://i.guim.co.uk/img/media/90cb43bcda3b8361d225416d3b811eced851b80b/292_0_2917_2333/master/2917.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Football DailyTottenham embrace the chaos in bid to stop slide into Championship",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/tottenham-hotspur-chaos-football-daily-newsletter",
                "i": null
            },
            {
                "h": "Football WeeklyEngland disappoint and the Tudor era is over at Spurs",
                "d": null,
                "l": "https://www.theguardian.com/football/video/2026/mar/30/england-disappoint-and-the-tudor-era-is-over-at-spurs-football-weekly",
                "i": null
            },
            {
                "h": "MercedesWolff says Antonelli and Russell are ‘off the leash’ to race … for now",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/mercedes-wolff-antonelli-russell-f1",
                "i": "https://i.guim.co.uk/img/media/56dda0f8a1471c7c3dd9097f46bfad836daa07bb/1091_204_3153_2522/master/3153.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Japan GPDrivers demand urgent action after Bearman’s ‘scary’ crash",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/29/f1-drivers-urgent-action-oliver-bearman-scary-crash-japan-grand-prix",
                "i": null
            },
            {
                "h": "CricketOverseas signing leaves one-day final early to catch flight to England",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/worcestershire-overseas-signing-beyers-swanepoel-leaves-one-day-final-early-to-catch-flight-to-england-cricket",
                "i": null
            },
            {
                "h": "OlympicsLA 2028 Games organisers say 1m tickets will be available for $28OlympicsSemenya labels sex verification tests ‘a disrespect for women’",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/la-2028-olympics-ticket-prices",
                "i": "https://i.guim.co.uk/img/media/5735a1ed7eb20050bfb8093cb7b616e3817bb68d/390_0_3500_2800/master/3500.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "OlympicsSemenya labels sex verification tests ‘a disrespect for women’",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/29/caster-semenya-olympic-gender-verification-tests-disrespect-for-women",
                "i": null
            },
            {
                "h": "AnalysisEngland have plenty to prove against Japan after drab Uruguay draw",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/england-thomas-tuchel-japan-uruguay-wembley-world-cup",
                "i": "https://i.guim.co.uk/img/media/bd28acdec0a30de360071ac12f8f44c9ec2c51b0/454_226_4164_3332/master/4164.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FootballJapan head to Wembley ready to show they’re the real deal",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/japan-england-wembley-friendly-world-cup-2026",
                "i": null
            },
            {
                "h": "World Cup 2026Do you live in a host city? We’d love you to hear your stories",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/world-cup-2026-mood-host-cities-world-cup-mexico-canada-us",
                "i": null
            },
            {
                "h": "Boxing interview‘Boxing is a dirty business, like politics, bro’: Derek Chisora on Nigel Farage, brain damage and burgers",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/boxing-politics-derek-chisora-on-nigel-farage-brain-damage-burgers",
                "i": "https://i.guim.co.uk/img/media/967793b8ab86f68a11770059d65cb76cede8733f/2942_264_4994_3995/master/4994.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "World Cup 2026Amnesty International warns Fifa World Cup risks becoming ‘stage for repression’",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/fifa-world-cup-amnesty-international-donald-trump-ice-human-rights",
                "i": "https://i.guim.co.uk/img/media/9c72441abdc360776f7d1ea2bf859e0bce8af984/2042_47_5448_4358/master/5448.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AFLNorth Melbourne's Xerri banned for three games over ‘disgraceful’ blood smear",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/31/afl-player-tristan-xerri-handed-three-game-suspension-for-disgraceful-blood-smear",
                "i": "https://i.guim.co.uk/img/media/1083eb7d2a66456bbf520e7911ff9fba61bb368c/110_0_2875_2300/master/2875.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Drink in the jeopardy of the World Cup playoffs, it’s the last we’ll get for a bitJonathan Wilson",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/world-cup-playoffs-jeopardy",
                "i": "https://i.guim.co.uk/img/media/6d7eb379d7f8528074cbee15461ac53271b70f56/0_3300_5000_4000/master/5000.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "WorldAir Canada CEO to resign after backlash to video tribute of pilots killed in crashMichael Rousseau faced mockery for speaking English and not French while addressing fatal LaGuardia airport crash",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/air-canada-ceo-resignation",
                "i": "https://i.guim.co.uk/img/media/464ed964cfe7d37b48fa4ff071b7cc221972ab34/250_0_2500_2000/master/2500.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Russia-Ukraine war at a glanceAllies asked Kyiv about reducing attacks on Russian energy sector, Zelenskyy says",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/ukraine-war-briefing-allies-asked-kyiv-about-reducing-attacks-on-russian-energy-sector-zelenskyy-says",
                "i": "https://i.guim.co.uk/img/media/09b6bcfe6394c4326cbe08e0c3a1f36a7bfdd068/1122_616_6082_4866/master/6082.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "GermanyTV star’s AI porn allegations spark national debate in Germany",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/collien-fernandes-deepfake-porn-allegations-digital-violence-against-women",
                "i": "https://i.guim.co.uk/img/media/63ea00ecd05cf8564d052609ffa06d1d480458ce/1048_0_2793_2234/master/2793.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "UFOsJD Vance says aliens are ‘demons’ and details obsession with UFOs",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/jd-vance-alien-ufo-are-demons",
                "i": "https://i.guim.co.uk/img/media/ddfa2f9b860683033c28d3ff249ee353d67f8225/683_0_6827_5464/master/6827.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FortniteCEO of Epic Games apologizes after laying off employee with terminal brain cancer",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/30/epic-games-fortnite-ceo-apologizes-lay-off",
                "i": "https://i.guim.co.uk/img/media/e0f1099754fd8c81e1a7003cb082d9995cc0de3c/36_0_3334_2668/master/3334.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Climate crisis & environment",
                "d": null,
                "l": "https://www.theguardian.com/environment/climate-crisis",
                "i": "https://i.guim.co.uk/img/media/e657d9fbea063d4b3306c84eaf63aae14e9aa81b/0_371_1383_1106/master/1383.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "OvertourismVanuatu Indigenous leaders raise concerns over plans to build resort for cruise tourists",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/vanuatu-indigenous-leaders-lelepa-cruise-resort",
                "i": "https://i.guim.co.uk/img/media/7529040683c2c618694b55f8483b9620bdb3a46d/0_185_1821_1456/master/1821.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "EnvironmentI discovered the elusive chestnut mining bee in New York after a gap of 119 years",
                "d": null,
                "l": "https://www.theguardian.com/environment/2026/mar/30/i-discovered-chestnut-mining-bee-new-york-molly-jacobson-aoe",
                "i": "https://i.guim.co.uk/img/media/98e844ae0da0a704b27eb622a292711b1de40b39/196_0_1920_1536/master/1920.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "USDemand for hydropower surges as Trump clamps down on clean energy",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/hydropower-great-lakes-clean-energy",
                "i": "https://i.guim.co.uk/img/media/21b4d3fd5eb29e85ac1894250eab5708ee2a8697/281_0_2800_2241/master/2800.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Weather trackerThunderstorms drench UAE and Saudi Arabia",
                "d": null,
                "l": "https://www.theguardian.com/environment/2026/mar/30/weather-tracker-thunderstorms-uae-united-arab-emirates-saudi-arabia",
                "i": null
            },
            {
                "h": "UKCourt of appeal says it cannot rule on which identical twin fathered a child",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/30/court-of-appeal-says-it-cannot-rule-on-which-identical-twin-fathered-a-child",
                "i": null
            },
            {
                "h": "British SteelBritish Steel on track to be fully nationalised within weeks",
                "d": null,
                "l": "https://www.theguardian.com/business/2026/mar/30/british-steel-on-track-to-be-fully-nationalised-within-weeks",
                "i": null
            },
            {
                "h": "ImmigrationSmall boats deal between France and UK is on verge of collapse",
                "d": null,
                "l": "https://www.theguardian.com/uk-news/2026/mar/30/uk-france-beach-patrol-deal-intercept-small-boats-negotiations-deadlocked",
                "i": null
            },
            {
                "h": "BBCBBC accused of making ‘propaganda’ films for Saudi sovereign wealth fund",
                "d": null,
                "l": "https://www.theguardian.com/media/2026/mar/30/bbc-accused-making-propaganda-films-saudi-arabia-sovereign-wealth-fund",
                "i": null
            },
            {
                "h": "Mohamed Al FayedHarrods’ closure of compensation scheme for survivors of alleged sexual abuse called ‘neither fair nor just’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/harrods-closure-of-compensation-scheme-for-survivors-of-alleged-sexual-abuse-called-neither-fair-nor-just",
                "i": null
            },
            {
                "h": "ICE José Guadalupe Ramos, a Mexican national, dies in ICE detention in LA",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/mexican-man-dies-ice-detention-los-angeles",
                "i": null
            },
            {
                "h": "Canada Avi Lewis, elected to lead Canada’s New Democratic party, promises ‘NDP comeback’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/canada-avi-lewis-elected-new-democratic-party",
                "i": null
            },
            {
                "h": "EUFive EU governments found to ‘consistently’ dismantle rule of law",
                "d": null,
                "l": "https://www.theguardian.com/law/2026/mar/30/five-eu-governments-consistently-dismantle-rule-of-law-finds-civil-liberties-union-for-europe",
                "i": null
            },
            {
                "h": "Tip us offShare stories with the Guardian securely and confidentially",
                "d": null,
                "l": "https://theguardian.com/tips",
                "i": "https://i.guim.co.uk/img/media/a86bc65764ceccd948629bcac9716874da8e8e88/226_0_3307_2647/master/3307.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "How we made‘After one gig, someone stole my car with my dole money in it’: Morcheeba on how they made The Sea",
                "d": null,
                "l": "https://www.theguardian.com/culture/2026/mar/30/car-dole-money-morcheeba-on-how-they-made-the-sea",
                "i": "https://i.guim.co.uk/img/media/1e40082c7b3f837f420ac113d18651a43ba23fe4/164_0_2573_2058/master/2573.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "Television Laura Dern to star in Epstein investigation limited series from Adam McKay",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/laura-dern-epstein-series-adam-mckay",
                "i": null
            },
            {
                "h": "FilmMary Beth Hurt, star of Interiors and The World According to Garp, dies aged 79",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/mary-beth-hurt-interiors-world-according-to-garp-dies-aged-79",
                "i": "https://i.guim.co.uk/img/media/5a91a47f2e9e0e7361b58db4b39a7e483a59bdef/0_312_2340_1872/master/2340.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmQ review – freedom, lies and transgressions in emotional fallout from a secretive Muslim women’s movement",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/q-review-al-qubaysiat-secretive-muslim-women-order",
                "i": "https://i.guim.co.uk/img/media/d12a5a59ffb27e7b31e2ad1353cee272cffe3407/296_0_1136_909/master/1136.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "My feelgood movie‘Nostalgic glint of adventure’: why The Beach is my feelgood movie",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/my-feelgood-movie-the-beach-leonardo-dicaprio-danny-boyle",
                "i": "https://i.guim.co.uk/img/media/0224e16a2949c58d0e88a2bdab1dc29abae4c90b/599_0_2439_1952/master/2439.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmNight Stage review – public sex enthusiasm the key to extravagant and subversive erotic thriller",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/night-stage-review-public-sex-enthusiasm-the-key-to-extravagant-and-subversive-erotic-thriller",
                "i": "https://i.guim.co.uk/img/media/dfd4880a3de29d1627c49178895a7499f3e07f4f/775_0_1834_1468/master/1834.png?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "MusicThe nightmarish sounds of Squid Game composer Jung Jae-il: ‘Having no identity very much defines my identity’",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/31/squid-game-composer-jung-jae-il",
                "i": "https://i.guim.co.uk/img/media/b7b0b7e59fbb867ed8c3e89348a7e423d5b49fca/0_152_3333_2664/master/3333.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Music‘African people are surreal’: songwriter and blues poet Aja Monet on Black resistance and love as spiritual warfare",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/aja-monet-the-color-of-rain-black-poetry-spiritual-warfare-and-love",
                "i": "https://i.guim.co.uk/img/media/0fa8fdcc0caaa96ed75c3959e062186739143ab0/307_0_5396_4317/master/5396.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘I felt betrayed, naked’Did a prize-winning novelist steal a woman’s life story? – podcast",
                "d": null,
                "l": "https://www.theguardian.com/news/audio/2026/mar/30/i-felt-betrayed-naked-did-a-prize-winning-novelist-steal-a-womans-life-story-podcast",
                "i": "https://i.guim.co.uk/img/uploads/2021/01/22/AudioLongReadJan2021.jpg?width=120&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "My cultural awakeningI thought I’d been coping with my sister’s death – a Taylor Swift song showed me I hadn’t",
                "d": null,
                "l": "https://www.theguardian.com/culture/2026/mar/28/my-cultural-awakening-taylor-swift-evermore-marjorie-helped-me-process-my-sisters-death",
                "i": "https://i.guim.co.uk/img/media/bce05801b89be7a6427cdb14056639022f611170/11_0_3798_3038/master/3798.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Book of the dayMonsters in the Archives by Caroline Bicks review – the writing secrets of Stephen King",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/30/monsters-in-the-archives-by-caroline-bicks-review-the-writing-secrets-of-stephen-king",
                "i": "https://i.guim.co.uk/img/media/8a25104d6eb400a4982f362593976618f5be63d8/155_0_3056_2443/master/3056.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Books‘Serve, smile, procreate’: Yesteryear author Caro Claire Burke on the rise of the tradwife",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/29/serve-smile-procreate-yesteryear-author-caro-claire-burke-on-the-rise-of-the-tradwife",
                "i": "https://i.guim.co.uk/img/media/dcc86c867972af13ae9a669e2dcad8cbc24ec0e7/218_0_2863_2291/master/2863.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FictionLázár by Nelio Biedermann review – a Hungarian epic from a 22-year-old author",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/30/lazar-by-nelio-biedermann-review-a-hungarian-epic-from-a-22-year-old-author",
                "i": "https://i.guim.co.uk/img/media/bec6e5f99b8556e3cdccb20d5f2b1d71ff987c5c/66_1992_4946_3955/master/4946.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AI‘Soon publishers won’t stand a chance’: literary world in struggle to detect AI-written books",
                "d": null,
                "l": "https://www.theguardian.com/technology/2026/mar/29/ai-written-books-novel-shy-girl-publishers",
                "i": "https://i.guim.co.uk/img/media/afaa3fc95e83972c212efc38990efd58420f7582/371_0_5971_4781/master/5971.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Stop the world, I want to get off and run a video rental store in the 1990sDominik Diamond",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/27/retro-rewind-video-rental-retail-sim",
                "i": "https://i.guim.co.uk/img/media/f676cbf5223de89f03f448afde220ddf8568e7bd/101_0_1350_1080/master/1350.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The creator of Fortnite has laid off more than 1,000 staff – despite billions in revenueKeith Stuart",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/25/fortnite-staff-layoffs-redundancies-epic-games",
                "i": "https://i.guim.co.uk/img/uploads/2017/10/06/Keith-Stuart,-R.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Pushing ButtonsMy ​quest to ​preserve VHS-​era ​gaming ​culture​, one eBay bid at a time",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/25/my-quest-to-preserve-vhs-era-video-culture-one-ebay-bid-at-a-time",
                "i": "https://i.guim.co.uk/img/media/2925221df421c81e487e31fc945afbd31c3289cb/108_0_4800_3840/master/4800.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Survival horrorResident Evil at 30: how Capcom’s horror opus has survived and thrived",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/20/resident-evil-30-years-history-video-game",
                "i": "https://i.guim.co.uk/img/media/f20fd038ced3f547c84907f125891d585c247f02/387_0_2700_2160/master/2700.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Dua LipaDua Lipa to curate London literature festival at Southbank Centre",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/dua-lipa-to-curate-london-literature-festival-at-southbank-centre",
                "i": "https://i.guim.co.uk/img/media/2ec9e052755f59a6d5d2236e4f0d507ad4d39bb5/418_0_4164_3333/master/4164.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Design‘Every child wants to find joy’: the scheme designing playground equipment for disaster zones",
                "d": null,
                "l": "https://www.theguardian.com/artanddesign/2026/mar/30/playrise-modular-timber-playground-equipment-disaster-zones",
                "i": "https://i.guim.co.uk/img/media/b265b9125f992c48cc74b02f2948804b867671f7/0_0_8736_6989/master/8736.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmCorey Feldman speaks out about Rob Reiner Oscars tribute snub: ‘Like a family reunion I wasn’t invited to’",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/corey-feldman-speaks-out-about-rob-reiner-oscars-tribute-snub-like-a-family-reunion-i-wasnt-invited-to",
                "i": "https://i.guim.co.uk/img/media/c38581f2dae95c2cfe5725b4e5d9ae54420eb16e/937_0_6675_5343/master/6675.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Sydney SweeneyKim Novak says Sydney Sweeney is ‘totally wrong to play me’ in biopic",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/kim-novak-sydney-sweeney-wrong-casting-biopic-sammy-davis-jr-scandalous",
                "i": "https://i.guim.co.uk/img/media/8077945a657ed9c1c8d25d394878d010df2453c9/139_411_1361_1089/master/1361.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The one change that workedI took off my headphones – and noticed a stranger in peril",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/i-took-off-my-headphones-and-noticed-a-stranger-in-peril",
                "i": "https://i.guim.co.uk/img/media/7a50c35f66f4aaad564d694c88fb3eada5bc458e/312_0_9375_7500/master/9375.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "TravelZoning in on Marolles, Brussels: ‘A friendly, cosmopolitan village where everyone is welcome’",
                "d": null,
                "l": "https://www.theguardian.com/travel/2026/mar/30/marolles-brussels-cosmopolitan-village",
                "i": "https://i.guim.co.uk/img/media/6ebc96b54d35d7ba69541cbd1ae0f0a06ed7922f/59_94_6260_5009/master/6260.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FoodCarrot crumble and sprouting broccoli with almond butter: Chantelle Nicholson’s vegetable recipes for Easter",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/vegetarian-easter-recipes-carrot-crumble-sprouting-broccoli-almond-butter-chantelle-nicholson",
                "i": "https://i.guim.co.uk/img/media/3b8e161e1d06a286161bd6d8eecbdbcd89406b27/33_663_3664_2931/master/3664.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Quick and easyRukmini Iyer’s quick and easy recipe for artichoke, olive and feta pithivier",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/artichoke-olive-feta-pithivier-quick-and-easy-recipe-rukmini-iyer",
                "i": "https://i.guim.co.uk/img/media/303dd875ca70c82daef6a7065b92eb9183b52bc2/0_3735_5760_4608/master/5760.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Passover recipesMatzo brei brunch and charoset ice-cream: Monday Morning Cooking Club’s modern Passover recipes",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/matzo-brei-brunch-charoset-ice-cream-passover-recipes",
                "i": "https://i.guim.co.uk/img/media/1c743b2d349122b5b5c45c3e8afb403bbbaf7fcc/0_502_3712_2967/master/3712.png?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Felicity Cloake's masterclassHow to make Easter chocolate nests",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/29/how-to-make-easter-chocolate-nests-recipe-felicity-cloake",
                "i": "https://i.guim.co.uk/img/media/a36eb416c9662a9c63a5a6a27aa38931979d11d9/504_2688_3783_3025/master/3783.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Becky Barnicoat on millennial lifeCan Vinted help me look more gen Z? - cartoon",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/picture/2026/mar/28/can-vinted-help-me-look-more-gen-z-becky-barnicoat-cartoon",
                "i": "https://i.guim.co.uk/img/media/6e81174c3a4633b53f2131ac8160e0c3cdb3c3cf/1_0_1350_1080/master/1350.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChanelMatthieu Blazy’s hit Chanel look is heading for the high street",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/27/matthieu-blazy-chanel-collection-high-street",
                "i": "https://i.guim.co.uk/img/media/7f2e5aab3b16fddf79244e59492db020fcff27be/1498_159_3423_2740/master/3423.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fashion StatementWhen a ​football manager’s ​wardrobe ​says ​more ​than ​his​ tactics",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/26/when-a-football-managers-wardrobe-says-more-than-his-tactics",
                "i": "https://i.guim.co.uk/img/media/73d6f499e6b86a65813cb4b8f6af7fe669a5124b/382_0_4018_3214/master/4018.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Return of the toupee‘Go in bald and walk out with best hair you’ve ever had’",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/26/bald-toupee-hair-transplants-hairpieces-glued",
                "i": "https://i.guim.co.uk/img/media/d6e60333d0c700d5c81b84850167aa3dbe7681cf/0_1671_5396_4315/master/5396.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Relationships‘I thought, what the hell have I done?’: the people who moved abroad for love – and regretted it",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/emigrate-partner-moved-abroad-love-regret",
                "i": "https://i.guim.co.uk/img/media/99d404cb7b9ccdf6a91b82944240761e9d385545/732_614_4295_3437/master/4295.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "This is how we do itMy orgasms have become more intense since I had a baby",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/this-is-how-we-do-it-my-orgasms-have-become-more-intense-since-i-had-a-baby",
                "i": "https://i.guim.co.uk/img/media/b77e927407765dd19f862d86542addc66099cafb/0_0_1999_1600/master/1999.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Ask Annalisa BarbieriI’m 18 and don’t feel physically attracted to anyone. Will this ever change?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/not-physically-attracted-to-anyone-annalisa-barbieri",
                "i": "https://i.guim.co.uk/img/media/3dfc273499147d5a95c3a25077e87dfe1b7a27de/1490_0_7808_6250/master/7808.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Blind dateBlind date: ‘It was truly a great first date’",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/28/blind-date-adam-tina",
                "i": "https://i.guim.co.uk/img/media/91aaf94c5bef657782d073dcd1a3fe455d52bad1/0_0_5000_4000/master/5000.png?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "HealthIs it true that … you can never eat too much fibre?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/is-it-true-that-you-can-never-eat-too-much-fibre-fibremaxxing",
                "i": "https://i.guim.co.uk/img/media/3e2fa16a2bcd7df6dd4bd2a13f911d4080c3fe28/109_139_1335_1068/master/1335.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fitness‘The highs are extremely high – but the lows are extremely low’: when working out becomes an addiction",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/working-out-exercise-addiction-signs",
                "i": "https://i.guim.co.uk/img/media/e0ea60168ad74214b9b8b3522f5046a30c216e27/107_0_5437_4349/master/5437.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Less stuff, more joySeven lessons from ‘enoughfluencers’ on how to live a happier, simpler life",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/27/lessons-from-enoughfluencers-how-to-live-happier-simpler-life",
                "i": "https://i.guim.co.uk/img/media/7b1f2f34dbc40686f5fa98db44b22c09cd6862df/873_3532_7358_5884/master/7358.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "In defence of dropping dead: the burden of extended care for aged parents is a heavy new phenomenon Lucinda Holdforth",
                "d": null,
                "l": "https://www.theguardian.com/science/2026/mar/28/burden-of-extended-care-for-aged-parents-new-phenomenon",
                "i": "https://i.guim.co.uk/img/media/ea38f480dcfd2e039d4620a84b88c1fe42c33d04/553_0_7389_5912/master/7389.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fashion‘Double standards’: Instagram removes Erin O’Connor’s pregnancy photos again",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/29/erin-oconnor-says-instagram-removed-pregnancy-photo-nudity-breach",
                "i": "https://i.guim.co.uk/img/media/da81d5907803e1fcbc1f083cceb9050eb976a03f/222_1134_1984_1586/master/1984.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Alex Bellos's Monday puzzleDid you solve it? R y clvr ngh t rd ths sntnc?",
                "d": null,
                "l": "https://www.theguardian.com/science/2026/mar/30/did-you-solve-it-r-y-clvr-ngh-t-rd-ths-sntnc",
                "i": "https://i.guim.co.uk/img/media/17225eb95578a54484d0d2a7b827243f15efadf1/1589_580_2303_1842/master/2303.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "RelationshipsThe pet I’ll never forget: Merlin the therapy sheep",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/the-pet-ill-never-forget-merlin-the-therapy-sheep",
                "i": "https://i.guim.co.uk/img/media/c4d6790ca630ee0f6a9bfbaba80ea9b287c145b4/0_618_2316_1853/master/2316.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "CaliforniaNo tuition, no grades, no power grid: why are people flocking to a ‘college’ in the middle of the desert?",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/29/mars-college-california-campus",
                "i": "https://i.guim.co.uk/img/media/6d1d9e58feed78605c33c34b06c5838f63f247d8/415_0_2915_2333/master/2915.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The ‘self-deportee’ hounded out of the US to Mexico‘There are days when I feel literally insane’",
                "d": null,
                "l": "https://www.theguardian.com/world/ng-interactive/2026/mar/24/self-deportation-los-angeles-mexico-trump-immigration",
                "i": "https://i.guim.co.uk/img/media/f868a652078dac0f90df268a30fb5b872c5f4b4f/242_0_1350_1080/master/1350.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Africa‘Prosthetics aren’t made for people like us’: the brothers creating innovative artificial limbs for Africans",
                "d": null,
                "l": "https://www.theguardian.com/global-development/2026/mar/30/prosthetics-brothers-creating-innovative-artificial-limbs-for-africans",
                "i": "https://i.guim.co.uk/img/media/8b5c677ce9555d5a58a8dd70989e4e11264936d9/668_0_5000_4000/master/5000.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "OnlyFansThe OnlyFans inheritance: how its owner’s death could reshape the porn money-making machine",
                "d": null,
                "l": "https://www.theguardian.com/news/ng-interactive/2026/mar/29/onlyfans-owners-leonid-radvinsky-death-porn-money-making-machine",
                "i": "https://i.guim.co.uk/img/media/6e74bd37dfdf85c25c830546badd4f8486c71601/0_900_4000_3200/master/4000.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "Europe‘Assault on justice’: how far-right attacks are threatening rule of law in Europe",
                "d": null,
                "l": "https://www.theguardian.com/world/ng-interactive/2026/mar/30/leaders-seeking-undermine-rule-of-law-europe",
                "i": "https://i.guim.co.uk/img/media/0f03d99ac50b162bb5e6dc15cf21a61e01336eef/1_0_4998_4000/master/4998.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "US-Israel war on IranAre fuel price increases making you cut back? We would like to hear from you",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/16/fuel-price-increases-we-would-like-to-hear-from-you",
                "i": "https://i.guim.co.uk/img/media/af1f246433f133a471967981e49ce9bad0cf4f7d/560_0_4583_3667/master/4583.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "LonelinessTell us: what has someone done that made you feel less lonely?",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/18/tell-us-what-has-someone-done-that-made-you-feel-less-lonely",
                "i": "https://i.guim.co.uk/img/media/1403715dd1623f2d9ab2ac060b2a2b632597e189/468_0_4680_3744/master/4680.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Shipping industryMaritime and port workers: how is the Middle East conflict affecting you?",
                "d": null,
                "l": "https://www.theguardian.com/business/2026/mar/04/maritime-and-port-workers-how-is-the-middle-east-conflict-affecting-you",
                "i": "https://i.guim.co.uk/img/media/0095f133164b12898aed21bab5e5871c7d1fa42c/388_0_2925_2340/master/2925.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Lollipop peopleShare your experiences of the job",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/19/lollipop-people-share-your-experiences-of-the-job",
                "i": "https://i.guim.co.uk/img/media/5f46ed3f6dd7ef4645bff1732200327da8b65300/241_0_3540_2832/master/3540.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Photos of the dayParades, art installations and ruined rooms filled with rubbleThe Guardian’s picture editors select photographs from around the world",
                "d": null,
                "l": "https://www.theguardian.com/artanddesign/gallery/2026/mar/30/parades-art-installations-and-ruined-rooms-filled-with-rubble-photos-of-the-day-monday",
                "i": "https://i.guim.co.uk/img/media/55d19dc827873c8241531e952c9c3955e9eed1aa/0_0_2112_1690/master/2112.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Oil set for record monthly gain – as it happened",
                "d": null,
                "l": "https://www.theguardian.com/world/live/2026/mar/30/iran-war-live-updates-trump-oil-kharg-island-houthis-israel-lebanon-middle-east",
                "i": null
            },
            {
                "h": "LiveMiddle East crisis live: oil spill warning after tanker attacked in Dubai; explosions in Tehran and Jerusalem amid wave of attacks",
                "d": null,
                "l": "https://www.theguardian.com/world/live/2026/mar/31/iran-latest-updates-trump-threats-oil-spill-dubai-tehran-jerusalem-strikes",
                "i": null
            },
            {
                "h": "Putin likely to stage another Salisbury-style attack, exiled oil tycoon says",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/putin-salisbury-style-attack-exiled-oligarch-mikhail-khodorkovsky",
                "i": null
            },
            {
                "h": "What readers are spending time with (Learn more)",
                "d": null,
                "l": "https://www.theguardian.com/info/2024/feb/28/what-is-the-deeply-read-list",
                "i": null
            },
            {
                "h": "‘Their teeth were actually pulled out!’ Reality TV moments so awful they should never have aired",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/worst-reality-tv-moments-mafs-big-brother-teeth-pulled-out",
                "i": null
            },
            {
                "h": "Scott Mills’s sudden sacking suggests BBC has made its mind up about him",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/scott-mills-sacking-appeal-exoneration-bbc",
                "i": null
            },
            {
                "h": "F1 must find answers to safety crisis after Bearman’s escape but there are no easy fixes",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/f1-safety-crisis-oliver-bearman-escape",
                "i": null
            },
            {
                "h": "US-Israel war on Iran",
                "d": null,
                "l": "https://www.theguardian.com/world/us-israel-war-on-iran",
                "i": null
            },
            {
                "h": "Middle East and north Africa",
                "d": null,
                "l": "https://www.theguardian.com/world/middleeast",
                "i": null
            }
        ],
        "img": [
            {
                "h": "SpainSpain closes airspace to US military over Iran war, widening rift with US",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/spain-closes-airspace-to-us-military-over-iran-war-widening-rift-with-us",
                "i": "https://i.guim.co.uk/img/media/678adf8fc7631c9984a55d7ef8fd78745e070bc7/278_0_2998_2399/master/2998.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AnalysisIslamabad talks signal emergence of new four-nation bloc in Middle East",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/egypt-pakistan-saudi-arabia-turkey-talks-embryo-new-order",
                "i": "https://i.guim.co.uk/img/media/ba03cf62184d60b9bf6454af5af30516585f910e/484_0_6340_5073/master/6340.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "LiveIsraelIsrael passes law to give death penalty to Palestinians convicted of lethal attacksKnesset approves measure that has been criticised by European countries and rights groups",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/israel-passes-law-death-penalty-palestinian-convicted-terrorists",
                "i": "https://i.guim.co.uk/img/media/042ed794017eccc21db3dbf9953e36d98430ca54/414_0_2068_1655/master/2068.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Trump administrationUS directs American embassies to wage campaign against foreign ‘hostility’ – with Musk’s help",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/embassies-campaign-marco-rubio-elon-musk",
                "i": "https://i.guim.co.uk/img/media/60a530942d3c439cbcd775eca5b698f42caec091/333_0_3333_2668/master/3333.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaChina to ban storing remains of dead in ‘bone ash apartments’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/china-bans-storing-ashes-apartments",
                "i": "https://i.guim.co.uk/img/media/11c9ae6746cc78fa4941d9dafb781d399d1b4c37/239_0_4551_3640/master/4551.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Cricket15-year-old prodigy Vaibhav Sooryavanshi smashes 15-ball IPL half century",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/31/vaibhav-sooryavanshi-ipl-team-age-15-ball-half-century",
                "i": "https://i.guim.co.uk/img/media/438c7ef47a41c6e5bd7d7849357546d7b6b2692b/259_0_5000_4000/master/5000.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Kid RockArmy investigates after two helicopters hovered by Kid Rock’s pool as he saluted",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/kid-rock-army-helicopters",
                "i": "https://i.guim.co.uk/img/media/bde392fafd135489b8fd2afd580c55d0d46e81df/331_0_3309_2648/master/3309.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaUS-based dissident artist put on trial in China over satirical Mao sculptures, says rights group",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/dissident-artist-gao-zhen-tried-china-satirical-mao-sculptures-rights-group",
                "i": "https://i.guim.co.uk/img/media/b1bbc5caec0cd2ecd899cbf9294b8ca6672df039/0_215_2006_1604/master/2006.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "VapingVaping likely to cause lung and oral cancer, Australian researchers find in new review of evidence",
                "d": null,
                "l": "https://www.theguardian.com/australia-news/2026/mar/31/vaping-lung-cancer-risk",
                "i": "https://i.guim.co.uk/img/media/e396cd5f2602fa5dd4ff20968646a71c70afed3c/210_0_2500_2000/master/2500.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Bob Dylan‘Extremely rare’ draft lyrics discovered inside Allen Ginsberg book",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/31/rare-bob-dylan-draft-lyrics-allen-ginsberg-book",
                "i": "https://i.guim.co.uk/img/media/7e8be763a6b5d83af85679475774a767231d72d0/88_5_3642_2912/master/3642.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "BoliviaSad faces all round as Bolivia’s clowns protest over decree threatening their livelihoods",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/bolivia-clown-protests-decree-school-holiday-parties",
                "i": "https://i.guim.co.uk/img/media/fd2657934760db931b0d22d7341ca8f3a2c52d9c/827_0_6251_5001/master/6251.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "'Doorstep of the future'Florida space coast cities abuzz before Nasa’s Artemis launchCape Canaveral and Titusville, long ghost towns after 1969 moon landing, have witnessed space industry ‘renaissance’",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/nasa-artemis-launch-florida",
                "i": "https://i.guim.co.uk/img/media/121bc1c1664a19f97ea1af477df454074fb75ecf/333_0_3333_2667/master/3333.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaThe ‘Third Front’: China resurrects Mao’s military capabilitiesAs ties with Washington sour, China is reviving a cold war strategy to defend against a US attack",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/third-front-china-mao-military-factories-defences",
                "i": "https://i.guim.co.uk/img/media/f2cbea844dac0a0ee7f364aadf395d33c7d37a97/315_0_4932_3948/master/4932.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘Women who speak out must be exterminated’The rising tide of digital violence facing Ethiopian activists",
                "d": null,
                "l": "https://www.theguardian.com/global-development/2026/mar/31/digital-violence-facing-ethiopian-women-activists-online",
                "i": "https://i.guim.co.uk/img/media/9dc04aa135116e42f9cf9ef8b0e6a1960dda4fdc/629_0_3943_3153/master/3943.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Oil crisisManila’s transport workers struggle to make ends meet as Philippines feels force of oil crisis",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/manilas-transport-workers-struggle-to-make-ends-meet-as-philippines-feels-force-of-oil-crisis",
                "i": "https://i.guim.co.uk/img/media/6ddbfd60cfece026fa38e9865640ce5e264ccb95/356_0_3563_2851/master/3563.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "James McAvoy‘I’ve been “that Scottish person”, reduced to a noise that comes out of my mouth’",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/31/james-mcavoy-scottish-glasgow-hollywood-x-men-hip-hop-hoax",
                "i": "https://i.guim.co.uk/img/media/5fabc8a0e677d81e8d83ca289196de07d2637da5/102_0_4398_5499/master/4398.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "David Attenborough‘We didn’t want to be preachy’: Naturalist’s unexpected new show – which might enrage cat lovers",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/31/david-attenborough-secret-garden-bbc-one-iplayer",
                "i": "https://i.guim.co.uk/img/media/17bc4d669ceadde98e1fa72b6f664a908f74a220/1286_0_2990_2392/master/2990.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FoodSami Tamimi’s recipes for slow-cooked lamb with spicy pickled lemon and jewelled Easter rice",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/31/slow-cooked-lamb-with-spicy-pickled-lemon-and-jewelled-easter-rice-recipes-sami-tamimi",
                "i": "https://i.guim.co.uk/img/media/5cba392cf834a19f836782427ab83a908336fa94/167_1256_5587_4470/master/5587.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "How to startDon’t stop at Duolingo, set realistic goals, balance skills: how to start learning a new language",
                "d": null,
                "l": "https://www.theguardian.com/wellness/2026/mar/30/how-to-learn-new-language",
                "i": "https://i.guim.co.uk/img/media/aa8b6e7c2356e7caa0eb095d6699b74c781f38c8/0_0_4000_3199/master/4000.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Stage‘If I didn’t have dwarfism, I’d probably be quite normcore’: Midgitte Bardot on sex, drag and street harassment",
                "d": null,
                "l": "https://www.theguardian.com/stage/2026/mar/30/dwarfisme-midgitte-bardot-tamm-reynolds-sex-drag-shooting-from-below",
                "i": "https://i.guim.co.uk/img/media/7fe3e76bf7d72b3b92d8432b416b17101bfb32b7/1210_211_4208_3366/master/4208.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Cosmetic surgery‘He can say he went to the gym’: people are pumping themselves with fat from corpses to perk up their pecs, boobs and butts",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/alloclae-zombie-filler-injectable-corpse-fat",
                "i": "https://i.guim.co.uk/img/media/911d5f4e8606a1fb7b47f5e8c38a1377bb814a64/436_399_2075_1660/master/2075.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Pass notesBarbie Dream Fest: why did the ‘ultimate fan event’ leave visitors fuming?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/barbie-dream-fest-why-did-the-ultimate-fan-event-leave-visitors-fuming",
                "i": "https://i.guim.co.uk/img/media/02a2e006aaee49b691347fa8d9b560c51f312bd9/1099_125_2366_1893/master/2366.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AI lectures, Old West folk heroes and Mark Twain: what is Bob Dylan up to joining Patreon?Alexis Petridis",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/ai-lectures-old-west-folk-heroes-and-mark-twain-what-is-bob-dylan-up-to-joining-patreon",
                "i": "https://i.guim.co.uk/img/media/744e26cb37657b3e8af15efb34b986339c75715b/24_0_2962_2370/master/2962.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Expat influencers sold Dubai to the world and were paid to look the other way. Now the dream is crumblingBrigid DelaneyThe Maseratis are borrowed, the helicopters rented by the hour. But deep down Dubai is a lonely place, built by oppressed people",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/31/dubai-influencers-expats-denial-middle-east-crisis",
                "i": "https://i.guim.co.uk/img/media/05b47e119ca879f7848fdf1caff215a4ff9cb46e/435_0_4259_3407/master/4259.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘If my boyfriend did what my pastor did, I believe police could investigate’. The campaign to close a serious gap in UK law Barbara Speed",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/31/uk-law-gap-police-investigate-coercive-control",
                "i": "https://i.guim.co.uk/img/uploads/2022/11/05/Barbara_Speed,_L.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Never mind leading the free world, if Donald Trump were your ageing father, when would you take away his car keys?Gaby Hinsliff",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/donald-trump-leader-of-the-free-world-president-safeguards",
                "i": "https://i.guim.co.uk/img/uploads/2017/10/06/Gaby-Hinsliff,-L.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Trump is fighting a ‘boomer war’ in Iran: a relic unpopular with anyone under 60Stephen Wertheim",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/trump-boomer-war-iran",
                "i": "https://i.guim.co.uk/img/uploads/2023/11/15/Sidney_Blumenthal.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Ben JenningsDonald Trump and the moon missionIt’s only a few days until Artemis II is due to launch, taking four astronauts on a voyage around our nearest neighbour",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/picture/2026/mar/30/ben-jennings-donald-trump-moon-mission-cartoon",
                "i": "https://i.guim.co.uk/img/media/a1e416a23df89ceae9a7d8d347eb670a331fc958/0_0_5000_4000/master/5000.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Barney RonayTudor has gone but Spurs are still hollow, confused and in deep trouble",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/tottenham-igor-tudor-relegation-battle-premier-league",
                "i": "https://i.guim.co.uk/img/media/90cb43bcda3b8361d225416d3b811eced851b80b/292_0_2917_2333/master/2917.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "MercedesWolff says Antonelli and Russell are ‘off the leash’ to race … for now",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/mercedes-wolff-antonelli-russell-f1",
                "i": "https://i.guim.co.uk/img/media/56dda0f8a1471c7c3dd9097f46bfad836daa07bb/1091_204_3153_2522/master/3153.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "OlympicsLA 2028 Games organisers say 1m tickets will be available for $28OlympicsSemenya labels sex verification tests ‘a disrespect for women’",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/la-2028-olympics-ticket-prices",
                "i": "https://i.guim.co.uk/img/media/5735a1ed7eb20050bfb8093cb7b616e3817bb68d/390_0_3500_2800/master/3500.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AnalysisEngland have plenty to prove against Japan after drab Uruguay draw",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/england-thomas-tuchel-japan-uruguay-wembley-world-cup",
                "i": "https://i.guim.co.uk/img/media/bd28acdec0a30de360071ac12f8f44c9ec2c51b0/454_226_4164_3332/master/4164.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Boxing interview‘Boxing is a dirty business, like politics, bro’: Derek Chisora on Nigel Farage, brain damage and burgers",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/boxing-politics-derek-chisora-on-nigel-farage-brain-damage-burgers",
                "i": "https://i.guim.co.uk/img/media/967793b8ab86f68a11770059d65cb76cede8733f/2942_264_4994_3995/master/4994.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "World Cup 2026Amnesty International warns Fifa World Cup risks becoming ‘stage for repression’",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/fifa-world-cup-amnesty-international-donald-trump-ice-human-rights",
                "i": "https://i.guim.co.uk/img/media/9c72441abdc360776f7d1ea2bf859e0bce8af984/2042_47_5448_4358/master/5448.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AFLNorth Melbourne's Xerri banned for three games over ‘disgraceful’ blood smear",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/31/afl-player-tristan-xerri-handed-three-game-suspension-for-disgraceful-blood-smear",
                "i": "https://i.guim.co.uk/img/media/1083eb7d2a66456bbf520e7911ff9fba61bb368c/110_0_2875_2300/master/2875.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Drink in the jeopardy of the World Cup playoffs, it’s the last we’ll get for a bitJonathan Wilson",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/world-cup-playoffs-jeopardy",
                "i": "https://i.guim.co.uk/img/media/6d7eb379d7f8528074cbee15461ac53271b70f56/0_3300_5000_4000/master/5000.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "WorldAir Canada CEO to resign after backlash to video tribute of pilots killed in crashMichael Rousseau faced mockery for speaking English and not French while addressing fatal LaGuardia airport crash",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/air-canada-ceo-resignation",
                "i": "https://i.guim.co.uk/img/media/464ed964cfe7d37b48fa4ff071b7cc221972ab34/250_0_2500_2000/master/2500.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Russia-Ukraine war at a glanceAllies asked Kyiv about reducing attacks on Russian energy sector, Zelenskyy says",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/ukraine-war-briefing-allies-asked-kyiv-about-reducing-attacks-on-russian-energy-sector-zelenskyy-says",
                "i": "https://i.guim.co.uk/img/media/09b6bcfe6394c4326cbe08e0c3a1f36a7bfdd068/1122_616_6082_4866/master/6082.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "GermanyTV star’s AI porn allegations spark national debate in Germany",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/collien-fernandes-deepfake-porn-allegations-digital-violence-against-women",
                "i": "https://i.guim.co.uk/img/media/63ea00ecd05cf8564d052609ffa06d1d480458ce/1048_0_2793_2234/master/2793.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "UFOsJD Vance says aliens are ‘demons’ and details obsession with UFOs",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/jd-vance-alien-ufo-are-demons",
                "i": "https://i.guim.co.uk/img/media/ddfa2f9b860683033c28d3ff249ee353d67f8225/683_0_6827_5464/master/6827.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FortniteCEO of Epic Games apologizes after laying off employee with terminal brain cancer",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/30/epic-games-fortnite-ceo-apologizes-lay-off",
                "i": "https://i.guim.co.uk/img/media/e0f1099754fd8c81e1a7003cb082d9995cc0de3c/36_0_3334_2668/master/3334.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Climate crisis & environment",
                "d": null,
                "l": "https://www.theguardian.com/environment/climate-crisis",
                "i": "https://i.guim.co.uk/img/media/e657d9fbea063d4b3306c84eaf63aae14e9aa81b/0_371_1383_1106/master/1383.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "OvertourismVanuatu Indigenous leaders raise concerns over plans to build resort for cruise tourists",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/vanuatu-indigenous-leaders-lelepa-cruise-resort",
                "i": "https://i.guim.co.uk/img/media/7529040683c2c618694b55f8483b9620bdb3a46d/0_185_1821_1456/master/1821.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "EnvironmentI discovered the elusive chestnut mining bee in New York after a gap of 119 years",
                "d": null,
                "l": "https://www.theguardian.com/environment/2026/mar/30/i-discovered-chestnut-mining-bee-new-york-molly-jacobson-aoe",
                "i": "https://i.guim.co.uk/img/media/98e844ae0da0a704b27eb622a292711b1de40b39/196_0_1920_1536/master/1920.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "USDemand for hydropower surges as Trump clamps down on clean energy",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/hydropower-great-lakes-clean-energy",
                "i": "https://i.guim.co.uk/img/media/21b4d3fd5eb29e85ac1894250eab5708ee2a8697/281_0_2800_2241/master/2800.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Tip us offShare stories with the Guardian securely and confidentially",
                "d": null,
                "l": "https://theguardian.com/tips",
                "i": "https://i.guim.co.uk/img/media/a86bc65764ceccd948629bcac9716874da8e8e88/226_0_3307_2647/master/3307.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "How we made‘After one gig, someone stole my car with my dole money in it’: Morcheeba on how they made The Sea",
                "d": null,
                "l": "https://www.theguardian.com/culture/2026/mar/30/car-dole-money-morcheeba-on-how-they-made-the-sea",
                "i": "https://i.guim.co.uk/img/media/1e40082c7b3f837f420ac113d18651a43ba23fe4/164_0_2573_2058/master/2573.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FilmMary Beth Hurt, star of Interiors and The World According to Garp, dies aged 79",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/mary-beth-hurt-interiors-world-according-to-garp-dies-aged-79",
                "i": "https://i.guim.co.uk/img/media/5a91a47f2e9e0e7361b58db4b39a7e483a59bdef/0_312_2340_1872/master/2340.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmQ review – freedom, lies and transgressions in emotional fallout from a secretive Muslim women’s movement",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/q-review-al-qubaysiat-secretive-muslim-women-order",
                "i": "https://i.guim.co.uk/img/media/d12a5a59ffb27e7b31e2ad1353cee272cffe3407/296_0_1136_909/master/1136.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "My feelgood movie‘Nostalgic glint of adventure’: why The Beach is my feelgood movie",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/my-feelgood-movie-the-beach-leonardo-dicaprio-danny-boyle",
                "i": "https://i.guim.co.uk/img/media/0224e16a2949c58d0e88a2bdab1dc29abae4c90b/599_0_2439_1952/master/2439.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmNight Stage review – public sex enthusiasm the key to extravagant and subversive erotic thriller",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/night-stage-review-public-sex-enthusiasm-the-key-to-extravagant-and-subversive-erotic-thriller",
                "i": "https://i.guim.co.uk/img/media/dfd4880a3de29d1627c49178895a7499f3e07f4f/775_0_1834_1468/master/1834.png?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "MusicThe nightmarish sounds of Squid Game composer Jung Jae-il: ‘Having no identity very much defines my identity’",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/31/squid-game-composer-jung-jae-il",
                "i": "https://i.guim.co.uk/img/media/b7b0b7e59fbb867ed8c3e89348a7e423d5b49fca/0_152_3333_2664/master/3333.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Music‘African people are surreal’: songwriter and blues poet Aja Monet on Black resistance and love as spiritual warfare",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/aja-monet-the-color-of-rain-black-poetry-spiritual-warfare-and-love",
                "i": "https://i.guim.co.uk/img/media/0fa8fdcc0caaa96ed75c3959e062186739143ab0/307_0_5396_4317/master/5396.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘I felt betrayed, naked’Did a prize-winning novelist steal a woman’s life story? – podcast",
                "d": null,
                "l": "https://www.theguardian.com/news/audio/2026/mar/30/i-felt-betrayed-naked-did-a-prize-winning-novelist-steal-a-womans-life-story-podcast",
                "i": "https://i.guim.co.uk/img/uploads/2021/01/22/AudioLongReadJan2021.jpg?width=120&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "My cultural awakeningI thought I’d been coping with my sister’s death – a Taylor Swift song showed me I hadn’t",
                "d": null,
                "l": "https://www.theguardian.com/culture/2026/mar/28/my-cultural-awakening-taylor-swift-evermore-marjorie-helped-me-process-my-sisters-death",
                "i": "https://i.guim.co.uk/img/media/bce05801b89be7a6427cdb14056639022f611170/11_0_3798_3038/master/3798.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Book of the dayMonsters in the Archives by Caroline Bicks review – the writing secrets of Stephen King",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/30/monsters-in-the-archives-by-caroline-bicks-review-the-writing-secrets-of-stephen-king",
                "i": "https://i.guim.co.uk/img/media/8a25104d6eb400a4982f362593976618f5be63d8/155_0_3056_2443/master/3056.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Books‘Serve, smile, procreate’: Yesteryear author Caro Claire Burke on the rise of the tradwife",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/29/serve-smile-procreate-yesteryear-author-caro-claire-burke-on-the-rise-of-the-tradwife",
                "i": "https://i.guim.co.uk/img/media/dcc86c867972af13ae9a669e2dcad8cbc24ec0e7/218_0_2863_2291/master/2863.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FictionLázár by Nelio Biedermann review – a Hungarian epic from a 22-year-old author",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/30/lazar-by-nelio-biedermann-review-a-hungarian-epic-from-a-22-year-old-author",
                "i": "https://i.guim.co.uk/img/media/bec6e5f99b8556e3cdccb20d5f2b1d71ff987c5c/66_1992_4946_3955/master/4946.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AI‘Soon publishers won’t stand a chance’: literary world in struggle to detect AI-written books",
                "d": null,
                "l": "https://www.theguardian.com/technology/2026/mar/29/ai-written-books-novel-shy-girl-publishers",
                "i": "https://i.guim.co.uk/img/media/afaa3fc95e83972c212efc38990efd58420f7582/371_0_5971_4781/master/5971.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Stop the world, I want to get off and run a video rental store in the 1990sDominik Diamond",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/27/retro-rewind-video-rental-retail-sim",
                "i": "https://i.guim.co.uk/img/media/f676cbf5223de89f03f448afde220ddf8568e7bd/101_0_1350_1080/master/1350.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The creator of Fortnite has laid off more than 1,000 staff – despite billions in revenueKeith Stuart",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/25/fortnite-staff-layoffs-redundancies-epic-games",
                "i": "https://i.guim.co.uk/img/uploads/2017/10/06/Keith-Stuart,-R.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Pushing ButtonsMy ​quest to ​preserve VHS-​era ​gaming ​culture​, one eBay bid at a time",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/25/my-quest-to-preserve-vhs-era-video-culture-one-ebay-bid-at-a-time",
                "i": "https://i.guim.co.uk/img/media/2925221df421c81e487e31fc945afbd31c3289cb/108_0_4800_3840/master/4800.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Survival horrorResident Evil at 30: how Capcom’s horror opus has survived and thrived",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/20/resident-evil-30-years-history-video-game",
                "i": "https://i.guim.co.uk/img/media/f20fd038ced3f547c84907f125891d585c247f02/387_0_2700_2160/master/2700.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Dua LipaDua Lipa to curate London literature festival at Southbank Centre",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/dua-lipa-to-curate-london-literature-festival-at-southbank-centre",
                "i": "https://i.guim.co.uk/img/media/2ec9e052755f59a6d5d2236e4f0d507ad4d39bb5/418_0_4164_3333/master/4164.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Design‘Every child wants to find joy’: the scheme designing playground equipment for disaster zones",
                "d": null,
                "l": "https://www.theguardian.com/artanddesign/2026/mar/30/playrise-modular-timber-playground-equipment-disaster-zones",
                "i": "https://i.guim.co.uk/img/media/b265b9125f992c48cc74b02f2948804b867671f7/0_0_8736_6989/master/8736.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmCorey Feldman speaks out about Rob Reiner Oscars tribute snub: ‘Like a family reunion I wasn’t invited to’",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/corey-feldman-speaks-out-about-rob-reiner-oscars-tribute-snub-like-a-family-reunion-i-wasnt-invited-to",
                "i": "https://i.guim.co.uk/img/media/c38581f2dae95c2cfe5725b4e5d9ae54420eb16e/937_0_6675_5343/master/6675.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Sydney SweeneyKim Novak says Sydney Sweeney is ‘totally wrong to play me’ in biopic",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/kim-novak-sydney-sweeney-wrong-casting-biopic-sammy-davis-jr-scandalous",
                "i": "https://i.guim.co.uk/img/media/8077945a657ed9c1c8d25d394878d010df2453c9/139_411_1361_1089/master/1361.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The one change that workedI took off my headphones – and noticed a stranger in peril",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/i-took-off-my-headphones-and-noticed-a-stranger-in-peril",
                "i": "https://i.guim.co.uk/img/media/7a50c35f66f4aaad564d694c88fb3eada5bc458e/312_0_9375_7500/master/9375.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "TravelZoning in on Marolles, Brussels: ‘A friendly, cosmopolitan village where everyone is welcome’",
                "d": null,
                "l": "https://www.theguardian.com/travel/2026/mar/30/marolles-brussels-cosmopolitan-village",
                "i": "https://i.guim.co.uk/img/media/6ebc96b54d35d7ba69541cbd1ae0f0a06ed7922f/59_94_6260_5009/master/6260.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FoodCarrot crumble and sprouting broccoli with almond butter: Chantelle Nicholson’s vegetable recipes for Easter",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/vegetarian-easter-recipes-carrot-crumble-sprouting-broccoli-almond-butter-chantelle-nicholson",
                "i": "https://i.guim.co.uk/img/media/3b8e161e1d06a286161bd6d8eecbdbcd89406b27/33_663_3664_2931/master/3664.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Quick and easyRukmini Iyer’s quick and easy recipe for artichoke, olive and feta pithivier",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/artichoke-olive-feta-pithivier-quick-and-easy-recipe-rukmini-iyer",
                "i": "https://i.guim.co.uk/img/media/303dd875ca70c82daef6a7065b92eb9183b52bc2/0_3735_5760_4608/master/5760.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Passover recipesMatzo brei brunch and charoset ice-cream: Monday Morning Cooking Club’s modern Passover recipes",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/matzo-brei-brunch-charoset-ice-cream-passover-recipes",
                "i": "https://i.guim.co.uk/img/media/1c743b2d349122b5b5c45c3e8afb403bbbaf7fcc/0_502_3712_2967/master/3712.png?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Felicity Cloake's masterclassHow to make Easter chocolate nests",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/29/how-to-make-easter-chocolate-nests-recipe-felicity-cloake",
                "i": "https://i.guim.co.uk/img/media/a36eb416c9662a9c63a5a6a27aa38931979d11d9/504_2688_3783_3025/master/3783.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Becky Barnicoat on millennial lifeCan Vinted help me look more gen Z? - cartoon",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/picture/2026/mar/28/can-vinted-help-me-look-more-gen-z-becky-barnicoat-cartoon",
                "i": "https://i.guim.co.uk/img/media/6e81174c3a4633b53f2131ac8160e0c3cdb3c3cf/1_0_1350_1080/master/1350.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChanelMatthieu Blazy’s hit Chanel look is heading for the high street",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/27/matthieu-blazy-chanel-collection-high-street",
                "i": "https://i.guim.co.uk/img/media/7f2e5aab3b16fddf79244e59492db020fcff27be/1498_159_3423_2740/master/3423.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fashion StatementWhen a ​football manager’s ​wardrobe ​says ​more ​than ​his​ tactics",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/26/when-a-football-managers-wardrobe-says-more-than-his-tactics",
                "i": "https://i.guim.co.uk/img/media/73d6f499e6b86a65813cb4b8f6af7fe669a5124b/382_0_4018_3214/master/4018.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Return of the toupee‘Go in bald and walk out with best hair you’ve ever had’",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/26/bald-toupee-hair-transplants-hairpieces-glued",
                "i": "https://i.guim.co.uk/img/media/d6e60333d0c700d5c81b84850167aa3dbe7681cf/0_1671_5396_4315/master/5396.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Relationships‘I thought, what the hell have I done?’: the people who moved abroad for love – and regretted it",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/emigrate-partner-moved-abroad-love-regret",
                "i": "https://i.guim.co.uk/img/media/99d404cb7b9ccdf6a91b82944240761e9d385545/732_614_4295_3437/master/4295.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "This is how we do itMy orgasms have become more intense since I had a baby",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/this-is-how-we-do-it-my-orgasms-have-become-more-intense-since-i-had-a-baby",
                "i": "https://i.guim.co.uk/img/media/b77e927407765dd19f862d86542addc66099cafb/0_0_1999_1600/master/1999.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Ask Annalisa BarbieriI’m 18 and don’t feel physically attracted to anyone. Will this ever change?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/not-physically-attracted-to-anyone-annalisa-barbieri",
                "i": "https://i.guim.co.uk/img/media/3dfc273499147d5a95c3a25077e87dfe1b7a27de/1490_0_7808_6250/master/7808.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Blind dateBlind date: ‘It was truly a great first date’",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/28/blind-date-adam-tina",
                "i": "https://i.guim.co.uk/img/media/91aaf94c5bef657782d073dcd1a3fe455d52bad1/0_0_5000_4000/master/5000.png?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "HealthIs it true that … you can never eat too much fibre?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/is-it-true-that-you-can-never-eat-too-much-fibre-fibremaxxing",
                "i": "https://i.guim.co.uk/img/media/3e2fa16a2bcd7df6dd4bd2a13f911d4080c3fe28/109_139_1335_1068/master/1335.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fitness‘The highs are extremely high – but the lows are extremely low’: when working out becomes an addiction",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/working-out-exercise-addiction-signs",
                "i": "https://i.guim.co.uk/img/media/e0ea60168ad74214b9b8b3522f5046a30c216e27/107_0_5437_4349/master/5437.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Less stuff, more joySeven lessons from ‘enoughfluencers’ on how to live a happier, simpler life",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/27/lessons-from-enoughfluencers-how-to-live-happier-simpler-life",
                "i": "https://i.guim.co.uk/img/media/7b1f2f34dbc40686f5fa98db44b22c09cd6862df/873_3532_7358_5884/master/7358.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "In defence of dropping dead: the burden of extended care for aged parents is a heavy new phenomenon Lucinda Holdforth",
                "d": null,
                "l": "https://www.theguardian.com/science/2026/mar/28/burden-of-extended-care-for-aged-parents-new-phenomenon",
                "i": "https://i.guim.co.uk/img/media/ea38f480dcfd2e039d4620a84b88c1fe42c33d04/553_0_7389_5912/master/7389.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fashion‘Double standards’: Instagram removes Erin O’Connor’s pregnancy photos again",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/29/erin-oconnor-says-instagram-removed-pregnancy-photo-nudity-breach",
                "i": "https://i.guim.co.uk/img/media/da81d5907803e1fcbc1f083cceb9050eb976a03f/222_1134_1984_1586/master/1984.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Alex Bellos's Monday puzzleDid you solve it? R y clvr ngh t rd ths sntnc?",
                "d": null,
                "l": "https://www.theguardian.com/science/2026/mar/30/did-you-solve-it-r-y-clvr-ngh-t-rd-ths-sntnc",
                "i": "https://i.guim.co.uk/img/media/17225eb95578a54484d0d2a7b827243f15efadf1/1589_580_2303_1842/master/2303.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "RelationshipsThe pet I’ll never forget: Merlin the therapy sheep",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/the-pet-ill-never-forget-merlin-the-therapy-sheep",
                "i": "https://i.guim.co.uk/img/media/c4d6790ca630ee0f6a9bfbaba80ea9b287c145b4/0_618_2316_1853/master/2316.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "CaliforniaNo tuition, no grades, no power grid: why are people flocking to a ‘college’ in the middle of the desert?",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/29/mars-college-california-campus",
                "i": "https://i.guim.co.uk/img/media/6d1d9e58feed78605c33c34b06c5838f63f247d8/415_0_2915_2333/master/2915.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The ‘self-deportee’ hounded out of the US to Mexico‘There are days when I feel literally insane’",
                "d": null,
                "l": "https://www.theguardian.com/world/ng-interactive/2026/mar/24/self-deportation-los-angeles-mexico-trump-immigration",
                "i": "https://i.guim.co.uk/img/media/f868a652078dac0f90df268a30fb5b872c5f4b4f/242_0_1350_1080/master/1350.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Africa‘Prosthetics aren’t made for people like us’: the brothers creating innovative artificial limbs for Africans",
                "d": null,
                "l": "https://www.theguardian.com/global-development/2026/mar/30/prosthetics-brothers-creating-innovative-artificial-limbs-for-africans",
                "i": "https://i.guim.co.uk/img/media/8b5c677ce9555d5a58a8dd70989e4e11264936d9/668_0_5000_4000/master/5000.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "OnlyFansThe OnlyFans inheritance: how its owner’s death could reshape the porn money-making machine",
                "d": null,
                "l": "https://www.theguardian.com/news/ng-interactive/2026/mar/29/onlyfans-owners-leonid-radvinsky-death-porn-money-making-machine",
                "i": "https://i.guim.co.uk/img/media/6e74bd37dfdf85c25c830546badd4f8486c71601/0_900_4000_3200/master/4000.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "Europe‘Assault on justice’: how far-right attacks are threatening rule of law in Europe",
                "d": null,
                "l": "https://www.theguardian.com/world/ng-interactive/2026/mar/30/leaders-seeking-undermine-rule-of-law-europe",
                "i": "https://i.guim.co.uk/img/media/0f03d99ac50b162bb5e6dc15cf21a61e01336eef/1_0_4998_4000/master/4998.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "US-Israel war on IranAre fuel price increases making you cut back? We would like to hear from you",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/16/fuel-price-increases-we-would-like-to-hear-from-you",
                "i": "https://i.guim.co.uk/img/media/af1f246433f133a471967981e49ce9bad0cf4f7d/560_0_4583_3667/master/4583.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "LonelinessTell us: what has someone done that made you feel less lonely?",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/18/tell-us-what-has-someone-done-that-made-you-feel-less-lonely",
                "i": "https://i.guim.co.uk/img/media/1403715dd1623f2d9ab2ac060b2a2b632597e189/468_0_4680_3744/master/4680.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Shipping industryMaritime and port workers: how is the Middle East conflict affecting you?",
                "d": null,
                "l": "https://www.theguardian.com/business/2026/mar/04/maritime-and-port-workers-how-is-the-middle-east-conflict-affecting-you",
                "i": "https://i.guim.co.uk/img/media/0095f133164b12898aed21bab5e5871c7d1fa42c/388_0_2925_2340/master/2925.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Lollipop peopleShare your experiences of the job",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/19/lollipop-people-share-your-experiences-of-the-job",
                "i": "https://i.guim.co.uk/img/media/5f46ed3f6dd7ef4645bff1732200327da8b65300/241_0_3540_2832/master/3540.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Photos of the dayParades, art installations and ruined rooms filled with rubbleThe Guardian’s picture editors select photographs from around the world",
                "d": null,
                "l": "https://www.theguardian.com/artanddesign/gallery/2026/mar/30/parades-art-installations-and-ruined-rooms-filled-with-rubble-photos-of-the-day-monday",
                "i": "https://i.guim.co.uk/img/media/55d19dc827873c8241531e952c9c3955e9eed1aa/0_0_2112_1690/master/2112.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            }
        ],
        "noImg": [
            {
                "h": "Tanker attackKuwaiti tanker hit by Iranian attack in Dubai port, raising oil spill fears",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/kuwaiti-tanker-hit-by-iranian-attack-in-dubai-port-raising-oil-spill-fears",
                "i": null
            },
            {
                "h": "US-Israel war on IranTrump threatens to ‘obliterate’ Iran’s energy grid if ceasefire not reached ‘shortly’",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/trump-threatens-to-obliterate-irans-energy-grid-if-ceasefire-not-reached-shortly",
                "i": null
            },
            {
                "h": "USHow could US forcibly reopen strait of Hormuz and what are the risks?",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/how-could-us-forcibly-reopen-strait-of-hormuz-iran-what-are-the-risks",
                "i": null
            },
            {
                "h": "Donald Trump‘Battle of the titans’: Trump’s distorted reality on Iran war runs into a brick wall",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/trump-iran-war-reality",
                "i": null
            },
            {
                "h": "Trump’s Iran war is holding him hostageSidney Blumenthal",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/trump-iran-war",
                "i": null
            },
            {
                "h": "The Guardian viewTrump’s Iran war: escalation without end",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/the-guardian-view-on-trumps-iran-war-escalation-without-end",
                "i": null
            },
            {
                "h": "Football DailyTottenham embrace the chaos in bid to stop slide into Championship",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/tottenham-hotspur-chaos-football-daily-newsletter",
                "i": null
            },
            {
                "h": "Football WeeklyEngland disappoint and the Tudor era is over at Spurs",
                "d": null,
                "l": "https://www.theguardian.com/football/video/2026/mar/30/england-disappoint-and-the-tudor-era-is-over-at-spurs-football-weekly",
                "i": null
            },
            {
                "h": "Japan GPDrivers demand urgent action after Bearman’s ‘scary’ crash",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/29/f1-drivers-urgent-action-oliver-bearman-scary-crash-japan-grand-prix",
                "i": null
            },
            {
                "h": "CricketOverseas signing leaves one-day final early to catch flight to England",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/worcestershire-overseas-signing-beyers-swanepoel-leaves-one-day-final-early-to-catch-flight-to-england-cricket",
                "i": null
            },
            {
                "h": "OlympicsSemenya labels sex verification tests ‘a disrespect for women’",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/29/caster-semenya-olympic-gender-verification-tests-disrespect-for-women",
                "i": null
            },
            {
                "h": "FootballJapan head to Wembley ready to show they’re the real deal",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/japan-england-wembley-friendly-world-cup-2026",
                "i": null
            },
            {
                "h": "World Cup 2026Do you live in a host city? We’d love you to hear your stories",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/world-cup-2026-mood-host-cities-world-cup-mexico-canada-us",
                "i": null
            },
            {
                "h": "Weather trackerThunderstorms drench UAE and Saudi Arabia",
                "d": null,
                "l": "https://www.theguardian.com/environment/2026/mar/30/weather-tracker-thunderstorms-uae-united-arab-emirates-saudi-arabia",
                "i": null
            },
            {
                "h": "UKCourt of appeal says it cannot rule on which identical twin fathered a child",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/30/court-of-appeal-says-it-cannot-rule-on-which-identical-twin-fathered-a-child",
                "i": null
            },
            {
                "h": "British SteelBritish Steel on track to be fully nationalised within weeks",
                "d": null,
                "l": "https://www.theguardian.com/business/2026/mar/30/british-steel-on-track-to-be-fully-nationalised-within-weeks",
                "i": null
            },
            {
                "h": "ImmigrationSmall boats deal between France and UK is on verge of collapse",
                "d": null,
                "l": "https://www.theguardian.com/uk-news/2026/mar/30/uk-france-beach-patrol-deal-intercept-small-boats-negotiations-deadlocked",
                "i": null
            },
            {
                "h": "BBCBBC accused of making ‘propaganda’ films for Saudi sovereign wealth fund",
                "d": null,
                "l": "https://www.theguardian.com/media/2026/mar/30/bbc-accused-making-propaganda-films-saudi-arabia-sovereign-wealth-fund",
                "i": null
            },
            {
                "h": "Mohamed Al FayedHarrods’ closure of compensation scheme for survivors of alleged sexual abuse called ‘neither fair nor just’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/harrods-closure-of-compensation-scheme-for-survivors-of-alleged-sexual-abuse-called-neither-fair-nor-just",
                "i": null
            },
            {
                "h": "ICE José Guadalupe Ramos, a Mexican national, dies in ICE detention in LA",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/mexican-man-dies-ice-detention-los-angeles",
                "i": null
            },
            {
                "h": "Canada Avi Lewis, elected to lead Canada’s New Democratic party, promises ‘NDP comeback’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/canada-avi-lewis-elected-new-democratic-party",
                "i": null
            },
            {
                "h": "EUFive EU governments found to ‘consistently’ dismantle rule of law",
                "d": null,
                "l": "https://www.theguardian.com/law/2026/mar/30/five-eu-governments-consistently-dismantle-rule-of-law-finds-civil-liberties-union-for-europe",
                "i": null
            },
            {
                "h": "Television Laura Dern to star in Epstein investigation limited series from Adam McKay",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/laura-dern-epstein-series-adam-mckay",
                "i": null
            },
            {
                "h": "Oil set for record monthly gain – as it happened",
                "d": null,
                "l": "https://www.theguardian.com/world/live/2026/mar/30/iran-war-live-updates-trump-oil-kharg-island-houthis-israel-lebanon-middle-east",
                "i": null
            },
            {
                "h": "LiveMiddle East crisis live: oil spill warning after tanker attacked in Dubai; explosions in Tehran and Jerusalem amid wave of attacks",
                "d": null,
                "l": "https://www.theguardian.com/world/live/2026/mar/31/iran-latest-updates-trump-threats-oil-spill-dubai-tehran-jerusalem-strikes",
                "i": null
            },
            {
                "h": "Putin likely to stage another Salisbury-style attack, exiled oil tycoon says",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/putin-salisbury-style-attack-exiled-oligarch-mikhail-khodorkovsky",
                "i": null
            },
            {
                "h": "What readers are spending time with (Learn more)",
                "d": null,
                "l": "https://www.theguardian.com/info/2024/feb/28/what-is-the-deeply-read-list",
                "i": null
            },
            {
                "h": "‘Their teeth were actually pulled out!’ Reality TV moments so awful they should never have aired",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/worst-reality-tv-moments-mafs-big-brother-teeth-pulled-out",
                "i": null
            },
            {
                "h": "Scott Mills’s sudden sacking suggests BBC has made its mind up about him",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/scott-mills-sacking-appeal-exoneration-bbc",
                "i": null
            },
            {
                "h": "F1 must find answers to safety crisis after Bearman’s escape but there are no easy fixes",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/f1-safety-crisis-oliver-bearman-escape",
                "i": null
            },
            {
                "h": "US-Israel war on Iran",
                "d": null,
                "l": "https://www.theguardian.com/world/us-israel-war-on-iran",
                "i": null
            },
            {
                "h": "Middle East and north Africa",
                "d": null,
                "l": "https://www.theguardian.com/world/middleeast",
                "i": null
            }
        ],
        "descImg": [],
        "descNoImg": [],
        "noDesc": [
            {
                "h": "SpainSpain closes airspace to US military over Iran war, widening rift with US",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/spain-closes-airspace-to-us-military-over-iran-war-widening-rift-with-us",
                "i": "https://i.guim.co.uk/img/media/678adf8fc7631c9984a55d7ef8fd78745e070bc7/278_0_2998_2399/master/2998.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Tanker attackKuwaiti tanker hit by Iranian attack in Dubai port, raising oil spill fears",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/kuwaiti-tanker-hit-by-iranian-attack-in-dubai-port-raising-oil-spill-fears",
                "i": null
            },
            {
                "h": "US-Israel war on IranTrump threatens to ‘obliterate’ Iran’s energy grid if ceasefire not reached ‘shortly’",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/trump-threatens-to-obliterate-irans-energy-grid-if-ceasefire-not-reached-shortly",
                "i": null
            },
            {
                "h": "USHow could US forcibly reopen strait of Hormuz and what are the risks?",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/how-could-us-forcibly-reopen-strait-of-hormuz-iran-what-are-the-risks",
                "i": null
            },
            {
                "h": "AnalysisIslamabad talks signal emergence of new four-nation bloc in Middle East",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/egypt-pakistan-saudi-arabia-turkey-talks-embryo-new-order",
                "i": "https://i.guim.co.uk/img/media/ba03cf62184d60b9bf6454af5af30516585f910e/484_0_6340_5073/master/6340.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Donald Trump‘Battle of the titans’: Trump’s distorted reality on Iran war runs into a brick wall",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/trump-iran-war-reality",
                "i": null
            },
            {
                "h": "LiveIsraelIsrael passes law to give death penalty to Palestinians convicted of lethal attacksKnesset approves measure that has been criticised by European countries and rights groups",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/israel-passes-law-death-penalty-palestinian-convicted-terrorists",
                "i": "https://i.guim.co.uk/img/media/042ed794017eccc21db3dbf9953e36d98430ca54/414_0_2068_1655/master/2068.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Trump administrationUS directs American embassies to wage campaign against foreign ‘hostility’ – with Musk’s help",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/embassies-campaign-marco-rubio-elon-musk",
                "i": "https://i.guim.co.uk/img/media/60a530942d3c439cbcd775eca5b698f42caec091/333_0_3333_2668/master/3333.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaChina to ban storing remains of dead in ‘bone ash apartments’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/china-bans-storing-ashes-apartments",
                "i": "https://i.guim.co.uk/img/media/11c9ae6746cc78fa4941d9dafb781d399d1b4c37/239_0_4551_3640/master/4551.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Cricket15-year-old prodigy Vaibhav Sooryavanshi smashes 15-ball IPL half century",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/31/vaibhav-sooryavanshi-ipl-team-age-15-ball-half-century",
                "i": "https://i.guim.co.uk/img/media/438c7ef47a41c6e5bd7d7849357546d7b6b2692b/259_0_5000_4000/master/5000.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Kid RockArmy investigates after two helicopters hovered by Kid Rock’s pool as he saluted",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/kid-rock-army-helicopters",
                "i": "https://i.guim.co.uk/img/media/bde392fafd135489b8fd2afd580c55d0d46e81df/331_0_3309_2648/master/3309.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaUS-based dissident artist put on trial in China over satirical Mao sculptures, says rights group",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/dissident-artist-gao-zhen-tried-china-satirical-mao-sculptures-rights-group",
                "i": "https://i.guim.co.uk/img/media/b1bbc5caec0cd2ecd899cbf9294b8ca6672df039/0_215_2006_1604/master/2006.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "VapingVaping likely to cause lung and oral cancer, Australian researchers find in new review of evidence",
                "d": null,
                "l": "https://www.theguardian.com/australia-news/2026/mar/31/vaping-lung-cancer-risk",
                "i": "https://i.guim.co.uk/img/media/e396cd5f2602fa5dd4ff20968646a71c70afed3c/210_0_2500_2000/master/2500.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Bob Dylan‘Extremely rare’ draft lyrics discovered inside Allen Ginsberg book",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/31/rare-bob-dylan-draft-lyrics-allen-ginsberg-book",
                "i": "https://i.guim.co.uk/img/media/7e8be763a6b5d83af85679475774a767231d72d0/88_5_3642_2912/master/3642.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "BoliviaSad faces all round as Bolivia’s clowns protest over decree threatening their livelihoods",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/bolivia-clown-protests-decree-school-holiday-parties",
                "i": "https://i.guim.co.uk/img/media/fd2657934760db931b0d22d7341ca8f3a2c52d9c/827_0_6251_5001/master/6251.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "'Doorstep of the future'Florida space coast cities abuzz before Nasa’s Artemis launchCape Canaveral and Titusville, long ghost towns after 1969 moon landing, have witnessed space industry ‘renaissance’",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/nasa-artemis-launch-florida",
                "i": "https://i.guim.co.uk/img/media/121bc1c1664a19f97ea1af477df454074fb75ecf/333_0_3333_2667/master/3333.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChinaThe ‘Third Front’: China resurrects Mao’s military capabilitiesAs ties with Washington sour, China is reviving a cold war strategy to defend against a US attack",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/third-front-china-mao-military-factories-defences",
                "i": "https://i.guim.co.uk/img/media/f2cbea844dac0a0ee7f364aadf395d33c7d37a97/315_0_4932_3948/master/4932.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘Women who speak out must be exterminated’The rising tide of digital violence facing Ethiopian activists",
                "d": null,
                "l": "https://www.theguardian.com/global-development/2026/mar/31/digital-violence-facing-ethiopian-women-activists-online",
                "i": "https://i.guim.co.uk/img/media/9dc04aa135116e42f9cf9ef8b0e6a1960dda4fdc/629_0_3943_3153/master/3943.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Oil crisisManila’s transport workers struggle to make ends meet as Philippines feels force of oil crisis",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/manilas-transport-workers-struggle-to-make-ends-meet-as-philippines-feels-force-of-oil-crisis",
                "i": "https://i.guim.co.uk/img/media/6ddbfd60cfece026fa38e9865640ce5e264ccb95/356_0_3563_2851/master/3563.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "James McAvoy‘I’ve been “that Scottish person”, reduced to a noise that comes out of my mouth’",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/31/james-mcavoy-scottish-glasgow-hollywood-x-men-hip-hop-hoax",
                "i": "https://i.guim.co.uk/img/media/5fabc8a0e677d81e8d83ca289196de07d2637da5/102_0_4398_5499/master/4398.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "David Attenborough‘We didn’t want to be preachy’: Naturalist’s unexpected new show – which might enrage cat lovers",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/31/david-attenborough-secret-garden-bbc-one-iplayer",
                "i": "https://i.guim.co.uk/img/media/17bc4d669ceadde98e1fa72b6f664a908f74a220/1286_0_2990_2392/master/2990.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FoodSami Tamimi’s recipes for slow-cooked lamb with spicy pickled lemon and jewelled Easter rice",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/31/slow-cooked-lamb-with-spicy-pickled-lemon-and-jewelled-easter-rice-recipes-sami-tamimi",
                "i": "https://i.guim.co.uk/img/media/5cba392cf834a19f836782427ab83a908336fa94/167_1256_5587_4470/master/5587.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "How to startDon’t stop at Duolingo, set realistic goals, balance skills: how to start learning a new language",
                "d": null,
                "l": "https://www.theguardian.com/wellness/2026/mar/30/how-to-learn-new-language",
                "i": "https://i.guim.co.uk/img/media/aa8b6e7c2356e7caa0eb095d6699b74c781f38c8/0_0_4000_3199/master/4000.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Stage‘If I didn’t have dwarfism, I’d probably be quite normcore’: Midgitte Bardot on sex, drag and street harassment",
                "d": null,
                "l": "https://www.theguardian.com/stage/2026/mar/30/dwarfisme-midgitte-bardot-tamm-reynolds-sex-drag-shooting-from-below",
                "i": "https://i.guim.co.uk/img/media/7fe3e76bf7d72b3b92d8432b416b17101bfb32b7/1210_211_4208_3366/master/4208.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Cosmetic surgery‘He can say he went to the gym’: people are pumping themselves with fat from corpses to perk up their pecs, boobs and butts",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/alloclae-zombie-filler-injectable-corpse-fat",
                "i": "https://i.guim.co.uk/img/media/911d5f4e8606a1fb7b47f5e8c38a1377bb814a64/436_399_2075_1660/master/2075.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Pass notesBarbie Dream Fest: why did the ‘ultimate fan event’ leave visitors fuming?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/barbie-dream-fest-why-did-the-ultimate-fan-event-leave-visitors-fuming",
                "i": "https://i.guim.co.uk/img/media/02a2e006aaee49b691347fa8d9b560c51f312bd9/1099_125_2366_1893/master/2366.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AI lectures, Old West folk heroes and Mark Twain: what is Bob Dylan up to joining Patreon?Alexis Petridis",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/ai-lectures-old-west-folk-heroes-and-mark-twain-what-is-bob-dylan-up-to-joining-patreon",
                "i": "https://i.guim.co.uk/img/media/744e26cb37657b3e8af15efb34b986339c75715b/24_0_2962_2370/master/2962.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Expat influencers sold Dubai to the world and were paid to look the other way. Now the dream is crumblingBrigid DelaneyThe Maseratis are borrowed, the helicopters rented by the hour. But deep down Dubai is a lonely place, built by oppressed people",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/31/dubai-influencers-expats-denial-middle-east-crisis",
                "i": "https://i.guim.co.uk/img/media/05b47e119ca879f7848fdf1caff215a4ff9cb46e/435_0_4259_3407/master/4259.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘If my boyfriend did what my pastor did, I believe police could investigate’. The campaign to close a serious gap in UK law Barbara Speed",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/31/uk-law-gap-police-investigate-coercive-control",
                "i": "https://i.guim.co.uk/img/uploads/2022/11/05/Barbara_Speed,_L.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Never mind leading the free world, if Donald Trump were your ageing father, when would you take away his car keys?Gaby Hinsliff",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/donald-trump-leader-of-the-free-world-president-safeguards",
                "i": "https://i.guim.co.uk/img/uploads/2017/10/06/Gaby-Hinsliff,-L.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Trump is fighting a ‘boomer war’ in Iran: a relic unpopular with anyone under 60Stephen Wertheim",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/trump-boomer-war-iran",
                "i": "https://i.guim.co.uk/img/uploads/2023/11/15/Sidney_Blumenthal.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Trump’s Iran war is holding him hostageSidney Blumenthal",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/trump-iran-war",
                "i": null
            },
            {
                "h": "The Guardian viewTrump’s Iran war: escalation without end",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/2026/mar/30/the-guardian-view-on-trumps-iran-war-escalation-without-end",
                "i": null
            },
            {
                "h": "Ben JenningsDonald Trump and the moon missionIt’s only a few days until Artemis II is due to launch, taking four astronauts on a voyage around our nearest neighbour",
                "d": null,
                "l": "https://www.theguardian.com/commentisfree/picture/2026/mar/30/ben-jennings-donald-trump-moon-mission-cartoon",
                "i": "https://i.guim.co.uk/img/media/a1e416a23df89ceae9a7d8d347eb670a331fc958/0_0_5000_4000/master/5000.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Barney RonayTudor has gone but Spurs are still hollow, confused and in deep trouble",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/tottenham-igor-tudor-relegation-battle-premier-league",
                "i": "https://i.guim.co.uk/img/media/90cb43bcda3b8361d225416d3b811eced851b80b/292_0_2917_2333/master/2917.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Football DailyTottenham embrace the chaos in bid to stop slide into Championship",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/tottenham-hotspur-chaos-football-daily-newsletter",
                "i": null
            },
            {
                "h": "Football WeeklyEngland disappoint and the Tudor era is over at Spurs",
                "d": null,
                "l": "https://www.theguardian.com/football/video/2026/mar/30/england-disappoint-and-the-tudor-era-is-over-at-spurs-football-weekly",
                "i": null
            },
            {
                "h": "MercedesWolff says Antonelli and Russell are ‘off the leash’ to race … for now",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/mercedes-wolff-antonelli-russell-f1",
                "i": "https://i.guim.co.uk/img/media/56dda0f8a1471c7c3dd9097f46bfad836daa07bb/1091_204_3153_2522/master/3153.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Japan GPDrivers demand urgent action after Bearman’s ‘scary’ crash",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/29/f1-drivers-urgent-action-oliver-bearman-scary-crash-japan-grand-prix",
                "i": null
            },
            {
                "h": "CricketOverseas signing leaves one-day final early to catch flight to England",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/worcestershire-overseas-signing-beyers-swanepoel-leaves-one-day-final-early-to-catch-flight-to-england-cricket",
                "i": null
            },
            {
                "h": "OlympicsLA 2028 Games organisers say 1m tickets will be available for $28OlympicsSemenya labels sex verification tests ‘a disrespect for women’",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/la-2028-olympics-ticket-prices",
                "i": "https://i.guim.co.uk/img/media/5735a1ed7eb20050bfb8093cb7b616e3817bb68d/390_0_3500_2800/master/3500.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "OlympicsSemenya labels sex verification tests ‘a disrespect for women’",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/29/caster-semenya-olympic-gender-verification-tests-disrespect-for-women",
                "i": null
            },
            {
                "h": "AnalysisEngland have plenty to prove against Japan after drab Uruguay draw",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/england-thomas-tuchel-japan-uruguay-wembley-world-cup",
                "i": "https://i.guim.co.uk/img/media/bd28acdec0a30de360071ac12f8f44c9ec2c51b0/454_226_4164_3332/master/4164.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FootballJapan head to Wembley ready to show they’re the real deal",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/japan-england-wembley-friendly-world-cup-2026",
                "i": null
            },
            {
                "h": "World Cup 2026Do you live in a host city? We’d love you to hear your stories",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/world-cup-2026-mood-host-cities-world-cup-mexico-canada-us",
                "i": null
            },
            {
                "h": "Boxing interview‘Boxing is a dirty business, like politics, bro’: Derek Chisora on Nigel Farage, brain damage and burgers",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/boxing-politics-derek-chisora-on-nigel-farage-brain-damage-burgers",
                "i": "https://i.guim.co.uk/img/media/967793b8ab86f68a11770059d65cb76cede8733f/2942_264_4994_3995/master/4994.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "World Cup 2026Amnesty International warns Fifa World Cup risks becoming ‘stage for repression’",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/fifa-world-cup-amnesty-international-donald-trump-ice-human-rights",
                "i": "https://i.guim.co.uk/img/media/9c72441abdc360776f7d1ea2bf859e0bce8af984/2042_47_5448_4358/master/5448.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AFLNorth Melbourne's Xerri banned for three games over ‘disgraceful’ blood smear",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/31/afl-player-tristan-xerri-handed-three-game-suspension-for-disgraceful-blood-smear",
                "i": "https://i.guim.co.uk/img/media/1083eb7d2a66456bbf520e7911ff9fba61bb368c/110_0_2875_2300/master/2875.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Drink in the jeopardy of the World Cup playoffs, it’s the last we’ll get for a bitJonathan Wilson",
                "d": null,
                "l": "https://www.theguardian.com/football/2026/mar/30/world-cup-playoffs-jeopardy",
                "i": "https://i.guim.co.uk/img/media/6d7eb379d7f8528074cbee15461ac53271b70f56/0_3300_5000_4000/master/5000.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "WorldAir Canada CEO to resign after backlash to video tribute of pilots killed in crashMichael Rousseau faced mockery for speaking English and not French while addressing fatal LaGuardia airport crash",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/air-canada-ceo-resignation",
                "i": "https://i.guim.co.uk/img/media/464ed964cfe7d37b48fa4ff071b7cc221972ab34/250_0_2500_2000/master/2500.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Russia-Ukraine war at a glanceAllies asked Kyiv about reducing attacks on Russian energy sector, Zelenskyy says",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/ukraine-war-briefing-allies-asked-kyiv-about-reducing-attacks-on-russian-energy-sector-zelenskyy-says",
                "i": "https://i.guim.co.uk/img/media/09b6bcfe6394c4326cbe08e0c3a1f36a7bfdd068/1122_616_6082_4866/master/6082.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "GermanyTV star’s AI porn allegations spark national debate in Germany",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/collien-fernandes-deepfake-porn-allegations-digital-violence-against-women",
                "i": "https://i.guim.co.uk/img/media/63ea00ecd05cf8564d052609ffa06d1d480458ce/1048_0_2793_2234/master/2793.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "UFOsJD Vance says aliens are ‘demons’ and details obsession with UFOs",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/jd-vance-alien-ufo-are-demons",
                "i": "https://i.guim.co.uk/img/media/ddfa2f9b860683033c28d3ff249ee353d67f8225/683_0_6827_5464/master/6827.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FortniteCEO of Epic Games apologizes after laying off employee with terminal brain cancer",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/30/epic-games-fortnite-ceo-apologizes-lay-off",
                "i": "https://i.guim.co.uk/img/media/e0f1099754fd8c81e1a7003cb082d9995cc0de3c/36_0_3334_2668/master/3334.jpg?width=120&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Climate crisis & environment",
                "d": null,
                "l": "https://www.theguardian.com/environment/climate-crisis",
                "i": "https://i.guim.co.uk/img/media/e657d9fbea063d4b3306c84eaf63aae14e9aa81b/0_371_1383_1106/master/1383.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "OvertourismVanuatu Indigenous leaders raise concerns over plans to build resort for cruise tourists",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/31/vanuatu-indigenous-leaders-lelepa-cruise-resort",
                "i": "https://i.guim.co.uk/img/media/7529040683c2c618694b55f8483b9620bdb3a46d/0_185_1821_1456/master/1821.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "EnvironmentI discovered the elusive chestnut mining bee in New York after a gap of 119 years",
                "d": null,
                "l": "https://www.theguardian.com/environment/2026/mar/30/i-discovered-chestnut-mining-bee-new-york-molly-jacobson-aoe",
                "i": "https://i.guim.co.uk/img/media/98e844ae0da0a704b27eb622a292711b1de40b39/196_0_1920_1536/master/1920.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "USDemand for hydropower surges as Trump clamps down on clean energy",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/hydropower-great-lakes-clean-energy",
                "i": "https://i.guim.co.uk/img/media/21b4d3fd5eb29e85ac1894250eab5708ee2a8697/281_0_2800_2241/master/2800.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Weather trackerThunderstorms drench UAE and Saudi Arabia",
                "d": null,
                "l": "https://www.theguardian.com/environment/2026/mar/30/weather-tracker-thunderstorms-uae-united-arab-emirates-saudi-arabia",
                "i": null
            },
            {
                "h": "UKCourt of appeal says it cannot rule on which identical twin fathered a child",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/30/court-of-appeal-says-it-cannot-rule-on-which-identical-twin-fathered-a-child",
                "i": null
            },
            {
                "h": "British SteelBritish Steel on track to be fully nationalised within weeks",
                "d": null,
                "l": "https://www.theguardian.com/business/2026/mar/30/british-steel-on-track-to-be-fully-nationalised-within-weeks",
                "i": null
            },
            {
                "h": "ImmigrationSmall boats deal between France and UK is on verge of collapse",
                "d": null,
                "l": "https://www.theguardian.com/uk-news/2026/mar/30/uk-france-beach-patrol-deal-intercept-small-boats-negotiations-deadlocked",
                "i": null
            },
            {
                "h": "BBCBBC accused of making ‘propaganda’ films for Saudi sovereign wealth fund",
                "d": null,
                "l": "https://www.theguardian.com/media/2026/mar/30/bbc-accused-making-propaganda-films-saudi-arabia-sovereign-wealth-fund",
                "i": null
            },
            {
                "h": "Mohamed Al FayedHarrods’ closure of compensation scheme for survivors of alleged sexual abuse called ‘neither fair nor just’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/harrods-closure-of-compensation-scheme-for-survivors-of-alleged-sexual-abuse-called-neither-fair-nor-just",
                "i": null
            },
            {
                "h": "ICE José Guadalupe Ramos, a Mexican national, dies in ICE detention in LA",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/30/mexican-man-dies-ice-detention-los-angeles",
                "i": null
            },
            {
                "h": "Canada Avi Lewis, elected to lead Canada’s New Democratic party, promises ‘NDP comeback’",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/canada-avi-lewis-elected-new-democratic-party",
                "i": null
            },
            {
                "h": "EUFive EU governments found to ‘consistently’ dismantle rule of law",
                "d": null,
                "l": "https://www.theguardian.com/law/2026/mar/30/five-eu-governments-consistently-dismantle-rule-of-law-finds-civil-liberties-union-for-europe",
                "i": null
            },
            {
                "h": "Tip us offShare stories with the Guardian securely and confidentially",
                "d": null,
                "l": "https://theguardian.com/tips",
                "i": "https://i.guim.co.uk/img/media/a86bc65764ceccd948629bcac9716874da8e8e88/226_0_3307_2647/master/3307.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "How we made‘After one gig, someone stole my car with my dole money in it’: Morcheeba on how they made The Sea",
                "d": null,
                "l": "https://www.theguardian.com/culture/2026/mar/30/car-dole-money-morcheeba-on-how-they-made-the-sea",
                "i": "https://i.guim.co.uk/img/media/1e40082c7b3f837f420ac113d18651a43ba23fe4/164_0_2573_2058/master/2573.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "Television Laura Dern to star in Epstein investigation limited series from Adam McKay",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/laura-dern-epstein-series-adam-mckay",
                "i": null
            },
            {
                "h": "FilmMary Beth Hurt, star of Interiors and The World According to Garp, dies aged 79",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/mary-beth-hurt-interiors-world-according-to-garp-dies-aged-79",
                "i": "https://i.guim.co.uk/img/media/5a91a47f2e9e0e7361b58db4b39a7e483a59bdef/0_312_2340_1872/master/2340.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmQ review – freedom, lies and transgressions in emotional fallout from a secretive Muslim women’s movement",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/q-review-al-qubaysiat-secretive-muslim-women-order",
                "i": "https://i.guim.co.uk/img/media/d12a5a59ffb27e7b31e2ad1353cee272cffe3407/296_0_1136_909/master/1136.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "My feelgood movie‘Nostalgic glint of adventure’: why The Beach is my feelgood movie",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/my-feelgood-movie-the-beach-leonardo-dicaprio-danny-boyle",
                "i": "https://i.guim.co.uk/img/media/0224e16a2949c58d0e88a2bdab1dc29abae4c90b/599_0_2439_1952/master/2439.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmNight Stage review – public sex enthusiasm the key to extravagant and subversive erotic thriller",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/night-stage-review-public-sex-enthusiasm-the-key-to-extravagant-and-subversive-erotic-thriller",
                "i": "https://i.guim.co.uk/img/media/dfd4880a3de29d1627c49178895a7499f3e07f4f/775_0_1834_1468/master/1834.png?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "MusicThe nightmarish sounds of Squid Game composer Jung Jae-il: ‘Having no identity very much defines my identity’",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/31/squid-game-composer-jung-jae-il",
                "i": "https://i.guim.co.uk/img/media/b7b0b7e59fbb867ed8c3e89348a7e423d5b49fca/0_152_3333_2664/master/3333.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Music‘African people are surreal’: songwriter and blues poet Aja Monet on Black resistance and love as spiritual warfare",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/aja-monet-the-color-of-rain-black-poetry-spiritual-warfare-and-love",
                "i": "https://i.guim.co.uk/img/media/0fa8fdcc0caaa96ed75c3959e062186739143ab0/307_0_5396_4317/master/5396.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "‘I felt betrayed, naked’Did a prize-winning novelist steal a woman’s life story? – podcast",
                "d": null,
                "l": "https://www.theguardian.com/news/audio/2026/mar/30/i-felt-betrayed-naked-did-a-prize-winning-novelist-steal-a-womans-life-story-podcast",
                "i": "https://i.guim.co.uk/img/uploads/2021/01/22/AudioLongReadJan2021.jpg?width=120&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "My cultural awakeningI thought I’d been coping with my sister’s death – a Taylor Swift song showed me I hadn’t",
                "d": null,
                "l": "https://www.theguardian.com/culture/2026/mar/28/my-cultural-awakening-taylor-swift-evermore-marjorie-helped-me-process-my-sisters-death",
                "i": "https://i.guim.co.uk/img/media/bce05801b89be7a6427cdb14056639022f611170/11_0_3798_3038/master/3798.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Book of the dayMonsters in the Archives by Caroline Bicks review – the writing secrets of Stephen King",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/30/monsters-in-the-archives-by-caroline-bicks-review-the-writing-secrets-of-stephen-king",
                "i": "https://i.guim.co.uk/img/media/8a25104d6eb400a4982f362593976618f5be63d8/155_0_3056_2443/master/3056.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Books‘Serve, smile, procreate’: Yesteryear author Caro Claire Burke on the rise of the tradwife",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/29/serve-smile-procreate-yesteryear-author-caro-claire-burke-on-the-rise-of-the-tradwife",
                "i": "https://i.guim.co.uk/img/media/dcc86c867972af13ae9a669e2dcad8cbc24ec0e7/218_0_2863_2291/master/2863.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FictionLázár by Nelio Biedermann review – a Hungarian epic from a 22-year-old author",
                "d": null,
                "l": "https://www.theguardian.com/books/2026/mar/30/lazar-by-nelio-biedermann-review-a-hungarian-epic-from-a-22-year-old-author",
                "i": "https://i.guim.co.uk/img/media/bec6e5f99b8556e3cdccb20d5f2b1d71ff987c5c/66_1992_4946_3955/master/4946.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "AI‘Soon publishers won’t stand a chance’: literary world in struggle to detect AI-written books",
                "d": null,
                "l": "https://www.theguardian.com/technology/2026/mar/29/ai-written-books-novel-shy-girl-publishers",
                "i": "https://i.guim.co.uk/img/media/afaa3fc95e83972c212efc38990efd58420f7582/371_0_5971_4781/master/5971.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Stop the world, I want to get off and run a video rental store in the 1990sDominik Diamond",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/27/retro-rewind-video-rental-retail-sim",
                "i": "https://i.guim.co.uk/img/media/f676cbf5223de89f03f448afde220ddf8568e7bd/101_0_1350_1080/master/1350.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The creator of Fortnite has laid off more than 1,000 staff – despite billions in revenueKeith Stuart",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/25/fortnite-staff-layoffs-redundancies-epic-games",
                "i": "https://i.guim.co.uk/img/uploads/2017/10/06/Keith-Stuart,-R.png?width=80&dpr=1&s=none&crop=1%3A1"
            },
            {
                "h": "Pushing ButtonsMy ​quest to ​preserve VHS-​era ​gaming ​culture​, one eBay bid at a time",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/25/my-quest-to-preserve-vhs-era-video-culture-one-ebay-bid-at-a-time",
                "i": "https://i.guim.co.uk/img/media/2925221df421c81e487e31fc945afbd31c3289cb/108_0_4800_3840/master/4800.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Survival horrorResident Evil at 30: how Capcom’s horror opus has survived and thrived",
                "d": null,
                "l": "https://www.theguardian.com/games/2026/mar/20/resident-evil-30-years-history-video-game",
                "i": "https://i.guim.co.uk/img/media/f20fd038ced3f547c84907f125891d585c247f02/387_0_2700_2160/master/2700.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Dua LipaDua Lipa to curate London literature festival at Southbank Centre",
                "d": null,
                "l": "https://www.theguardian.com/music/2026/mar/30/dua-lipa-to-curate-london-literature-festival-at-southbank-centre",
                "i": "https://i.guim.co.uk/img/media/2ec9e052755f59a6d5d2236e4f0d507ad4d39bb5/418_0_4164_3333/master/4164.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Design‘Every child wants to find joy’: the scheme designing playground equipment for disaster zones",
                "d": null,
                "l": "https://www.theguardian.com/artanddesign/2026/mar/30/playrise-modular-timber-playground-equipment-disaster-zones",
                "i": "https://i.guim.co.uk/img/media/b265b9125f992c48cc74b02f2948804b867671f7/0_0_8736_6989/master/8736.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "FilmCorey Feldman speaks out about Rob Reiner Oscars tribute snub: ‘Like a family reunion I wasn’t invited to’",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/corey-feldman-speaks-out-about-rob-reiner-oscars-tribute-snub-like-a-family-reunion-i-wasnt-invited-to",
                "i": "https://i.guim.co.uk/img/media/c38581f2dae95c2cfe5725b4e5d9ae54420eb16e/937_0_6675_5343/master/6675.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Sydney SweeneyKim Novak says Sydney Sweeney is ‘totally wrong to play me’ in biopic",
                "d": null,
                "l": "https://www.theguardian.com/film/2026/mar/30/kim-novak-sydney-sweeney-wrong-casting-biopic-sammy-davis-jr-scandalous",
                "i": "https://i.guim.co.uk/img/media/8077945a657ed9c1c8d25d394878d010df2453c9/139_411_1361_1089/master/1361.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The one change that workedI took off my headphones – and noticed a stranger in peril",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/i-took-off-my-headphones-and-noticed-a-stranger-in-peril",
                "i": "https://i.guim.co.uk/img/media/7a50c35f66f4aaad564d694c88fb3eada5bc458e/312_0_9375_7500/master/9375.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "TravelZoning in on Marolles, Brussels: ‘A friendly, cosmopolitan village where everyone is welcome’",
                "d": null,
                "l": "https://www.theguardian.com/travel/2026/mar/30/marolles-brussels-cosmopolitan-village",
                "i": "https://i.guim.co.uk/img/media/6ebc96b54d35d7ba69541cbd1ae0f0a06ed7922f/59_94_6260_5009/master/6260.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "FoodCarrot crumble and sprouting broccoli with almond butter: Chantelle Nicholson’s vegetable recipes for Easter",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/vegetarian-easter-recipes-carrot-crumble-sprouting-broccoli-almond-butter-chantelle-nicholson",
                "i": "https://i.guim.co.uk/img/media/3b8e161e1d06a286161bd6d8eecbdbcd89406b27/33_663_3664_2931/master/3664.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Quick and easyRukmini Iyer’s quick and easy recipe for artichoke, olive and feta pithivier",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/artichoke-olive-feta-pithivier-quick-and-easy-recipe-rukmini-iyer",
                "i": "https://i.guim.co.uk/img/media/303dd875ca70c82daef6a7065b92eb9183b52bc2/0_3735_5760_4608/master/5760.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Passover recipesMatzo brei brunch and charoset ice-cream: Monday Morning Cooking Club’s modern Passover recipes",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/30/matzo-brei-brunch-charoset-ice-cream-passover-recipes",
                "i": "https://i.guim.co.uk/img/media/1c743b2d349122b5b5c45c3e8afb403bbbaf7fcc/0_502_3712_2967/master/3712.png?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Felicity Cloake's masterclassHow to make Easter chocolate nests",
                "d": null,
                "l": "https://www.theguardian.com/food/2026/mar/29/how-to-make-easter-chocolate-nests-recipe-felicity-cloake",
                "i": "https://i.guim.co.uk/img/media/a36eb416c9662a9c63a5a6a27aa38931979d11d9/504_2688_3783_3025/master/3783.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Becky Barnicoat on millennial lifeCan Vinted help me look more gen Z? - cartoon",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/picture/2026/mar/28/can-vinted-help-me-look-more-gen-z-becky-barnicoat-cartoon",
                "i": "https://i.guim.co.uk/img/media/6e81174c3a4633b53f2131ac8160e0c3cdb3c3cf/1_0_1350_1080/master/1350.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "ChanelMatthieu Blazy’s hit Chanel look is heading for the high street",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/27/matthieu-blazy-chanel-collection-high-street",
                "i": "https://i.guim.co.uk/img/media/7f2e5aab3b16fddf79244e59492db020fcff27be/1498_159_3423_2740/master/3423.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fashion StatementWhen a ​football manager’s ​wardrobe ​says ​more ​than ​his​ tactics",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/26/when-a-football-managers-wardrobe-says-more-than-his-tactics",
                "i": "https://i.guim.co.uk/img/media/73d6f499e6b86a65813cb4b8f6af7fe669a5124b/382_0_4018_3214/master/4018.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Return of the toupee‘Go in bald and walk out with best hair you’ve ever had’",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/26/bald-toupee-hair-transplants-hairpieces-glued",
                "i": "https://i.guim.co.uk/img/media/d6e60333d0c700d5c81b84850167aa3dbe7681cf/0_1671_5396_4315/master/5396.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Relationships‘I thought, what the hell have I done?’: the people who moved abroad for love – and regretted it",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/emigrate-partner-moved-abroad-love-regret",
                "i": "https://i.guim.co.uk/img/media/99d404cb7b9ccdf6a91b82944240761e9d385545/732_614_4295_3437/master/4295.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "This is how we do itMy orgasms have become more intense since I had a baby",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/this-is-how-we-do-it-my-orgasms-have-become-more-intense-since-i-had-a-baby",
                "i": "https://i.guim.co.uk/img/media/b77e927407765dd19f862d86542addc66099cafb/0_0_1999_1600/master/1999.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Ask Annalisa BarbieriI’m 18 and don’t feel physically attracted to anyone. Will this ever change?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/not-physically-attracted-to-anyone-annalisa-barbieri",
                "i": "https://i.guim.co.uk/img/media/3dfc273499147d5a95c3a25077e87dfe1b7a27de/1490_0_7808_6250/master/7808.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Blind dateBlind date: ‘It was truly a great first date’",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/28/blind-date-adam-tina",
                "i": "https://i.guim.co.uk/img/media/91aaf94c5bef657782d073dcd1a3fe455d52bad1/0_0_5000_4000/master/5000.png?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "HealthIs it true that … you can never eat too much fibre?",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/is-it-true-that-you-can-never-eat-too-much-fibre-fibremaxxing",
                "i": "https://i.guim.co.uk/img/media/3e2fa16a2bcd7df6dd4bd2a13f911d4080c3fe28/109_139_1335_1068/master/1335.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fitness‘The highs are extremely high – but the lows are extremely low’: when working out becomes an addiction",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/29/working-out-exercise-addiction-signs",
                "i": "https://i.guim.co.uk/img/media/e0ea60168ad74214b9b8b3522f5046a30c216e27/107_0_5437_4349/master/5437.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Less stuff, more joySeven lessons from ‘enoughfluencers’ on how to live a happier, simpler life",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/27/lessons-from-enoughfluencers-how-to-live-happier-simpler-life",
                "i": "https://i.guim.co.uk/img/media/7b1f2f34dbc40686f5fa98db44b22c09cd6862df/873_3532_7358_5884/master/7358.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "In defence of dropping dead: the burden of extended care for aged parents is a heavy new phenomenon Lucinda Holdforth",
                "d": null,
                "l": "https://www.theguardian.com/science/2026/mar/28/burden-of-extended-care-for-aged-parents-new-phenomenon",
                "i": "https://i.guim.co.uk/img/media/ea38f480dcfd2e039d4620a84b88c1fe42c33d04/553_0_7389_5912/master/7389.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Fashion‘Double standards’: Instagram removes Erin O’Connor’s pregnancy photos again",
                "d": null,
                "l": "https://www.theguardian.com/fashion/2026/mar/29/erin-oconnor-says-instagram-removed-pregnancy-photo-nudity-breach",
                "i": "https://i.guim.co.uk/img/media/da81d5907803e1fcbc1f083cceb9050eb976a03f/222_1134_1984_1586/master/1984.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Alex Bellos's Monday puzzleDid you solve it? R y clvr ngh t rd ths sntnc?",
                "d": null,
                "l": "https://www.theguardian.com/science/2026/mar/30/did-you-solve-it-r-y-clvr-ngh-t-rd-ths-sntnc",
                "i": "https://i.guim.co.uk/img/media/17225eb95578a54484d0d2a7b827243f15efadf1/1589_580_2303_1842/master/2303.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "RelationshipsThe pet I’ll never forget: Merlin the therapy sheep",
                "d": null,
                "l": "https://www.theguardian.com/lifeandstyle/2026/mar/30/the-pet-ill-never-forget-merlin-the-therapy-sheep",
                "i": "https://i.guim.co.uk/img/media/c4d6790ca630ee0f6a9bfbaba80ea9b287c145b4/0_618_2316_1853/master/2316.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "CaliforniaNo tuition, no grades, no power grid: why are people flocking to a ‘college’ in the middle of the desert?",
                "d": null,
                "l": "https://www.theguardian.com/us-news/2026/mar/29/mars-college-california-campus",
                "i": "https://i.guim.co.uk/img/media/6d1d9e58feed78605c33c34b06c5838f63f247d8/415_0_2915_2333/master/2915.jpg?width=200&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "The ‘self-deportee’ hounded out of the US to Mexico‘There are days when I feel literally insane’",
                "d": null,
                "l": "https://www.theguardian.com/world/ng-interactive/2026/mar/24/self-deportation-los-angeles-mexico-trump-immigration",
                "i": "https://i.guim.co.uk/img/media/f868a652078dac0f90df268a30fb5b872c5f4b4f/242_0_1350_1080/master/1350.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Africa‘Prosthetics aren’t made for people like us’: the brothers creating innovative artificial limbs for Africans",
                "d": null,
                "l": "https://www.theguardian.com/global-development/2026/mar/30/prosthetics-brothers-creating-innovative-artificial-limbs-for-africans",
                "i": "https://i.guim.co.uk/img/media/8b5c677ce9555d5a58a8dd70989e4e11264936d9/668_0_5000_4000/master/5000.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "OnlyFansThe OnlyFans inheritance: how its owner’s death could reshape the porn money-making machine",
                "d": null,
                "l": "https://www.theguardian.com/news/ng-interactive/2026/mar/29/onlyfans-owners-leonid-radvinsky-death-porn-money-making-machine",
                "i": "https://i.guim.co.uk/img/media/6e74bd37dfdf85c25c830546badd4f8486c71601/0_900_4000_3200/master/4000.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "Europe‘Assault on justice’: how far-right attacks are threatening rule of law in Europe",
                "d": null,
                "l": "https://www.theguardian.com/world/ng-interactive/2026/mar/30/leaders-seeking-undermine-rule-of-law-europe",
                "i": "https://i.guim.co.uk/img/media/0f03d99ac50b162bb5e6dc15cf21a61e01336eef/1_0_4998_4000/master/4998.jpg?width=465&dpr=1&s=none&crop=4%3A5"
            },
            {
                "h": "US-Israel war on IranAre fuel price increases making you cut back? We would like to hear from you",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/16/fuel-price-increases-we-would-like-to-hear-from-you",
                "i": "https://i.guim.co.uk/img/media/af1f246433f133a471967981e49ce9bad0cf4f7d/560_0_4583_3667/master/4583.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "LonelinessTell us: what has someone done that made you feel less lonely?",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/18/tell-us-what-has-someone-done-that-made-you-feel-less-lonely",
                "i": "https://i.guim.co.uk/img/media/1403715dd1623f2d9ab2ac060b2a2b632597e189/468_0_4680_3744/master/4680.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Shipping industryMaritime and port workers: how is the Middle East conflict affecting you?",
                "d": null,
                "l": "https://www.theguardian.com/business/2026/mar/04/maritime-and-port-workers-how-is-the-middle-east-conflict-affecting-you",
                "i": "https://i.guim.co.uk/img/media/0095f133164b12898aed21bab5e5871c7d1fa42c/388_0_2925_2340/master/2925.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Lollipop peopleShare your experiences of the job",
                "d": null,
                "l": "https://www.theguardian.com/society/2026/mar/19/lollipop-people-share-your-experiences-of-the-job",
                "i": "https://i.guim.co.uk/img/media/5f46ed3f6dd7ef4645bff1732200327da8b65300/241_0_3540_2832/master/3540.jpg?width=86&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Photos of the dayParades, art installations and ruined rooms filled with rubbleThe Guardian’s picture editors select photographs from around the world",
                "d": null,
                "l": "https://www.theguardian.com/artanddesign/gallery/2026/mar/30/parades-art-installations-and-ruined-rooms-filled-with-rubble-photos-of-the-day-monday",
                "i": "https://i.guim.co.uk/img/media/55d19dc827873c8241531e952c9c3955e9eed1aa/0_0_2112_1690/master/2112.jpg?width=465&dpr=1&s=none&crop=5%3A4"
            },
            {
                "h": "Oil set for record monthly gain – as it happened",
                "d": null,
                "l": "https://www.theguardian.com/world/live/2026/mar/30/iran-war-live-updates-trump-oil-kharg-island-houthis-israel-lebanon-middle-east",
                "i": null
            },
            {
                "h": "LiveMiddle East crisis live: oil spill warning after tanker attacked in Dubai; explosions in Tehran and Jerusalem amid wave of attacks",
                "d": null,
                "l": "https://www.theguardian.com/world/live/2026/mar/31/iran-latest-updates-trump-threats-oil-spill-dubai-tehran-jerusalem-strikes",
                "i": null
            },
            {
                "h": "Putin likely to stage another Salisbury-style attack, exiled oil tycoon says",
                "d": null,
                "l": "https://www.theguardian.com/world/2026/mar/30/putin-salisbury-style-attack-exiled-oligarch-mikhail-khodorkovsky",
                "i": null
            },
            {
                "h": "What readers are spending time with (Learn more)",
                "d": null,
                "l": "https://www.theguardian.com/info/2024/feb/28/what-is-the-deeply-read-list",
                "i": null
            },
            {
                "h": "‘Their teeth were actually pulled out!’ Reality TV moments so awful they should never have aired",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/worst-reality-tv-moments-mafs-big-brother-teeth-pulled-out",
                "i": null
            },
            {
                "h": "Scott Mills’s sudden sacking suggests BBC has made its mind up about him",
                "d": null,
                "l": "https://www.theguardian.com/tv-and-radio/2026/mar/30/scott-mills-sacking-appeal-exoneration-bbc",
                "i": null
            },
            {
                "h": "F1 must find answers to safety crisis after Bearman’s escape but there are no easy fixes",
                "d": null,
                "l": "https://www.theguardian.com/sport/2026/mar/30/f1-safety-crisis-oliver-bearman-escape",
                "i": null
            },
            {
                "h": "US-Israel war on Iran",
                "d": null,
                "l": "https://www.theguardian.com/world/us-israel-war-on-iran",
                "i": null
            },
            {
                "h": "Middle East and north Africa",
                "d": null,
                "l": "https://www.theguardian.com/world/middleeast",
                "i": null
            }
        ]
    },
    "AlJazeera": {
        "all": [
            {
                "h": "Fire as Kuwaiti oil tanker hit ‘by Iran’; 3 UN soldiers killed in Lebanon",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed",
                "i": null
            },
            {
                "h": "No oil leakage, no injuries after attack on Kuwaiti oil tanker",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448473",
                "i": null
            },
            {
                "h": "Photos: US-Israeli attacks destroy residential buildings in Tehran",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448351",
                "i": null
            },
            {
                "h": "Israeli military issues threat to residents of Tehran neighbourhood",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448385",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/2026-03-06T224123Z_1103769141_RC2AZJA142YW_RTRMADP_3_USA-TRUMP-1774889708.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "If you’re just joining us",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448424",
                "i": null
            },
            {
                "h": "The war in Iran: Key takeaways from Al Jazeera’s interview with Marco Rubio",
                "d": "US Secretary of State Marco Rubio spoke to Al Jazeera’s Hashem Ahelbarra about Iran war objectives.",
                "l": "https://www.aljazeera.com/news/2026/3/30/the-war-in-iran-key-takeaways-from-al-jazeeras-interview-with-marco-rubio",
                "i": null
            },
            {
                "h": "‘Dangerous escalation’: World reacts to Israel passing death penalty law",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/dangerous-escalation-world-reacts-to-israel-passing-death-penalty-law",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/reuters_69cadff6-1774903286.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Pentagon denies that Hegseth’s broker sought investment before Iran war",
                "d": null,
                "l": "https://www.aljazeera.com/economy/2026/3/31/pentagon-denies-hegseths-broker-sought-defence-investment-before-iran-war",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP26065535119989-3-1774916930.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "US says Trump ‘interested’ in asking Arab countries to pay for war on Iran",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/us-says-trump-interested-in-asking-arab-countries-to-pay-for-war-on-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/2026-03-24T232731Z_1296584938_RC2Q9KAY5C04_RTRMADP_3_IRAN-CRISIS-1774899820.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "At least 70 killed, 30 wounded in Haiti gang attack, rights group says",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/31/at-least-70-killed-30-wounded-in-haiti-gang-attack-rights-group-says",
                "i": null
            },
            {
                "h": "Rubio denies US actions punitive, blames Cuba for economic failures",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/rubio-denies-us-punitive-actions-blames-cuba-for-economic-failures",
                "i": null
            },
            {
                "h": "Rubio says Strait of Hormuz to reopen ‘one way or another’ amid Iran war",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/rubio-tells-al-jazeera-strait-of-hormuz-will-reopen-one-way-or-another",
                "i": null
            },
            {
                "h": "Trump threatens to ‘blow up’ all water desalination plants in Iran",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/trump-threatens-to-blow-up-all-desalination-plants-in-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/873A3867-1774794160.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Land Day in Gaza: Between memory and the fight for what remains",
                "d": null,
                "l": "https://www.aljazeera.com/features/2026/3/30/land-day-in-gaza-between-memory-and-the-fight-for-what-remains",
                "i": null
            },
            {
                "h": "‘I’m always watching’: A mother’s vigil in Mexico’s cancer system",
                "d": null,
                "l": "https://www.aljazeera.com/features/longform/2026/3/30/im-always-watching-a-mothers-vigil-in-mexicos-cancer-system",
                "i": null
            },
            {
                "h": "Palestine aIly Ireland under fire for allowing weapons transfers to Israel",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/palestine-aily-ireland-under-fire-for-allowing-weapons-transfers-to-israel",
                "i": null
            },
            {
                "h": "NBA: LeBron James’ triple-double powers Lakers to 120-101 win over Wizards",
                "d": null,
                "l": "https://www.aljazeera.com/sports/2026/3/31/lebron-james-records-triple-double-as-lakers-dominate-wizards",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP26090167250596-1774932965.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "US airport lines shorten as TSA workers get paid",
                "d": null,
                "l": "https://www.aljazeera.com/economy/2026/3/30/us-airport-lines-shorten-as-tsa-workers-get-paid",
                "i": null
            },
            {
                "h": "Israel’s parliament passes death penalty bill targeting Palestinians",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/israel-passes-discriminatory-death-penalty-bill-targeting-palestinians",
                "i": "https://www.aljazeera.com/wp-content/uploads/2021/05/Image-47.jpg?resize=96%2C96&quality=80"
            },
            {
                "h": "We dug up medics in Gaza. A year later, international law remains buried",
                "d": null,
                "l": "https://www.aljazeera.com/opinions/2026/3/30/we-dug-up-medics-in-gaza-a-year-later-international-law-remains-buried",
                "i": null
            },
            {
                "h": "Green and Yellow: Two lines that separate me from my land",
                "d": null,
                "l": "https://www.aljazeera.com/opinions/2026/3/30/green-and-yellow-two-lines-that-separate-me-from-my-land",
                "i": "https://www.aljazeera.com/wp-content/uploads/2025/01/IMG-20250115-WA0000-1736938284.jpg?resize=96%2C96&quality=80"
            },
            {
                "h": "Opinion by Refaat IbrahimRefaat Ibrahim",
                "d": null,
                "l": "https://www.aljazeera.com/author/refaat-ibrahim",
                "i": null
            },
            {
                "h": "US-Israel attacks on Iran: Death toll and injuries live tracker",
                "d": "Preliminary figures are 1,937 dead in Iran, at least 20 in Israel, 13 US soldiers and 26 killed in Gulf states.",
                "l": "https://www.aljazeera.com/news/2026/3/1/us-israel-attacks-on-iran-death-toll-and-injuries-live-tracker",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/Live-tracker-04-1772372283.png?resize=770%2C513&quality=80"
            },
            {
                "h": "‘Nowhere is really safe’: Iranian dissidents grapple with US war in Iran",
                "d": "Critics of Iran’s government say they fear retribution while in exile, as well as growing anti-immigrant sentiment.",
                "l": "https://www.aljazeera.com/features/longform/2026/3/29/nowhere-is-really-safe-iranian-dissidents-grapple-with-us-war-in-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP24142131039884-1774570773.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "‘She left her body’: A mother’s fight against her daughter’s anorexia",
                "d": "When her daughter developed anorexia nervosa, Rita Orza faced a solitary struggle to help her child survive and recover.",
                "l": "https://www.aljazeera.com/features/longform/2026/3/28/she-left-her-body-a-mothers-fight-against-her-daughters-anorexia",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/LAVINIA_NOCELLI_AJ_-1773822491.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "Meet the children left without parents under El Salvador’s emergency decree",
                "d": "As El Salvador’s state of emergency turns four years old, families warn of the toll of the mass arrests on children.",
                "l": "https://www.aljazeera.com/news/longform/2026/3/27/meet-the-children-left-without-parents-under-el-salvadors-emergency-decree",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/DSC00428-1774484123.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "Sri Lanka braces for new economic crisis as war on Iran continues",
                "d": "For many Sri Lankans, the fuel shortage triggered by the war carries echoes of the 2022 economic crisis – with a twist.",
                "l": "https://www.aljazeera.com/features/2026/3/27/sri-lanka-braces-for-new-economic-crisis-as-war-on-iran-continues",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/IMG-20260326-WA0000-1774585730.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "‘Junk’: Faulty electronics from rich countries flood Nigeria with e-waste",
                "d": "Discarded, near-end-of-life electronics shipped from developed countries are adding to Nigeria’s growing e-waste burden.",
                "l": "https://www.aljazeera.com/features/2026/3/27/truly-junk-e-waste-from-rich-nations-floods-local-markets-in-nigeria",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP23194727242055-1774534288.jpg?resize=270%2C180&quality=80"
            }
        ],
        "img": [
            {
                "h": "Israeli military issues threat to residents of Tehran neighbourhood",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448385",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/2026-03-06T224123Z_1103769141_RC2AZJA142YW_RTRMADP_3_USA-TRUMP-1774889708.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "‘Dangerous escalation’: World reacts to Israel passing death penalty law",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/dangerous-escalation-world-reacts-to-israel-passing-death-penalty-law",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/reuters_69cadff6-1774903286.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Pentagon denies that Hegseth’s broker sought investment before Iran war",
                "d": null,
                "l": "https://www.aljazeera.com/economy/2026/3/31/pentagon-denies-hegseths-broker-sought-defence-investment-before-iran-war",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP26065535119989-3-1774916930.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "US says Trump ‘interested’ in asking Arab countries to pay for war on Iran",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/us-says-trump-interested-in-asking-arab-countries-to-pay-for-war-on-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/2026-03-24T232731Z_1296584938_RC2Q9KAY5C04_RTRMADP_3_IRAN-CRISIS-1774899820.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Trump threatens to ‘blow up’ all water desalination plants in Iran",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/trump-threatens-to-blow-up-all-desalination-plants-in-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/873A3867-1774794160.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "NBA: LeBron James’ triple-double powers Lakers to 120-101 win over Wizards",
                "d": null,
                "l": "https://www.aljazeera.com/sports/2026/3/31/lebron-james-records-triple-double-as-lakers-dominate-wizards",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP26090167250596-1774932965.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Israel’s parliament passes death penalty bill targeting Palestinians",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/israel-passes-discriminatory-death-penalty-bill-targeting-palestinians",
                "i": "https://www.aljazeera.com/wp-content/uploads/2021/05/Image-47.jpg?resize=96%2C96&quality=80"
            },
            {
                "h": "Green and Yellow: Two lines that separate me from my land",
                "d": null,
                "l": "https://www.aljazeera.com/opinions/2026/3/30/green-and-yellow-two-lines-that-separate-me-from-my-land",
                "i": "https://www.aljazeera.com/wp-content/uploads/2025/01/IMG-20250115-WA0000-1736938284.jpg?resize=96%2C96&quality=80"
            },
            {
                "h": "US-Israel attacks on Iran: Death toll and injuries live tracker",
                "d": "Preliminary figures are 1,937 dead in Iran, at least 20 in Israel, 13 US soldiers and 26 killed in Gulf states.",
                "l": "https://www.aljazeera.com/news/2026/3/1/us-israel-attacks-on-iran-death-toll-and-injuries-live-tracker",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/Live-tracker-04-1772372283.png?resize=770%2C513&quality=80"
            },
            {
                "h": "‘Nowhere is really safe’: Iranian dissidents grapple with US war in Iran",
                "d": "Critics of Iran’s government say they fear retribution while in exile, as well as growing anti-immigrant sentiment.",
                "l": "https://www.aljazeera.com/features/longform/2026/3/29/nowhere-is-really-safe-iranian-dissidents-grapple-with-us-war-in-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP24142131039884-1774570773.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "‘She left her body’: A mother’s fight against her daughter’s anorexia",
                "d": "When her daughter developed anorexia nervosa, Rita Orza faced a solitary struggle to help her child survive and recover.",
                "l": "https://www.aljazeera.com/features/longform/2026/3/28/she-left-her-body-a-mothers-fight-against-her-daughters-anorexia",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/LAVINIA_NOCELLI_AJ_-1773822491.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "Meet the children left without parents under El Salvador’s emergency decree",
                "d": "As El Salvador’s state of emergency turns four years old, families warn of the toll of the mass arrests on children.",
                "l": "https://www.aljazeera.com/news/longform/2026/3/27/meet-the-children-left-without-parents-under-el-salvadors-emergency-decree",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/DSC00428-1774484123.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "Sri Lanka braces for new economic crisis as war on Iran continues",
                "d": "For many Sri Lankans, the fuel shortage triggered by the war carries echoes of the 2022 economic crisis – with a twist.",
                "l": "https://www.aljazeera.com/features/2026/3/27/sri-lanka-braces-for-new-economic-crisis-as-war-on-iran-continues",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/IMG-20260326-WA0000-1774585730.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "‘Junk’: Faulty electronics from rich countries flood Nigeria with e-waste",
                "d": "Discarded, near-end-of-life electronics shipped from developed countries are adding to Nigeria’s growing e-waste burden.",
                "l": "https://www.aljazeera.com/features/2026/3/27/truly-junk-e-waste-from-rich-nations-floods-local-markets-in-nigeria",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP23194727242055-1774534288.jpg?resize=270%2C180&quality=80"
            }
        ],
        "noImg": [
            {
                "h": "Fire as Kuwaiti oil tanker hit ‘by Iran’; 3 UN soldiers killed in Lebanon",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed",
                "i": null
            },
            {
                "h": "No oil leakage, no injuries after attack on Kuwaiti oil tanker",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448473",
                "i": null
            },
            {
                "h": "Photos: US-Israeli attacks destroy residential buildings in Tehran",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448351",
                "i": null
            },
            {
                "h": "If you’re just joining us",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448424",
                "i": null
            },
            {
                "h": "The war in Iran: Key takeaways from Al Jazeera’s interview with Marco Rubio",
                "d": "US Secretary of State Marco Rubio spoke to Al Jazeera’s Hashem Ahelbarra about Iran war objectives.",
                "l": "https://www.aljazeera.com/news/2026/3/30/the-war-in-iran-key-takeaways-from-al-jazeeras-interview-with-marco-rubio",
                "i": null
            },
            {
                "h": "At least 70 killed, 30 wounded in Haiti gang attack, rights group says",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/31/at-least-70-killed-30-wounded-in-haiti-gang-attack-rights-group-says",
                "i": null
            },
            {
                "h": "Rubio denies US actions punitive, blames Cuba for economic failures",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/rubio-denies-us-punitive-actions-blames-cuba-for-economic-failures",
                "i": null
            },
            {
                "h": "Rubio says Strait of Hormuz to reopen ‘one way or another’ amid Iran war",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/rubio-tells-al-jazeera-strait-of-hormuz-will-reopen-one-way-or-another",
                "i": null
            },
            {
                "h": "Land Day in Gaza: Between memory and the fight for what remains",
                "d": null,
                "l": "https://www.aljazeera.com/features/2026/3/30/land-day-in-gaza-between-memory-and-the-fight-for-what-remains",
                "i": null
            },
            {
                "h": "‘I’m always watching’: A mother’s vigil in Mexico’s cancer system",
                "d": null,
                "l": "https://www.aljazeera.com/features/longform/2026/3/30/im-always-watching-a-mothers-vigil-in-mexicos-cancer-system",
                "i": null
            },
            {
                "h": "Palestine aIly Ireland under fire for allowing weapons transfers to Israel",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/palestine-aily-ireland-under-fire-for-allowing-weapons-transfers-to-israel",
                "i": null
            },
            {
                "h": "US airport lines shorten as TSA workers get paid",
                "d": null,
                "l": "https://www.aljazeera.com/economy/2026/3/30/us-airport-lines-shorten-as-tsa-workers-get-paid",
                "i": null
            },
            {
                "h": "We dug up medics in Gaza. A year later, international law remains buried",
                "d": null,
                "l": "https://www.aljazeera.com/opinions/2026/3/30/we-dug-up-medics-in-gaza-a-year-later-international-law-remains-buried",
                "i": null
            },
            {
                "h": "Opinion by Refaat IbrahimRefaat Ibrahim",
                "d": null,
                "l": "https://www.aljazeera.com/author/refaat-ibrahim",
                "i": null
            }
        ],
        "descImg": [
            {
                "h": "US-Israel attacks on Iran: Death toll and injuries live tracker",
                "d": "Preliminary figures are 1,937 dead in Iran, at least 20 in Israel, 13 US soldiers and 26 killed in Gulf states.",
                "l": "https://www.aljazeera.com/news/2026/3/1/us-israel-attacks-on-iran-death-toll-and-injuries-live-tracker",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/Live-tracker-04-1772372283.png?resize=770%2C513&quality=80"
            },
            {
                "h": "‘Nowhere is really safe’: Iranian dissidents grapple with US war in Iran",
                "d": "Critics of Iran’s government say they fear retribution while in exile, as well as growing anti-immigrant sentiment.",
                "l": "https://www.aljazeera.com/features/longform/2026/3/29/nowhere-is-really-safe-iranian-dissidents-grapple-with-us-war-in-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP24142131039884-1774570773.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "‘She left her body’: A mother’s fight against her daughter’s anorexia",
                "d": "When her daughter developed anorexia nervosa, Rita Orza faced a solitary struggle to help her child survive and recover.",
                "l": "https://www.aljazeera.com/features/longform/2026/3/28/she-left-her-body-a-mothers-fight-against-her-daughters-anorexia",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/LAVINIA_NOCELLI_AJ_-1773822491.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "Meet the children left without parents under El Salvador’s emergency decree",
                "d": "As El Salvador’s state of emergency turns four years old, families warn of the toll of the mass arrests on children.",
                "l": "https://www.aljazeera.com/news/longform/2026/3/27/meet-the-children-left-without-parents-under-el-salvadors-emergency-decree",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/DSC00428-1774484123.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "Sri Lanka braces for new economic crisis as war on Iran continues",
                "d": "For many Sri Lankans, the fuel shortage triggered by the war carries echoes of the 2022 economic crisis – with a twist.",
                "l": "https://www.aljazeera.com/features/2026/3/27/sri-lanka-braces-for-new-economic-crisis-as-war-on-iran-continues",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/IMG-20260326-WA0000-1774585730.jpg?resize=270%2C180&quality=80"
            },
            {
                "h": "‘Junk’: Faulty electronics from rich countries flood Nigeria with e-waste",
                "d": "Discarded, near-end-of-life electronics shipped from developed countries are adding to Nigeria’s growing e-waste burden.",
                "l": "https://www.aljazeera.com/features/2026/3/27/truly-junk-e-waste-from-rich-nations-floods-local-markets-in-nigeria",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP23194727242055-1774534288.jpg?resize=270%2C180&quality=80"
            }
        ],
        "descNoImg": [
            {
                "h": "The war in Iran: Key takeaways from Al Jazeera’s interview with Marco Rubio",
                "d": "US Secretary of State Marco Rubio spoke to Al Jazeera’s Hashem Ahelbarra about Iran war objectives.",
                "l": "https://www.aljazeera.com/news/2026/3/30/the-war-in-iran-key-takeaways-from-al-jazeeras-interview-with-marco-rubio",
                "i": null
            }
        ],
        "noDesc": [
            {
                "h": "Fire as Kuwaiti oil tanker hit ‘by Iran’; 3 UN soldiers killed in Lebanon",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed",
                "i": null
            },
            {
                "h": "No oil leakage, no injuries after attack on Kuwaiti oil tanker",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448473",
                "i": null
            },
            {
                "h": "Photos: US-Israeli attacks destroy residential buildings in Tehran",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448351",
                "i": null
            },
            {
                "h": "Israeli military issues threat to residents of Tehran neighbourhood",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448385",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/2026-03-06T224123Z_1103769141_RC2AZJA142YW_RTRMADP_3_USA-TRUMP-1774889708.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "If you’re just joining us",
                "d": null,
                "l": "https://www.aljazeera.com/news/liveblog/2026/3/31/iran-war-live-kuwaiti-oil-tanker-hit-in-dubai-port-3-un-troops-killed?update=4448424",
                "i": null
            },
            {
                "h": "‘Dangerous escalation’: World reacts to Israel passing death penalty law",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/dangerous-escalation-world-reacts-to-israel-passing-death-penalty-law",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/reuters_69cadff6-1774903286.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Pentagon denies that Hegseth’s broker sought investment before Iran war",
                "d": null,
                "l": "https://www.aljazeera.com/economy/2026/3/31/pentagon-denies-hegseths-broker-sought-defence-investment-before-iran-war",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP26065535119989-3-1774916930.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "US says Trump ‘interested’ in asking Arab countries to pay for war on Iran",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/us-says-trump-interested-in-asking-arab-countries-to-pay-for-war-on-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/2026-03-24T232731Z_1296584938_RC2Q9KAY5C04_RTRMADP_3_IRAN-CRISIS-1774899820.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "At least 70 killed, 30 wounded in Haiti gang attack, rights group says",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/31/at-least-70-killed-30-wounded-in-haiti-gang-attack-rights-group-says",
                "i": null
            },
            {
                "h": "Rubio denies US actions punitive, blames Cuba for economic failures",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/rubio-denies-us-punitive-actions-blames-cuba-for-economic-failures",
                "i": null
            },
            {
                "h": "Rubio says Strait of Hormuz to reopen ‘one way or another’ amid Iran war",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/rubio-tells-al-jazeera-strait-of-hormuz-will-reopen-one-way-or-another",
                "i": null
            },
            {
                "h": "Trump threatens to ‘blow up’ all water desalination plants in Iran",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/trump-threatens-to-blow-up-all-desalination-plants-in-iran",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/873A3867-1774794160.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "Land Day in Gaza: Between memory and the fight for what remains",
                "d": null,
                "l": "https://www.aljazeera.com/features/2026/3/30/land-day-in-gaza-between-memory-and-the-fight-for-what-remains",
                "i": null
            },
            {
                "h": "‘I’m always watching’: A mother’s vigil in Mexico’s cancer system",
                "d": null,
                "l": "https://www.aljazeera.com/features/longform/2026/3/30/im-always-watching-a-mothers-vigil-in-mexicos-cancer-system",
                "i": null
            },
            {
                "h": "Palestine aIly Ireland under fire for allowing weapons transfers to Israel",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/palestine-aily-ireland-under-fire-for-allowing-weapons-transfers-to-israel",
                "i": null
            },
            {
                "h": "NBA: LeBron James’ triple-double powers Lakers to 120-101 win over Wizards",
                "d": null,
                "l": "https://www.aljazeera.com/sports/2026/3/31/lebron-james-records-triple-double-as-lakers-dominate-wizards",
                "i": "https://www.aljazeera.com/wp-content/uploads/2026/03/AP26090167250596-1774932965.jpg?resize=770%2C513&quality=80"
            },
            {
                "h": "US airport lines shorten as TSA workers get paid",
                "d": null,
                "l": "https://www.aljazeera.com/economy/2026/3/30/us-airport-lines-shorten-as-tsa-workers-get-paid",
                "i": null
            },
            {
                "h": "Israel’s parliament passes death penalty bill targeting Palestinians",
                "d": null,
                "l": "https://www.aljazeera.com/news/2026/3/30/israel-passes-discriminatory-death-penalty-bill-targeting-palestinians",
                "i": "https://www.aljazeera.com/wp-content/uploads/2021/05/Image-47.jpg?resize=96%2C96&quality=80"
            },
            {
                "h": "We dug up medics in Gaza. A year later, international law remains buried",
                "d": null,
                "l": "https://www.aljazeera.com/opinions/2026/3/30/we-dug-up-medics-in-gaza-a-year-later-international-law-remains-buried",
                "i": null
            },
            {
                "h": "Green and Yellow: Two lines that separate me from my land",
                "d": null,
                "l": "https://www.aljazeera.com/opinions/2026/3/30/green-and-yellow-two-lines-that-separate-me-from-my-land",
                "i": "https://www.aljazeera.com/wp-content/uploads/2025/01/IMG-20250115-WA0000-1736938284.jpg?resize=96%2C96&quality=80"
            },
            {
                "h": "Opinion by Refaat IbrahimRefaat Ibrahim",
                "d": null,
                "l": "https://www.aljazeera.com/author/refaat-ibrahim",
                "i": null
            }
        ]
    },
    "BBC": {
        "all": [
            {
                "h": "Netanyahu says military aims in Iran 'beyond halfway' complete, as Kuwaiti oil tanker hit in Dubai",
                "d": "Meanwhile, attacks continue in Iran, Lebanon, and across the region - with a refinery in Israel set on fire by debris from an intercepted missile.",
                "l": "https://www.bbc.com/news/live/c8jke9v9xv9t",
                "i": "https://static.files.bbci.co.uk/bbcdotcom/web/20260325-091753-b5bfa7b781-web-2.42.1-2/grey-placeholder.png"
            },
            {
                "h": "'I knew something wasn't right': Wrong sperm given to families by IVF clinics",
                "d": "Families of seven children believe the wrong sperm or egg donors were used in their IVF treatment at a clinic in Northern Cyprus.",
                "l": "https://www.bbc.com/news/articles/c74v5jd5zkjo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eabf/live/36bef6c0-278e-11f1-a79a-77e93010d956.jpg.webp"
            },
            {
                "h": "Palestinians convicted of deadly attacks face death penalty under new Israeli law",
                "d": "The new law, passed on Monday, was pushed hard by the far-right and Security Minister Itamar Ben-Gvir.",
                "l": "https://www.bbc.com/news/articles/cp8dkd6lnjdo",
                "i": null
            },
            {
                "h": "Gazan mother reunited with evacuated daughter after two years",
                "d": "The girl is among at least eight children who were premature newborns when they were evacuated during heavy fighting in Gaza at the start of the war.",
                "l": "https://www.bbc.com/news/articles/czex10lngzjo",
                "i": null
            },
            {
                "h": "How Pakistan won over Trump to become an unlikely mediator in the Iran war",
                "d": "Pakistan's role as intermediary in this conflict took many by surprise. But perhaps it shouldn't have.",
                "l": "https://www.bbc.com/news/articles/cy91vrzxn34o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eed4/live/2d00ae60-2cb8-11f1-b9bb-6dfb750e57ca.jpg.webp"
            },
            {
                "h": "Shock, sadness and relief in town at centre of Australia's seven-month manhunt",
                "d": "Porepunkah has been in the spotlight since Dezi Freeman shot dead two police officers last year.",
                "l": "https://www.bbc.com/news/articles/cq59wj31vl4o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/4aea/live/fbf1c0b0-2c95-11f1-85b2-2d183ed2ae9c.png.webp"
            },
            {
                "h": "Huge fires at Russian oil facilities following Ukraine strikes, satellite images show",
                "d": "BBC Verify examines recent damage to three key Russian oil export facilities near the Baltic Sea.",
                "l": "https://www.bbc.com/news/articles/c9qdwpnwzwpo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/ab03/live/094563d0-2c59-11f1-934f-036468834728.jpg.webp"
            },
            {
                "h": "Céline Dion announces comeback shows: 'I'm so ready for this'",
                "d": "The star was diagnosed with a rare condition that affects her singing voice and her ability to walk.",
                "l": "https://www.bbc.com/news/articles/c0708dkm2lko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1775/live/f8b3a060-2c0b-11f1-b5a6-011ae525765c.jpg.webp"
            },
            {
                "h": "Two Indonesian UN peacekeepers killed in explosion in Lebanon",
                "d": null,
                "l": "https://www.bbc.com/news/articles/c4gd20evgp0o",
                "i": null
            },
            {
                "h": "'A succulent Chinese meal' - iconic Australian quote immortalised in national film archive",
                "d": null,
                "l": "https://www.bbc.com/news/articles/c3exvk1207ko",
                "i": null
            },
            {
                "h": "King Charles should meet Epstein victims, US lawmaker says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cn78xp0m75zo",
                "i": null
            },
            {
                "h": "Most Syrian refugees in Germany expected to return home in three years, Merz says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cy41vqx4pdzo",
                "i": null
            },
            {
                "h": "Social media firms must better enforce Australia under-16 ban, watchdog says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cy4181pkxl2o",
                "i": null
            },
            {
                "h": "What was the 1970s oil crisis, and are we heading for something worse?",
                "d": "While both crises involve oil, experts say there are some important differences between what happened in the 1970s and today.",
                "l": "https://www.bbc.com/news/articles/c78lj4976lvo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/e9e7/live/befaf650-2c2b-11f1-b8c9-f5058c0aec9a.jpg.webp"
            },
            {
                "h": "Long queues in Myanmar as Iran war fuel crisis deepens",
                "d": "Drivers are queuing for hours at petrol stations in Myanmar as the Iran war continues to send shockwaves across the globe.",
                "l": "https://www.bbc.com/news/videos/cn08w9ye38yo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/f1e7/live/cc704a40-2c46-11f1-a79a-77e93010d956.jpg.webp"
            },
            {
                "h": "Inside the cockpit of RAF tanker during defensive mission against Iranian drones",
                "d": "Defence correspondent Jonathan Beale flies onboard a Royal Air Force Voyager as it refuels jets in the Middle East.",
                "l": "https://www.bbc.com/news/articles/cdrmg6x2rgxo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1cc3/live/38831e50-2c57-11f1-934f-036468834728.jpg.webp"
            },
            {
                "h": "How Trump and the oil markets move in sync: A tango in five charts",
                "d": "Oil markets have been sensitive to Donald Trump's comments on the war. But are traders growing less responsive?",
                "l": "https://www.bbc.com/news/articles/cvgk8zk9epgo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/afff/live/0ed104c0-29fd-11f1-99ef-b5dfea7d5974.jpg.webp"
            },
            {
                "h": "Who are the Artemis II astronauts heading to the Moon?",
                "d": "The crew, who are accomplished pilots, engineers and scientists, reveal their hopes, fears and family sacrifices.",
                "l": "https://www.bbc.com/news/articles/cdj7e11pw10o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/d4da/live/9aa7fb10-26a7-11f1-9a4b-834c9ce445e3.jpg.webp"
            },
            {
                "h": "Euphoria season three trailer: Everything we know so far",
                "d": "The third season will air on 12 April and picks up five years on from the last episode.",
                "l": "https://www.bbc.com/news/articles/cx23vxkj0zmo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/ba8f/live/a0536de0-2c3f-11f1-88b9-4987f82331d9.jpg.webp"
            },
            {
                "h": "Are domes and spheres the future of entertainment?",
                "d": "Rivals are emerging for the Las Vegas Sphere - are domes and spheres the future for entertainment?",
                "l": "https://www.bbc.com/news/articles/cq6q66n86qyo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/99f5/live/e3a1e4e0-2380-11f1-b297-95b0a0a8331e.jpg.webp"
            },
            {
                "h": "Behind the scenes: Astronaut training for Nasa’s moon mission",
                "d": "Training for the Artemis II flight took place at the Johnson Space Center in Texas, and began soon after the crew was named in 2023.",
                "l": "https://www.bbc.com/news/videos/c4gx7rq55jjo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/b62b/live/ef3b5a50-2c56-11f1-b297-95b0a0a8331e.jpg.webp"
            },
            {
                "h": "Will crash shake golf from its dependency on Woods?",
                "d": "Golf correspondent Iain Carter assesses what the impact of Tiger Woods' latest crash might be on his roles in golf.",
                "l": "https://www.bbc.com/sport/golf/articles/cvg0p8yzemyo",
                "i": null
            },
            {
                "h": "After sex abuse claims, activists and lawmakers rethink Cesar Chavez Day",
                "d": "California has renamed Cesar Chavez Day to Farmworkers Day after the labour-rights icon was accused of sexual abuse.",
                "l": "https://www.bbc.com/news/articles/crm17m2gzl2o",
                "i": null
            },
            {
                "h": "'No Kings' protesters gather across the US as Bruce Springsteen joins rally",
                "d": null,
                "l": "https://www.bbc.com/news/videos/clyx5kne59no",
                "i": null
            },
            {
                "h": "Inside Nasa's moon spacesuit lab ahead of Artemis launch",
                "d": null,
                "l": "https://www.bbc.com/news/videos/cvgknq28nlko",
                "i": null
            },
            {
                "h": "'Our home is gone': BBC speaks to displaced families in Lebanon",
                "d": null,
                "l": "https://www.bbc.com/news/videos/clyr530yry5o",
                "i": null
            },
            {
                "h": "Kid Rock sparks US Army investigation after helicopter flyby at his mansion",
                "d": "The musician posted a video of two military helicopters hovering outside his Tennessee home on Saturday.",
                "l": "https://www.bbc.com/news/articles/cdrmgvzm62no",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/2af8/live/290cc370-2cae-11f1-ac9d-7d5d99b0df98.jpg.webp"
            },
            {
                "h": "Korean Air takes emergency action as fuel prices soar",
                "d": "The national flag carrier said it will cut costs as energy prices soar due to the Iran war.",
                "l": "https://www.bbc.com/news/articles/c5yvg42kr21o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/de8d/live/ee5efc10-2cae-11f1-adae-bfdd9b2184de.jpg.webp"
            },
            {
                "h": "Barbie Dream Fest in Florida to issue refunds after fan complaints",
                "d": "Fans, who paid up to $450 (£340), complained of a grey convention centre backdrop and a \"swag bag\" that included only a plastic pouch with a Barbie...",
                "l": "https://www.bbc.com/news/articles/cp3l1422d3qo",
                "i": null
            },
            {
                "h": "Mexico demands answers after another migrant dies in ICE custody",
                "d": "President Sheinbaum vows to take action after the death of a Mexican last week at a California facility.",
                "l": "https://www.bbc.com/news/articles/c15dvdx32v0o",
                "i": null
            },
            {
                "h": "Michigan synagogue attack was Hezbollah-inspired act of terrorism, FBI says",
                "d": "Prior to the attack, the suspect searched online for pro-Hezbollah news channels and for large gatherings of Israelis in Michigan, the FBI said on...",
                "l": "https://www.bbc.com/news/articles/cj0vzvdldv0o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/4935/live/5c05cd80-2c86-11f1-acf0-1dd7b156a747.jpg.webp"
            },
            {
                "h": "Air Canada CEO to retire after English-only condolence video controversy",
                "d": "Michael Rousseau faced calls to resign for his message after the Air Canada crash at LaGuardia airport killed two pilots, including one French-Cana...",
                "l": "https://www.bbc.com/news/articles/cgme8xy2rl1o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/a5da/live/17b9c0c0-2c3e-11f1-9d83-af3423d2a1a1.jpg.webp"
            },
            {
                "h": "Princesses Beatrice and Eugenie won't be at royal Easter service",
                "d": "They are understood to have made \"alternative plans\" instead of joining the Royal Family in Windsor.",
                "l": "https://www.bbc.com/news/articles/cx247087ejko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/bea4/live/cf19dae0-2c50-11f1-824a-573867676f63.jpg.webp"
            },
            {
                "h": "De Zerbi in advanced talks to become Spurs manager",
                "d": "Tottenham Hotspur enter into advanced talks with Roberto de Zerbi, with the former Brighton manager now willing to take charge immediately, accordi...",
                "l": "https://www.bbc.com/sport/football/articles/cq59wed70v5o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eb83/live/34091dd0-2c29-11f1-8768-1105331460e6.jpg.webp"
            },
            {
                "h": "Five Euro 2028 tickets 'cost same as World Cup parking space'",
                "d": "Uefa is to expected to broadly freeze prices at Euro 2028 - meaning supporters would be able to buy five tickets for the cost of one parking space...",
                "l": "https://www.bbc.com/sport/football/articles/cwyd0pzmv0jo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1a5c/live/d83b9ce0-2c4f-11f1-824a-573867676f63.jpg.webp"
            },
            {
                "h": "Broken glass makes Horner return difficult - Wolff",
                "d": "A return to Formula 1 will be difficult for former Red Bull team principal Christian Horner because he has \"broken quite a lot of glass\", says ex-M...",
                "l": "https://www.bbc.com/sport/formula1/articles/cvg087y1gx3o",
                "i": null
            },
            {
                "h": "Kosovo in euphoria as they dream of World Cup history",
                "d": "Having gained independence in 2008, Kosovo are one game away from qualifying for the World Cup and sparking \"the biggest celebrations ever seen in...",
                "l": "https://www.bbc.com/sport/football/articles/c33lzryg2rpo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/d850/live/170bb960-2c31-11f1-b8c9-f5058c0aec9a.jpg.webp"
            },
            {
                "h": "Olise? Vinicius? Lamine Yamal? Ranking the most exciting wide men",
                "d": "Few things in football are more exciting than an in-form wide man, but who are the most exciting in the world right night?",
                "l": "https://www.bbc.com/sport/football/articles/cvg0wgy2ve7o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/2e38/live/430fa280-28f6-11f1-b297-95b0a0a8331e.png.webp"
            },
            {
                "h": "Tuchel not angry over England withdrawals",
                "d": "England manager Thomas Tuchel says he is not disappointed with the players who have pulled out of the squad for Tuesday's friendly against Japan.",
                "l": "https://www.bbc.com/sport/football/articles/cvg39k8274ko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/5deb/live/f18f4620-2c3a-11f1-a485-4515f7cdb641.jpg.webp"
            }
        ],
        "img": [
            {
                "h": "Netanyahu says military aims in Iran 'beyond halfway' complete, as Kuwaiti oil tanker hit in Dubai",
                "d": "Meanwhile, attacks continue in Iran, Lebanon, and across the region - with a refinery in Israel set on fire by debris from an intercepted missile.",
                "l": "https://www.bbc.com/news/live/c8jke9v9xv9t",
                "i": "https://static.files.bbci.co.uk/bbcdotcom/web/20260325-091753-b5bfa7b781-web-2.42.1-2/grey-placeholder.png"
            },
            {
                "h": "'I knew something wasn't right': Wrong sperm given to families by IVF clinics",
                "d": "Families of seven children believe the wrong sperm or egg donors were used in their IVF treatment at a clinic in Northern Cyprus.",
                "l": "https://www.bbc.com/news/articles/c74v5jd5zkjo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eabf/live/36bef6c0-278e-11f1-a79a-77e93010d956.jpg.webp"
            },
            {
                "h": "How Pakistan won over Trump to become an unlikely mediator in the Iran war",
                "d": "Pakistan's role as intermediary in this conflict took many by surprise. But perhaps it shouldn't have.",
                "l": "https://www.bbc.com/news/articles/cy91vrzxn34o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eed4/live/2d00ae60-2cb8-11f1-b9bb-6dfb750e57ca.jpg.webp"
            },
            {
                "h": "Shock, sadness and relief in town at centre of Australia's seven-month manhunt",
                "d": "Porepunkah has been in the spotlight since Dezi Freeman shot dead two police officers last year.",
                "l": "https://www.bbc.com/news/articles/cq59wj31vl4o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/4aea/live/fbf1c0b0-2c95-11f1-85b2-2d183ed2ae9c.png.webp"
            },
            {
                "h": "Huge fires at Russian oil facilities following Ukraine strikes, satellite images show",
                "d": "BBC Verify examines recent damage to three key Russian oil export facilities near the Baltic Sea.",
                "l": "https://www.bbc.com/news/articles/c9qdwpnwzwpo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/ab03/live/094563d0-2c59-11f1-934f-036468834728.jpg.webp"
            },
            {
                "h": "Céline Dion announces comeback shows: 'I'm so ready for this'",
                "d": "The star was diagnosed with a rare condition that affects her singing voice and her ability to walk.",
                "l": "https://www.bbc.com/news/articles/c0708dkm2lko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1775/live/f8b3a060-2c0b-11f1-b5a6-011ae525765c.jpg.webp"
            },
            {
                "h": "What was the 1970s oil crisis, and are we heading for something worse?",
                "d": "While both crises involve oil, experts say there are some important differences between what happened in the 1970s and today.",
                "l": "https://www.bbc.com/news/articles/c78lj4976lvo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/e9e7/live/befaf650-2c2b-11f1-b8c9-f5058c0aec9a.jpg.webp"
            },
            {
                "h": "Long queues in Myanmar as Iran war fuel crisis deepens",
                "d": "Drivers are queuing for hours at petrol stations in Myanmar as the Iran war continues to send shockwaves across the globe.",
                "l": "https://www.bbc.com/news/videos/cn08w9ye38yo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/f1e7/live/cc704a40-2c46-11f1-a79a-77e93010d956.jpg.webp"
            },
            {
                "h": "Inside the cockpit of RAF tanker during defensive mission against Iranian drones",
                "d": "Defence correspondent Jonathan Beale flies onboard a Royal Air Force Voyager as it refuels jets in the Middle East.",
                "l": "https://www.bbc.com/news/articles/cdrmg6x2rgxo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1cc3/live/38831e50-2c57-11f1-934f-036468834728.jpg.webp"
            },
            {
                "h": "How Trump and the oil markets move in sync: A tango in five charts",
                "d": "Oil markets have been sensitive to Donald Trump's comments on the war. But are traders growing less responsive?",
                "l": "https://www.bbc.com/news/articles/cvgk8zk9epgo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/afff/live/0ed104c0-29fd-11f1-99ef-b5dfea7d5974.jpg.webp"
            },
            {
                "h": "Who are the Artemis II astronauts heading to the Moon?",
                "d": "The crew, who are accomplished pilots, engineers and scientists, reveal their hopes, fears and family sacrifices.",
                "l": "https://www.bbc.com/news/articles/cdj7e11pw10o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/d4da/live/9aa7fb10-26a7-11f1-9a4b-834c9ce445e3.jpg.webp"
            },
            {
                "h": "Euphoria season three trailer: Everything we know so far",
                "d": "The third season will air on 12 April and picks up five years on from the last episode.",
                "l": "https://www.bbc.com/news/articles/cx23vxkj0zmo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/ba8f/live/a0536de0-2c3f-11f1-88b9-4987f82331d9.jpg.webp"
            },
            {
                "h": "Are domes and spheres the future of entertainment?",
                "d": "Rivals are emerging for the Las Vegas Sphere - are domes and spheres the future for entertainment?",
                "l": "https://www.bbc.com/news/articles/cq6q66n86qyo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/99f5/live/e3a1e4e0-2380-11f1-b297-95b0a0a8331e.jpg.webp"
            },
            {
                "h": "Behind the scenes: Astronaut training for Nasa’s moon mission",
                "d": "Training for the Artemis II flight took place at the Johnson Space Center in Texas, and began soon after the crew was named in 2023.",
                "l": "https://www.bbc.com/news/videos/c4gx7rq55jjo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/b62b/live/ef3b5a50-2c56-11f1-b297-95b0a0a8331e.jpg.webp"
            },
            {
                "h": "Kid Rock sparks US Army investigation after helicopter flyby at his mansion",
                "d": "The musician posted a video of two military helicopters hovering outside his Tennessee home on Saturday.",
                "l": "https://www.bbc.com/news/articles/cdrmgvzm62no",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/2af8/live/290cc370-2cae-11f1-ac9d-7d5d99b0df98.jpg.webp"
            },
            {
                "h": "Korean Air takes emergency action as fuel prices soar",
                "d": "The national flag carrier said it will cut costs as energy prices soar due to the Iran war.",
                "l": "https://www.bbc.com/news/articles/c5yvg42kr21o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/de8d/live/ee5efc10-2cae-11f1-adae-bfdd9b2184de.jpg.webp"
            },
            {
                "h": "Michigan synagogue attack was Hezbollah-inspired act of terrorism, FBI says",
                "d": "Prior to the attack, the suspect searched online for pro-Hezbollah news channels and for large gatherings of Israelis in Michigan, the FBI said on...",
                "l": "https://www.bbc.com/news/articles/cj0vzvdldv0o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/4935/live/5c05cd80-2c86-11f1-acf0-1dd7b156a747.jpg.webp"
            },
            {
                "h": "Air Canada CEO to retire after English-only condolence video controversy",
                "d": "Michael Rousseau faced calls to resign for his message after the Air Canada crash at LaGuardia airport killed two pilots, including one French-Cana...",
                "l": "https://www.bbc.com/news/articles/cgme8xy2rl1o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/a5da/live/17b9c0c0-2c3e-11f1-9d83-af3423d2a1a1.jpg.webp"
            },
            {
                "h": "Princesses Beatrice and Eugenie won't be at royal Easter service",
                "d": "They are understood to have made \"alternative plans\" instead of joining the Royal Family in Windsor.",
                "l": "https://www.bbc.com/news/articles/cx247087ejko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/bea4/live/cf19dae0-2c50-11f1-824a-573867676f63.jpg.webp"
            },
            {
                "h": "De Zerbi in advanced talks to become Spurs manager",
                "d": "Tottenham Hotspur enter into advanced talks with Roberto de Zerbi, with the former Brighton manager now willing to take charge immediately, accordi...",
                "l": "https://www.bbc.com/sport/football/articles/cq59wed70v5o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eb83/live/34091dd0-2c29-11f1-8768-1105331460e6.jpg.webp"
            },
            {
                "h": "Five Euro 2028 tickets 'cost same as World Cup parking space'",
                "d": "Uefa is to expected to broadly freeze prices at Euro 2028 - meaning supporters would be able to buy five tickets for the cost of one parking space...",
                "l": "https://www.bbc.com/sport/football/articles/cwyd0pzmv0jo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1a5c/live/d83b9ce0-2c4f-11f1-824a-573867676f63.jpg.webp"
            },
            {
                "h": "Kosovo in euphoria as they dream of World Cup history",
                "d": "Having gained independence in 2008, Kosovo are one game away from qualifying for the World Cup and sparking \"the biggest celebrations ever seen in...",
                "l": "https://www.bbc.com/sport/football/articles/c33lzryg2rpo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/d850/live/170bb960-2c31-11f1-b8c9-f5058c0aec9a.jpg.webp"
            },
            {
                "h": "Olise? Vinicius? Lamine Yamal? Ranking the most exciting wide men",
                "d": "Few things in football are more exciting than an in-form wide man, but who are the most exciting in the world right night?",
                "l": "https://www.bbc.com/sport/football/articles/cvg0wgy2ve7o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/2e38/live/430fa280-28f6-11f1-b297-95b0a0a8331e.png.webp"
            },
            {
                "h": "Tuchel not angry over England withdrawals",
                "d": "England manager Thomas Tuchel says he is not disappointed with the players who have pulled out of the squad for Tuesday's friendly against Japan.",
                "l": "https://www.bbc.com/sport/football/articles/cvg39k8274ko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/5deb/live/f18f4620-2c3a-11f1-a485-4515f7cdb641.jpg.webp"
            }
        ],
        "noImg": [
            {
                "h": "Palestinians convicted of deadly attacks face death penalty under new Israeli law",
                "d": "The new law, passed on Monday, was pushed hard by the far-right and Security Minister Itamar Ben-Gvir.",
                "l": "https://www.bbc.com/news/articles/cp8dkd6lnjdo",
                "i": null
            },
            {
                "h": "Gazan mother reunited with evacuated daughter after two years",
                "d": "The girl is among at least eight children who were premature newborns when they were evacuated during heavy fighting in Gaza at the start of the war.",
                "l": "https://www.bbc.com/news/articles/czex10lngzjo",
                "i": null
            },
            {
                "h": "Two Indonesian UN peacekeepers killed in explosion in Lebanon",
                "d": null,
                "l": "https://www.bbc.com/news/articles/c4gd20evgp0o",
                "i": null
            },
            {
                "h": "'A succulent Chinese meal' - iconic Australian quote immortalised in national film archive",
                "d": null,
                "l": "https://www.bbc.com/news/articles/c3exvk1207ko",
                "i": null
            },
            {
                "h": "King Charles should meet Epstein victims, US lawmaker says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cn78xp0m75zo",
                "i": null
            },
            {
                "h": "Most Syrian refugees in Germany expected to return home in three years, Merz says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cy41vqx4pdzo",
                "i": null
            },
            {
                "h": "Social media firms must better enforce Australia under-16 ban, watchdog says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cy4181pkxl2o",
                "i": null
            },
            {
                "h": "Will crash shake golf from its dependency on Woods?",
                "d": "Golf correspondent Iain Carter assesses what the impact of Tiger Woods' latest crash might be on his roles in golf.",
                "l": "https://www.bbc.com/sport/golf/articles/cvg0p8yzemyo",
                "i": null
            },
            {
                "h": "After sex abuse claims, activists and lawmakers rethink Cesar Chavez Day",
                "d": "California has renamed Cesar Chavez Day to Farmworkers Day after the labour-rights icon was accused of sexual abuse.",
                "l": "https://www.bbc.com/news/articles/crm17m2gzl2o",
                "i": null
            },
            {
                "h": "'No Kings' protesters gather across the US as Bruce Springsteen joins rally",
                "d": null,
                "l": "https://www.bbc.com/news/videos/clyx5kne59no",
                "i": null
            },
            {
                "h": "Inside Nasa's moon spacesuit lab ahead of Artemis launch",
                "d": null,
                "l": "https://www.bbc.com/news/videos/cvgknq28nlko",
                "i": null
            },
            {
                "h": "'Our home is gone': BBC speaks to displaced families in Lebanon",
                "d": null,
                "l": "https://www.bbc.com/news/videos/clyr530yry5o",
                "i": null
            },
            {
                "h": "Barbie Dream Fest in Florida to issue refunds after fan complaints",
                "d": "Fans, who paid up to $450 (£340), complained of a grey convention centre backdrop and a \"swag bag\" that included only a plastic pouch with a Barbie...",
                "l": "https://www.bbc.com/news/articles/cp3l1422d3qo",
                "i": null
            },
            {
                "h": "Mexico demands answers after another migrant dies in ICE custody",
                "d": "President Sheinbaum vows to take action after the death of a Mexican last week at a California facility.",
                "l": "https://www.bbc.com/news/articles/c15dvdx32v0o",
                "i": null
            },
            {
                "h": "Broken glass makes Horner return difficult - Wolff",
                "d": "A return to Formula 1 will be difficult for former Red Bull team principal Christian Horner because he has \"broken quite a lot of glass\", says ex-M...",
                "l": "https://www.bbc.com/sport/formula1/articles/cvg087y1gx3o",
                "i": null
            }
        ],
        "descImg": [
            {
                "h": "Netanyahu says military aims in Iran 'beyond halfway' complete, as Kuwaiti oil tanker hit in Dubai",
                "d": "Meanwhile, attacks continue in Iran, Lebanon, and across the region - with a refinery in Israel set on fire by debris from an intercepted missile.",
                "l": "https://www.bbc.com/news/live/c8jke9v9xv9t",
                "i": "https://static.files.bbci.co.uk/bbcdotcom/web/20260325-091753-b5bfa7b781-web-2.42.1-2/grey-placeholder.png"
            },
            {
                "h": "'I knew something wasn't right': Wrong sperm given to families by IVF clinics",
                "d": "Families of seven children believe the wrong sperm or egg donors were used in their IVF treatment at a clinic in Northern Cyprus.",
                "l": "https://www.bbc.com/news/articles/c74v5jd5zkjo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eabf/live/36bef6c0-278e-11f1-a79a-77e93010d956.jpg.webp"
            },
            {
                "h": "How Pakistan won over Trump to become an unlikely mediator in the Iran war",
                "d": "Pakistan's role as intermediary in this conflict took many by surprise. But perhaps it shouldn't have.",
                "l": "https://www.bbc.com/news/articles/cy91vrzxn34o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eed4/live/2d00ae60-2cb8-11f1-b9bb-6dfb750e57ca.jpg.webp"
            },
            {
                "h": "Shock, sadness and relief in town at centre of Australia's seven-month manhunt",
                "d": "Porepunkah has been in the spotlight since Dezi Freeman shot dead two police officers last year.",
                "l": "https://www.bbc.com/news/articles/cq59wj31vl4o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/4aea/live/fbf1c0b0-2c95-11f1-85b2-2d183ed2ae9c.png.webp"
            },
            {
                "h": "Huge fires at Russian oil facilities following Ukraine strikes, satellite images show",
                "d": "BBC Verify examines recent damage to three key Russian oil export facilities near the Baltic Sea.",
                "l": "https://www.bbc.com/news/articles/c9qdwpnwzwpo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/ab03/live/094563d0-2c59-11f1-934f-036468834728.jpg.webp"
            },
            {
                "h": "Céline Dion announces comeback shows: 'I'm so ready for this'",
                "d": "The star was diagnosed with a rare condition that affects her singing voice and her ability to walk.",
                "l": "https://www.bbc.com/news/articles/c0708dkm2lko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1775/live/f8b3a060-2c0b-11f1-b5a6-011ae525765c.jpg.webp"
            },
            {
                "h": "What was the 1970s oil crisis, and are we heading for something worse?",
                "d": "While both crises involve oil, experts say there are some important differences between what happened in the 1970s and today.",
                "l": "https://www.bbc.com/news/articles/c78lj4976lvo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/e9e7/live/befaf650-2c2b-11f1-b8c9-f5058c0aec9a.jpg.webp"
            },
            {
                "h": "Long queues in Myanmar as Iran war fuel crisis deepens",
                "d": "Drivers are queuing for hours at petrol stations in Myanmar as the Iran war continues to send shockwaves across the globe.",
                "l": "https://www.bbc.com/news/videos/cn08w9ye38yo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/f1e7/live/cc704a40-2c46-11f1-a79a-77e93010d956.jpg.webp"
            },
            {
                "h": "Inside the cockpit of RAF tanker during defensive mission against Iranian drones",
                "d": "Defence correspondent Jonathan Beale flies onboard a Royal Air Force Voyager as it refuels jets in the Middle East.",
                "l": "https://www.bbc.com/news/articles/cdrmg6x2rgxo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1cc3/live/38831e50-2c57-11f1-934f-036468834728.jpg.webp"
            },
            {
                "h": "How Trump and the oil markets move in sync: A tango in five charts",
                "d": "Oil markets have been sensitive to Donald Trump's comments on the war. But are traders growing less responsive?",
                "l": "https://www.bbc.com/news/articles/cvgk8zk9epgo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/afff/live/0ed104c0-29fd-11f1-99ef-b5dfea7d5974.jpg.webp"
            },
            {
                "h": "Who are the Artemis II astronauts heading to the Moon?",
                "d": "The crew, who are accomplished pilots, engineers and scientists, reveal their hopes, fears and family sacrifices.",
                "l": "https://www.bbc.com/news/articles/cdj7e11pw10o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/d4da/live/9aa7fb10-26a7-11f1-9a4b-834c9ce445e3.jpg.webp"
            },
            {
                "h": "Euphoria season three trailer: Everything we know so far",
                "d": "The third season will air on 12 April and picks up five years on from the last episode.",
                "l": "https://www.bbc.com/news/articles/cx23vxkj0zmo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/ba8f/live/a0536de0-2c3f-11f1-88b9-4987f82331d9.jpg.webp"
            },
            {
                "h": "Are domes and spheres the future of entertainment?",
                "d": "Rivals are emerging for the Las Vegas Sphere - are domes and spheres the future for entertainment?",
                "l": "https://www.bbc.com/news/articles/cq6q66n86qyo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/99f5/live/e3a1e4e0-2380-11f1-b297-95b0a0a8331e.jpg.webp"
            },
            {
                "h": "Behind the scenes: Astronaut training for Nasa’s moon mission",
                "d": "Training for the Artemis II flight took place at the Johnson Space Center in Texas, and began soon after the crew was named in 2023.",
                "l": "https://www.bbc.com/news/videos/c4gx7rq55jjo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/b62b/live/ef3b5a50-2c56-11f1-b297-95b0a0a8331e.jpg.webp"
            },
            {
                "h": "Kid Rock sparks US Army investigation after helicopter flyby at his mansion",
                "d": "The musician posted a video of two military helicopters hovering outside his Tennessee home on Saturday.",
                "l": "https://www.bbc.com/news/articles/cdrmgvzm62no",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/2af8/live/290cc370-2cae-11f1-ac9d-7d5d99b0df98.jpg.webp"
            },
            {
                "h": "Korean Air takes emergency action as fuel prices soar",
                "d": "The national flag carrier said it will cut costs as energy prices soar due to the Iran war.",
                "l": "https://www.bbc.com/news/articles/c5yvg42kr21o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/de8d/live/ee5efc10-2cae-11f1-adae-bfdd9b2184de.jpg.webp"
            },
            {
                "h": "Michigan synagogue attack was Hezbollah-inspired act of terrorism, FBI says",
                "d": "Prior to the attack, the suspect searched online for pro-Hezbollah news channels and for large gatherings of Israelis in Michigan, the FBI said on...",
                "l": "https://www.bbc.com/news/articles/cj0vzvdldv0o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/4935/live/5c05cd80-2c86-11f1-acf0-1dd7b156a747.jpg.webp"
            },
            {
                "h": "Air Canada CEO to retire after English-only condolence video controversy",
                "d": "Michael Rousseau faced calls to resign for his message after the Air Canada crash at LaGuardia airport killed two pilots, including one French-Cana...",
                "l": "https://www.bbc.com/news/articles/cgme8xy2rl1o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/a5da/live/17b9c0c0-2c3e-11f1-9d83-af3423d2a1a1.jpg.webp"
            },
            {
                "h": "Princesses Beatrice and Eugenie won't be at royal Easter service",
                "d": "They are understood to have made \"alternative plans\" instead of joining the Royal Family in Windsor.",
                "l": "https://www.bbc.com/news/articles/cx247087ejko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/bea4/live/cf19dae0-2c50-11f1-824a-573867676f63.jpg.webp"
            },
            {
                "h": "De Zerbi in advanced talks to become Spurs manager",
                "d": "Tottenham Hotspur enter into advanced talks with Roberto de Zerbi, with the former Brighton manager now willing to take charge immediately, accordi...",
                "l": "https://www.bbc.com/sport/football/articles/cq59wed70v5o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/eb83/live/34091dd0-2c29-11f1-8768-1105331460e6.jpg.webp"
            },
            {
                "h": "Five Euro 2028 tickets 'cost same as World Cup parking space'",
                "d": "Uefa is to expected to broadly freeze prices at Euro 2028 - meaning supporters would be able to buy five tickets for the cost of one parking space...",
                "l": "https://www.bbc.com/sport/football/articles/cwyd0pzmv0jo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/1a5c/live/d83b9ce0-2c4f-11f1-824a-573867676f63.jpg.webp"
            },
            {
                "h": "Kosovo in euphoria as they dream of World Cup history",
                "d": "Having gained independence in 2008, Kosovo are one game away from qualifying for the World Cup and sparking \"the biggest celebrations ever seen in...",
                "l": "https://www.bbc.com/sport/football/articles/c33lzryg2rpo",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/d850/live/170bb960-2c31-11f1-b8c9-f5058c0aec9a.jpg.webp"
            },
            {
                "h": "Olise? Vinicius? Lamine Yamal? Ranking the most exciting wide men",
                "d": "Few things in football are more exciting than an in-form wide man, but who are the most exciting in the world right night?",
                "l": "https://www.bbc.com/sport/football/articles/cvg0wgy2ve7o",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/2e38/live/430fa280-28f6-11f1-b297-95b0a0a8331e.png.webp"
            },
            {
                "h": "Tuchel not angry over England withdrawals",
                "d": "England manager Thomas Tuchel says he is not disappointed with the players who have pulled out of the squad for Tuesday's friendly against Japan.",
                "l": "https://www.bbc.com/sport/football/articles/cvg39k8274ko",
                "i": "https://ichef.bbci.co.uk/news/480/cpsprodpb/5deb/live/f18f4620-2c3a-11f1-a485-4515f7cdb641.jpg.webp"
            }
        ],
        "descNoImg": [
            {
                "h": "Palestinians convicted of deadly attacks face death penalty under new Israeli law",
                "d": "The new law, passed on Monday, was pushed hard by the far-right and Security Minister Itamar Ben-Gvir.",
                "l": "https://www.bbc.com/news/articles/cp8dkd6lnjdo",
                "i": null
            },
            {
                "h": "Gazan mother reunited with evacuated daughter after two years",
                "d": "The girl is among at least eight children who were premature newborns when they were evacuated during heavy fighting in Gaza at the start of the war.",
                "l": "https://www.bbc.com/news/articles/czex10lngzjo",
                "i": null
            },
            {
                "h": "Will crash shake golf from its dependency on Woods?",
                "d": "Golf correspondent Iain Carter assesses what the impact of Tiger Woods' latest crash might be on his roles in golf.",
                "l": "https://www.bbc.com/sport/golf/articles/cvg0p8yzemyo",
                "i": null
            },
            {
                "h": "After sex abuse claims, activists and lawmakers rethink Cesar Chavez Day",
                "d": "California has renamed Cesar Chavez Day to Farmworkers Day after the labour-rights icon was accused of sexual abuse.",
                "l": "https://www.bbc.com/news/articles/crm17m2gzl2o",
                "i": null
            },
            {
                "h": "Barbie Dream Fest in Florida to issue refunds after fan complaints",
                "d": "Fans, who paid up to $450 (£340), complained of a grey convention centre backdrop and a \"swag bag\" that included only a plastic pouch with a Barbie...",
                "l": "https://www.bbc.com/news/articles/cp3l1422d3qo",
                "i": null
            },
            {
                "h": "Mexico demands answers after another migrant dies in ICE custody",
                "d": "President Sheinbaum vows to take action after the death of a Mexican last week at a California facility.",
                "l": "https://www.bbc.com/news/articles/c15dvdx32v0o",
                "i": null
            },
            {
                "h": "Broken glass makes Horner return difficult - Wolff",
                "d": "A return to Formula 1 will be difficult for former Red Bull team principal Christian Horner because he has \"broken quite a lot of glass\", says ex-M...",
                "l": "https://www.bbc.com/sport/formula1/articles/cvg087y1gx3o",
                "i": null
            }
        ],
        "noDesc": [
            {
                "h": "Two Indonesian UN peacekeepers killed in explosion in Lebanon",
                "d": null,
                "l": "https://www.bbc.com/news/articles/c4gd20evgp0o",
                "i": null
            },
            {
                "h": "'A succulent Chinese meal' - iconic Australian quote immortalised in national film archive",
                "d": null,
                "l": "https://www.bbc.com/news/articles/c3exvk1207ko",
                "i": null
            },
            {
                "h": "King Charles should meet Epstein victims, US lawmaker says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cn78xp0m75zo",
                "i": null
            },
            {
                "h": "Most Syrian refugees in Germany expected to return home in three years, Merz says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cy41vqx4pdzo",
                "i": null
            },
            {
                "h": "Social media firms must better enforce Australia under-16 ban, watchdog says",
                "d": null,
                "l": "https://www.bbc.com/news/articles/cy4181pkxl2o",
                "i": null
            },
            {
                "h": "'No Kings' protesters gather across the US as Bruce Springsteen joins rally",
                "d": null,
                "l": "https://www.bbc.com/news/videos/clyx5kne59no",
                "i": null
            },
            {
                "h": "Inside Nasa's moon spacesuit lab ahead of Artemis launch",
                "d": null,
                "l": "https://www.bbc.com/news/videos/cvgknq28nlko",
                "i": null
            },
            {
                "h": "'Our home is gone': BBC speaks to displaced families in Lebanon",
                "d": null,
                "l": "https://www.bbc.com/news/videos/clyr530yry5o",
                "i": null
            }
        ]
    },
    "NBC": {
        "all": [
            {
                "h": "Tasos Katopodis / Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/politics/white-house/are-talks-end-iran-war-depends-side-ask-rcna265921",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-trump-vsb-2330-e4e399.jpg"
            },
            {
                "h": "Vital radar aircraft destroyed by Iranian strike on U.S. base in Saudi Arabia, photos show",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/iran-war-attack-us-base-saudi-arabia-sentry-jet-destroyed-strike-rcna265764",
                "i": null
            },
            {
                "h": "'You know the drill': Iran takes on Trump on social media",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/iran-war-speaker-ghalibaf-trump-social-media-jawboning-rcna265768",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-16x9-tehran-iran-ew-304p-bbd6ff.jpg"
            },
            {
                "h": "NBC News' Garrett Haake questions White House on Trump's threat to Iran",
                "d": null,
                "l": "https://www.nbcnews.com/now/video/white-house-questioned-about-trump-s-threat-to-target-iranian-civilian-infrastructure-260375109743",
                "i": null
            },
            {
                "h": "White House defends Trump's threat to hit Iran's civilian infrastructure",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/live-blog/live-updates-iran-war-trump-seize-kharg-island-oil-prices-hormuz-talks-rcna265758",
                "i": null
            },
            {
                "h": "Are rising gas prices just the start? Economic analysts warn the worst is yet to come",
                "d": null,
                "l": "https://www.nbcnews.com/business/economy/oil-economy-worst-on-the-way-iran-war-rcna265779",
                "i": null
            },
            {
                "h": "On 'Here's the Scoop': How Putin became one of the 'big winners' during the Iran war",
                "d": null,
                "l": "https://podcasts.apple.com/us/podcast/heres-the-scoop/id1820996352?i=1000758294485",
                "i": null
            },
            {
                "h": "Kate Snow breaks down her interview with Usha Vance",
                "d": null,
                "l": "https://www.today.com/video/usha-vance-on-new-podcast-pregnancy-life-as-the-second-lady-260354629531",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-kate-snow-ush-vance-ew-222p-cb40c3.jpg"
            },
            {
                "h": "Usha Vance on 'open-minded' talks with JD Vance, 2028 and shopping at Costco",
                "d": null,
                "l": "https://www.nbcnews.com/politics/jd-vance/usha-vance-disagreements-jd-vance-2028-costco-rcna265622",
                "i": null
            },
            {
                "h": "Usha Vance on stepping into the Republican political world",
                "d": null,
                "l": "https://www.nbcnews.com/video/shorts/usha-vance-on-stepping-into-republican-political-world-260367941821",
                "i": null
            },
            {
                "h": "ICE agents will be stationed outside Marine Corps graduation events in South Carolina",
                "d": null,
                "l": "https://www.nbcnews.com/politics/national-security/ice-agents-will-stationed-marine-corps-graduation-events-south-carolin-rcna265941",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-parris-island-gk-206feb.jpg"
            },
            {
                "h": "14 ICE detainees have died so far in 2026",
                "d": null,
                "l": "https://www.nbcnews.com/politics/immigration/14-ice-detainees-died-far-2026-rcna265843",
                "i": null
            },
            {
                "h": "'We don't want another 9/11': Frustrated travelers rip politicians over airport chaos",
                "d": null,
                "l": "https://www.nbcnews.com/politics/congress/travelers-frustrated-washington-shutdown-blame-rcna265602",
                "i": null
            },
            {
                "h": "Trump encouraging lawmakers to return to D.C. to fund DHS, White House says",
                "d": null,
                "l": "https://www.nbcnews.com/politics/trump-administration/live-blog/trump-congress-dhs-shutdown-ice-tsa-immigration-election-live-updates-rcna265648",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-us-capitol-16x9-vsb-2222-cefd91.jpg"
            },
            {
                "h": "Border czar says ICE might not leave airports once TSA officers are paid",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/border-czar-ice-agents-leave-airports-tsa-officers-paid-lines-security-rcna265693",
                "i": null
            },
            {
                "h": "Lawmakers travel home for recess as shutdown reaches day 45",
                "d": null,
                "l": "https://www.nbcnews.com/meet-the-press/video/congress-really-in-a-jam-as-lawmakers-return-home-amid-dhs-shutdown-260386373572",
                "i": "https://media3.s-nbcnews.com/i/newscms/2026_12/3721791/260319-march-madness-slug-jg-c550ec_7de3f8fd44c91e5eec15ca93d1df11f3.png"
            },
            {
                "h": "UConn, UCLA, Texas and South Carolina make Women's Final Four",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/womens-ncaa-tournament-uconn-ucla-texas-south-carolina-make-final-four-rcna265704",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-TCU-v-South-Carolina-vsb-2314-dafa0e.jpg"
            },
            {
                "h": "Men's Final Four is set with UConn, Arizona, Michigan and Illinois",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/mens-ncaa-tournament-uconn-arizona-michigan-illinois-final-four-rcna265714",
                "i": null
            },
            {
                "h": "Countdown begins for NASA's return to the moon",
                "d": null,
                "l": "https://www.nbcnews.com/nightly-news/video/nasa-prepares-for-artemis-ii-launch-260394053797",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-artemis-mn-1240-138f91.gif"
            },
            {
                "h": "Countdown to Artemis II: What to know about NASA's moon mission",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/artemis-ii-nasa-moon-launch-time-astronauts-how-watch-what-know-rcna255627",
                "i": null
            },
            {
                "h": "Inside NASA's giant rocket as it gears up to make history",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/nasa-artemis-ii-moon-rocket-astronaut-photos-rcna255622",
                "i": null
            },
            {
                "h": "Why the mission is a make-or-break moon shot for NASA",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/artemis-ii-nasa-mission-moon-delays-critics-budget-rcna255628",
                "i": null
            },
            {
                "h": "Meet the trailblazing astronauts",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/nasa-moon-astronauts-artemis-ii-mission-rcna255621",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-barbie-dream-fest-3-gk-4db165.jpg"
            },
            {
                "h": "Barbie's dream fest? More like a nightmare warehouse, event attendees say",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/barbie-dream-fest-event-attendee-backlash-mattel-mischief-management-rcna265830",
                "i": null
            },
            {
                "h": "'Barbie Dream Fest' to issue refunds after lackluster event stuns attendees",
                "d": null,
                "l": "https://www.nbcnews.com/video/-barbie-dream-fest-in-florida-sparks-backlash-among-disappointed-fans-260388421779",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/rockcms/2023-07/S-H-C-3e0612.png"
            },
            {
                "h": "Amazon's Big Spring Sale ends tomorrow: Shop these 91+ impressive deals before they're gone",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-amazon-spring-sale-deals-2026-rcna265815",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-spring-sales-hero-vl-main-147a0a.jpg"
            },
            {
                "h": "Eurovision, the glitzy contest where music meets politics, is adding an Asian edition",
                "d": null,
                "l": "https://www.nbcnews.com/world/asia/eurovision-song-contest-announces-asia-edition-rcna265925",
                "i": null
            },
            {
                "h": "Trump shares renderings of his presidential library — a massive skyscraper in Miami",
                "d": null,
                "l": "https://www.nbcnews.com/politics/donald-trump/shares-renderings-presidential-library-miami-skyscraper-rcna265966",
                "i": null
            },
            {
                "h": "Jan. 6 rioter pardoned by Trump gets prison sentence for possessing 'enormous child pornography collection'",
                "d": null,
                "l": "https://www.nbcnews.com/politics/justice-department/jan-6-rioter-pardoned-by-trump-sentenced-child-pornography-collection-rcna265963",
                "i": null
            },
            {
                "h": "Meth-laced hot dogs have twice sickened a family's pups. Police don't know who's responsible or why.",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/meth-laced-hot-dogs-twice-sickened-familys-pups-police-dont-know-respo-rcna265960",
                "i": null
            },
            {
                "h": "Florida Gov. Ron DeSantis signs bill to rename Palm Beach airport after Trump",
                "d": null,
                "l": "https://www.nbcnews.com/politics/donald-trump/bill-rename-palm-beach-airport-president-donald-j-trump-international-rcna265934",
                "i": null
            },
            {
                "h": "Jan. 6 rioters accuse police of excessive force in class action lawsuit",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/jan-6-rioters-accuse-police-excessive-force-class-action-lawsuit-capit-rcna265919",
                "i": null
            },
            {
                "h": "Marine corporal accused of stealing and selling weapons from California's Camp Pendleton",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/marine-corporal-accused-stealing-selling-weapons-californias-camp-pend-rcna265933",
                "i": null
            },
            {
                "h": "'Orgasmic meditation' company's founder gets 9 years in prison in forced labor case",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/orgasmic-meditation-companys-founder-gets-9-years-prison-forced-labor-rcna265931",
                "i": null
            },
            {
                "h": "Attack on Michigan temple was Hezbollah-inspired, FBI says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/attack-michigan-temple-was-hezbollah-inspired-fbi-says-rcna265916",
                "i": null
            },
            {
                "h": "Trump's disconnect in DHS stalemate fuels Republican infighting: From the Politics Desk",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/trumps-disconnect-dhs-stalemate-go-infighting-politics-desk-rcna265913",
                "i": null
            },
            {
                "h": "Taylor Swift sued by Las Vegas showgirl for trademark infringement",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/taylor-swift-sued-las-vegas-showgirl-trademark-infringement-rcna265902",
                "i": null
            },
            {
                "h": "Trump administration sues Minnesota over transgender athletes in girls sports",
                "d": null,
                "l": "https://www.nbcnews.com/sports/sports/trump-administration-minnesota-transgender-sports-rcna265920",
                "i": null
            },
            {
                "h": "Apache helicopters seen near Kid Rock's home were on training route, Army says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/apache-helicopters-seen-kid-rocks-home-viral-videos-training-route-arm-rcna265898",
                "i": null
            },
            {
                "h": "U.S. flight attendant missing in Colombia found dead, family says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/us-flight-attendant-missing-colombia-found-dead-family-says-rcna265876",
                "i": null
            },
            {
                "h": "From The Sports Desk: Inside a March Miracle",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/sports-newsletter-march-miracle-rcna265794",
                "i": null
            },
            {
                "h": "7 best gardening shoes to keep your feet dry and comfy",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-gardening-shoes-rcna265880",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260327-gardening-shoes-oo-sq-ce3e46.jpg"
            },
            {
                "h": "Courtesy of Rebecca Rodriguez; Courtesy of Zoe Malin",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-filtered-showerheads-rcna153901",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-02/260224-shower-heads-vl-sq-d5baf7.jpg"
            },
            {
                "h": "Great Jones; Medicube",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/weekly-sales-rcna123623",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260330-weekly-sales-bd-sq-a17776.jpg"
            },
            {
                "h": "Mandel Ngabn / AFP - Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/politics/trump-administration/trump-white-house-ballroom-underground-military-complex-rcna265822",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-white-house-ballroom-mn-1220-e91019.jpg"
            },
            {
                "h": "Man who crashed truck into Michigan synagogue was inspired by Hezbollah, FBI says",
                "d": null,
                "l": "https://www.nbcnews.com/video/fbi-man-who-crashed-truck-into-michigan-synagogue-was-inspired-by-hezbollah-260385349757",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-bloomfield-synagogue-16x9-vsb-1944-0dabf4.jpg"
            },
            {
                "h": "Image Photo Agency / Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/sports/soccer/fifa-world-cup-italy-bosnia-and-herzegovina-gennaro-gattuso-rcna265757",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260329-italy1-949-gwr-f7447b.jpg"
            },
            {
                "h": "Justin Edmonds / NWSL via Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/sports/nwsl/denver-summit-shatters-nwsl-crowd-rcna265684",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/260329-denver-summit-vl-1141a-9e4a7c.jpg"
            },
            {
                "h": "NFL officially awards Super Bowl LXIII to Las Vegas",
                "d": null,
                "l": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-officially-awards-super-bowl-lxiii-to-las-vegas?cid=nbcnews",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/Getty-Images-NFL-officially-awards-Super-Bowl-LXIII-to-Las-Vegas-0d6af6.jpg"
            },
            {
                "h": "Icon Sportswire via Getty Images",
                "d": null,
                "l": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-announces-new-professional-flag-football-league-for-men-and-women?cid=nbcnews",
                "i": null
            },
            {
                "h": "Kentucky Derby contenders emerge in prep races, but long road remains to first Saturday in May",
                "d": null,
                "l": "https://www.nbcsports.com/horse-racing/news/kentucky-derby-contenders-emerge-in-prep-races-but-long-road-remains-to-first-saturday-in-may?cid=nbcnews",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/Getty-Images-Kentucky-Derby-contenders-emerge-in-prep-races-but-long-road-remains-to-first-Saturday-in-May-5a7296.jpg"
            },
            {
                "h": "Real estate's real risks",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/real-estate-industry-safety-threats-remain-ashley-okland-killing-rcna265554",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260318-Kristin-Ramsey--vsb-2102-bb5111.jpg"
            },
            {
                "h": "Are you sitting down?",
                "d": null,
                "l": "https://www.nbcnews.com/health/aging/mentally-active-sitting-lower-dementia-risk-sedentary-brain-exercise-rcna265471",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260327-knitting-gk-3e2849.jpg"
            },
            {
                "h": "Remains of man missing since 1999 found on California beach by family looking for seashells",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/remains-banker-missing-1999-found-california-beach-family-looking-seas-rcna265781",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260329-walter-kinney-mn-0940-812e49.jpg"
            },
            {
                "h": "Ronen Zvulun / AFP via Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/world/israel/israel-parliament-death-penalty-palestinians-convicted-murder-rcna265874",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260319-netanyahu-israel-iran-conflict-vsb-1750-af1099.jpg"
            },
            {
                "h": "U.S. formally reopens embassy in Venezuela following military operation to remove Maduro",
                "d": null,
                "l": "https://www.nbcnews.com/world/venezuela/us-reopens-embassy-venezuela-rcna265846",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-venezuela-us-embassy-mn-1445-9f2d87.jpg"
            },
            {
                "h": "Thieves steal paintings by Renoir, Cézanne and Matisse in Italy museum heist",
                "d": null,
                "l": "https://www.nbcnews.com/world/europe/thieves-steal-paintings-renoir-cezanne-matisse-italy-museum-heist-rcna265766",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-Renoir-rs-ce37b4.jpg"
            },
            {
                "h": "Over 400,000 KitKat candy bars stolen in European heist",
                "d": null,
                "l": "https://www.nbcnews.com/world/europe/kitkat-candy-bars-stolen-en-route-italy-poland-nestle-says-rcna265621",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-kitkat-italy-ww-1347-019cf8.jpg"
            },
            {
                "h": "'Project Hail Mary' flies to $54.5M second weekend; horror reaches a saturation point",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/project-hail-mary-flies-545-million-second-weekend-horror-reaches-satu-rcna265769",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260322-project-hail-mary-vl-1224p-3d5596.jpg"
            },
            {
                "h": "Chelsea Stahl / NBC News",
                "d": null,
                "l": "https://www.nbcnews.com/tech/crypto/god-bitcoin-christians-pitch-crypto-church-rcna264787",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260324-christianity-bitcoin-cs-54c5a3.jpg"
            },
            {
                "h": "Judge pauses blockbuster merger between TV station owners Nexstar and Tegna",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/judge-pauses-merger-tv-station-owners-nexstar-tegna-rcna265626",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-tegna-ch-1520-e86bc1.jpg"
            },
            {
                "h": "Bank of America agrees to pay $72.5 million to settle Epstein survivors suit",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/bank-america-agrees-pay-72-million-epstein-survivors-rcna265607",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-Bank-Of-America-ch-1310-684d68.jpg"
            },
            {
                "h": "Peter Alexander announces departure from 'Saturday Today'",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/peter-alexander-departure-saturday-today-rcna265608",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2024-08/peter-alexander-mc-240816-02-13ead9.jpg"
            }
        ],
        "img": [
            {
                "h": "Tasos Katopodis / Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/politics/white-house/are-talks-end-iran-war-depends-side-ask-rcna265921",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-trump-vsb-2330-e4e399.jpg"
            },
            {
                "h": "'You know the drill': Iran takes on Trump on social media",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/iran-war-speaker-ghalibaf-trump-social-media-jawboning-rcna265768",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-16x9-tehran-iran-ew-304p-bbd6ff.jpg"
            },
            {
                "h": "Kate Snow breaks down her interview with Usha Vance",
                "d": null,
                "l": "https://www.today.com/video/usha-vance-on-new-podcast-pregnancy-life-as-the-second-lady-260354629531",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-kate-snow-ush-vance-ew-222p-cb40c3.jpg"
            },
            {
                "h": "ICE agents will be stationed outside Marine Corps graduation events in South Carolina",
                "d": null,
                "l": "https://www.nbcnews.com/politics/national-security/ice-agents-will-stationed-marine-corps-graduation-events-south-carolin-rcna265941",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-parris-island-gk-206feb.jpg"
            },
            {
                "h": "Trump encouraging lawmakers to return to D.C. to fund DHS, White House says",
                "d": null,
                "l": "https://www.nbcnews.com/politics/trump-administration/live-blog/trump-congress-dhs-shutdown-ice-tsa-immigration-election-live-updates-rcna265648",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-us-capitol-16x9-vsb-2222-cefd91.jpg"
            },
            {
                "h": "Lawmakers travel home for recess as shutdown reaches day 45",
                "d": null,
                "l": "https://www.nbcnews.com/meet-the-press/video/congress-really-in-a-jam-as-lawmakers-return-home-amid-dhs-shutdown-260386373572",
                "i": "https://media3.s-nbcnews.com/i/newscms/2026_12/3721791/260319-march-madness-slug-jg-c550ec_7de3f8fd44c91e5eec15ca93d1df11f3.png"
            },
            {
                "h": "UConn, UCLA, Texas and South Carolina make Women's Final Four",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/womens-ncaa-tournament-uconn-ucla-texas-south-carolina-make-final-four-rcna265704",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-TCU-v-South-Carolina-vsb-2314-dafa0e.jpg"
            },
            {
                "h": "Countdown begins for NASA's return to the moon",
                "d": null,
                "l": "https://www.nbcnews.com/nightly-news/video/nasa-prepares-for-artemis-ii-launch-260394053797",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-artemis-mn-1240-138f91.gif"
            },
            {
                "h": "Meet the trailblazing astronauts",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/nasa-moon-astronauts-artemis-ii-mission-rcna255621",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-barbie-dream-fest-3-gk-4db165.jpg"
            },
            {
                "h": "'Barbie Dream Fest' to issue refunds after lackluster event stuns attendees",
                "d": null,
                "l": "https://www.nbcnews.com/video/-barbie-dream-fest-in-florida-sparks-backlash-among-disappointed-fans-260388421779",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/rockcms/2023-07/S-H-C-3e0612.png"
            },
            {
                "h": "Amazon's Big Spring Sale ends tomorrow: Shop these 91+ impressive deals before they're gone",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-amazon-spring-sale-deals-2026-rcna265815",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-spring-sales-hero-vl-main-147a0a.jpg"
            },
            {
                "h": "7 best gardening shoes to keep your feet dry and comfy",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-gardening-shoes-rcna265880",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260327-gardening-shoes-oo-sq-ce3e46.jpg"
            },
            {
                "h": "Courtesy of Rebecca Rodriguez; Courtesy of Zoe Malin",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-filtered-showerheads-rcna153901",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-02/260224-shower-heads-vl-sq-d5baf7.jpg"
            },
            {
                "h": "Great Jones; Medicube",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/weekly-sales-rcna123623",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260330-weekly-sales-bd-sq-a17776.jpg"
            },
            {
                "h": "Mandel Ngabn / AFP - Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/politics/trump-administration/trump-white-house-ballroom-underground-military-complex-rcna265822",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-white-house-ballroom-mn-1220-e91019.jpg"
            },
            {
                "h": "Man who crashed truck into Michigan synagogue was inspired by Hezbollah, FBI says",
                "d": null,
                "l": "https://www.nbcnews.com/video/fbi-man-who-crashed-truck-into-michigan-synagogue-was-inspired-by-hezbollah-260385349757",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-bloomfield-synagogue-16x9-vsb-1944-0dabf4.jpg"
            },
            {
                "h": "Image Photo Agency / Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/sports/soccer/fifa-world-cup-italy-bosnia-and-herzegovina-gennaro-gattuso-rcna265757",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260329-italy1-949-gwr-f7447b.jpg"
            },
            {
                "h": "Justin Edmonds / NWSL via Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/sports/nwsl/denver-summit-shatters-nwsl-crowd-rcna265684",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/260329-denver-summit-vl-1141a-9e4a7c.jpg"
            },
            {
                "h": "NFL officially awards Super Bowl LXIII to Las Vegas",
                "d": null,
                "l": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-officially-awards-super-bowl-lxiii-to-las-vegas?cid=nbcnews",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/Getty-Images-NFL-officially-awards-Super-Bowl-LXIII-to-Las-Vegas-0d6af6.jpg"
            },
            {
                "h": "Kentucky Derby contenders emerge in prep races, but long road remains to first Saturday in May",
                "d": null,
                "l": "https://www.nbcsports.com/horse-racing/news/kentucky-derby-contenders-emerge-in-prep-races-but-long-road-remains-to-first-saturday-in-may?cid=nbcnews",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/Getty-Images-Kentucky-Derby-contenders-emerge-in-prep-races-but-long-road-remains-to-first-Saturday-in-May-5a7296.jpg"
            },
            {
                "h": "Real estate's real risks",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/real-estate-industry-safety-threats-remain-ashley-okland-killing-rcna265554",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260318-Kristin-Ramsey--vsb-2102-bb5111.jpg"
            },
            {
                "h": "Are you sitting down?",
                "d": null,
                "l": "https://www.nbcnews.com/health/aging/mentally-active-sitting-lower-dementia-risk-sedentary-brain-exercise-rcna265471",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260327-knitting-gk-3e2849.jpg"
            },
            {
                "h": "Remains of man missing since 1999 found on California beach by family looking for seashells",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/remains-banker-missing-1999-found-california-beach-family-looking-seas-rcna265781",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260329-walter-kinney-mn-0940-812e49.jpg"
            },
            {
                "h": "Ronen Zvulun / AFP via Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/world/israel/israel-parliament-death-penalty-palestinians-convicted-murder-rcna265874",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260319-netanyahu-israel-iran-conflict-vsb-1750-af1099.jpg"
            },
            {
                "h": "U.S. formally reopens embassy in Venezuela following military operation to remove Maduro",
                "d": null,
                "l": "https://www.nbcnews.com/world/venezuela/us-reopens-embassy-venezuela-rcna265846",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-venezuela-us-embassy-mn-1445-9f2d87.jpg"
            },
            {
                "h": "Thieves steal paintings by Renoir, Cézanne and Matisse in Italy museum heist",
                "d": null,
                "l": "https://www.nbcnews.com/world/europe/thieves-steal-paintings-renoir-cezanne-matisse-italy-museum-heist-rcna265766",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-Renoir-rs-ce37b4.jpg"
            },
            {
                "h": "Over 400,000 KitKat candy bars stolen in European heist",
                "d": null,
                "l": "https://www.nbcnews.com/world/europe/kitkat-candy-bars-stolen-en-route-italy-poland-nestle-says-rcna265621",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-kitkat-italy-ww-1347-019cf8.jpg"
            },
            {
                "h": "'Project Hail Mary' flies to $54.5M second weekend; horror reaches a saturation point",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/project-hail-mary-flies-545-million-second-weekend-horror-reaches-satu-rcna265769",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260322-project-hail-mary-vl-1224p-3d5596.jpg"
            },
            {
                "h": "Chelsea Stahl / NBC News",
                "d": null,
                "l": "https://www.nbcnews.com/tech/crypto/god-bitcoin-christians-pitch-crypto-church-rcna264787",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260324-christianity-bitcoin-cs-54c5a3.jpg"
            },
            {
                "h": "Judge pauses blockbuster merger between TV station owners Nexstar and Tegna",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/judge-pauses-merger-tv-station-owners-nexstar-tegna-rcna265626",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-tegna-ch-1520-e86bc1.jpg"
            },
            {
                "h": "Bank of America agrees to pay $72.5 million to settle Epstein survivors suit",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/bank-america-agrees-pay-72-million-epstein-survivors-rcna265607",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-Bank-Of-America-ch-1310-684d68.jpg"
            },
            {
                "h": "Peter Alexander announces departure from 'Saturday Today'",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/peter-alexander-departure-saturday-today-rcna265608",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2024-08/peter-alexander-mc-240816-02-13ead9.jpg"
            }
        ],
        "noImg": [
            {
                "h": "Vital radar aircraft destroyed by Iranian strike on U.S. base in Saudi Arabia, photos show",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/iran-war-attack-us-base-saudi-arabia-sentry-jet-destroyed-strike-rcna265764",
                "i": null
            },
            {
                "h": "NBC News' Garrett Haake questions White House on Trump's threat to Iran",
                "d": null,
                "l": "https://www.nbcnews.com/now/video/white-house-questioned-about-trump-s-threat-to-target-iranian-civilian-infrastructure-260375109743",
                "i": null
            },
            {
                "h": "White House defends Trump's threat to hit Iran's civilian infrastructure",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/live-blog/live-updates-iran-war-trump-seize-kharg-island-oil-prices-hormuz-talks-rcna265758",
                "i": null
            },
            {
                "h": "Are rising gas prices just the start? Economic analysts warn the worst is yet to come",
                "d": null,
                "l": "https://www.nbcnews.com/business/economy/oil-economy-worst-on-the-way-iran-war-rcna265779",
                "i": null
            },
            {
                "h": "On 'Here's the Scoop': How Putin became one of the 'big winners' during the Iran war",
                "d": null,
                "l": "https://podcasts.apple.com/us/podcast/heres-the-scoop/id1820996352?i=1000758294485",
                "i": null
            },
            {
                "h": "Usha Vance on 'open-minded' talks with JD Vance, 2028 and shopping at Costco",
                "d": null,
                "l": "https://www.nbcnews.com/politics/jd-vance/usha-vance-disagreements-jd-vance-2028-costco-rcna265622",
                "i": null
            },
            {
                "h": "Usha Vance on stepping into the Republican political world",
                "d": null,
                "l": "https://www.nbcnews.com/video/shorts/usha-vance-on-stepping-into-republican-political-world-260367941821",
                "i": null
            },
            {
                "h": "14 ICE detainees have died so far in 2026",
                "d": null,
                "l": "https://www.nbcnews.com/politics/immigration/14-ice-detainees-died-far-2026-rcna265843",
                "i": null
            },
            {
                "h": "'We don't want another 9/11': Frustrated travelers rip politicians over airport chaos",
                "d": null,
                "l": "https://www.nbcnews.com/politics/congress/travelers-frustrated-washington-shutdown-blame-rcna265602",
                "i": null
            },
            {
                "h": "Border czar says ICE might not leave airports once TSA officers are paid",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/border-czar-ice-agents-leave-airports-tsa-officers-paid-lines-security-rcna265693",
                "i": null
            },
            {
                "h": "Men's Final Four is set with UConn, Arizona, Michigan and Illinois",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/mens-ncaa-tournament-uconn-arizona-michigan-illinois-final-four-rcna265714",
                "i": null
            },
            {
                "h": "Countdown to Artemis II: What to know about NASA's moon mission",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/artemis-ii-nasa-moon-launch-time-astronauts-how-watch-what-know-rcna255627",
                "i": null
            },
            {
                "h": "Inside NASA's giant rocket as it gears up to make history",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/nasa-artemis-ii-moon-rocket-astronaut-photos-rcna255622",
                "i": null
            },
            {
                "h": "Why the mission is a make-or-break moon shot for NASA",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/artemis-ii-nasa-mission-moon-delays-critics-budget-rcna255628",
                "i": null
            },
            {
                "h": "Barbie's dream fest? More like a nightmare warehouse, event attendees say",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/barbie-dream-fest-event-attendee-backlash-mattel-mischief-management-rcna265830",
                "i": null
            },
            {
                "h": "Eurovision, the glitzy contest where music meets politics, is adding an Asian edition",
                "d": null,
                "l": "https://www.nbcnews.com/world/asia/eurovision-song-contest-announces-asia-edition-rcna265925",
                "i": null
            },
            {
                "h": "Trump shares renderings of his presidential library — a massive skyscraper in Miami",
                "d": null,
                "l": "https://www.nbcnews.com/politics/donald-trump/shares-renderings-presidential-library-miami-skyscraper-rcna265966",
                "i": null
            },
            {
                "h": "Jan. 6 rioter pardoned by Trump gets prison sentence for possessing 'enormous child pornography collection'",
                "d": null,
                "l": "https://www.nbcnews.com/politics/justice-department/jan-6-rioter-pardoned-by-trump-sentenced-child-pornography-collection-rcna265963",
                "i": null
            },
            {
                "h": "Meth-laced hot dogs have twice sickened a family's pups. Police don't know who's responsible or why.",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/meth-laced-hot-dogs-twice-sickened-familys-pups-police-dont-know-respo-rcna265960",
                "i": null
            },
            {
                "h": "Florida Gov. Ron DeSantis signs bill to rename Palm Beach airport after Trump",
                "d": null,
                "l": "https://www.nbcnews.com/politics/donald-trump/bill-rename-palm-beach-airport-president-donald-j-trump-international-rcna265934",
                "i": null
            },
            {
                "h": "Jan. 6 rioters accuse police of excessive force in class action lawsuit",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/jan-6-rioters-accuse-police-excessive-force-class-action-lawsuit-capit-rcna265919",
                "i": null
            },
            {
                "h": "Marine corporal accused of stealing and selling weapons from California's Camp Pendleton",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/marine-corporal-accused-stealing-selling-weapons-californias-camp-pend-rcna265933",
                "i": null
            },
            {
                "h": "'Orgasmic meditation' company's founder gets 9 years in prison in forced labor case",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/orgasmic-meditation-companys-founder-gets-9-years-prison-forced-labor-rcna265931",
                "i": null
            },
            {
                "h": "Attack on Michigan temple was Hezbollah-inspired, FBI says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/attack-michigan-temple-was-hezbollah-inspired-fbi-says-rcna265916",
                "i": null
            },
            {
                "h": "Trump's disconnect in DHS stalemate fuels Republican infighting: From the Politics Desk",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/trumps-disconnect-dhs-stalemate-go-infighting-politics-desk-rcna265913",
                "i": null
            },
            {
                "h": "Taylor Swift sued by Las Vegas showgirl for trademark infringement",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/taylor-swift-sued-las-vegas-showgirl-trademark-infringement-rcna265902",
                "i": null
            },
            {
                "h": "Trump administration sues Minnesota over transgender athletes in girls sports",
                "d": null,
                "l": "https://www.nbcnews.com/sports/sports/trump-administration-minnesota-transgender-sports-rcna265920",
                "i": null
            },
            {
                "h": "Apache helicopters seen near Kid Rock's home were on training route, Army says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/apache-helicopters-seen-kid-rocks-home-viral-videos-training-route-arm-rcna265898",
                "i": null
            },
            {
                "h": "U.S. flight attendant missing in Colombia found dead, family says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/us-flight-attendant-missing-colombia-found-dead-family-says-rcna265876",
                "i": null
            },
            {
                "h": "From The Sports Desk: Inside a March Miracle",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/sports-newsletter-march-miracle-rcna265794",
                "i": null
            },
            {
                "h": "Icon Sportswire via Getty Images",
                "d": null,
                "l": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-announces-new-professional-flag-football-league-for-men-and-women?cid=nbcnews",
                "i": null
            }
        ],
        "descImg": [],
        "descNoImg": [],
        "noDesc": [
            {
                "h": "Tasos Katopodis / Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/politics/white-house/are-talks-end-iran-war-depends-side-ask-rcna265921",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-trump-vsb-2330-e4e399.jpg"
            },
            {
                "h": "Vital radar aircraft destroyed by Iranian strike on U.S. base in Saudi Arabia, photos show",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/iran-war-attack-us-base-saudi-arabia-sentry-jet-destroyed-strike-rcna265764",
                "i": null
            },
            {
                "h": "'You know the drill': Iran takes on Trump on social media",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/iran-war-speaker-ghalibaf-trump-social-media-jawboning-rcna265768",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-16x9-tehran-iran-ew-304p-bbd6ff.jpg"
            },
            {
                "h": "NBC News' Garrett Haake questions White House on Trump's threat to Iran",
                "d": null,
                "l": "https://www.nbcnews.com/now/video/white-house-questioned-about-trump-s-threat-to-target-iranian-civilian-infrastructure-260375109743",
                "i": null
            },
            {
                "h": "White House defends Trump's threat to hit Iran's civilian infrastructure",
                "d": null,
                "l": "https://www.nbcnews.com/world/iran/live-blog/live-updates-iran-war-trump-seize-kharg-island-oil-prices-hormuz-talks-rcna265758",
                "i": null
            },
            {
                "h": "Are rising gas prices just the start? Economic analysts warn the worst is yet to come",
                "d": null,
                "l": "https://www.nbcnews.com/business/economy/oil-economy-worst-on-the-way-iran-war-rcna265779",
                "i": null
            },
            {
                "h": "On 'Here's the Scoop': How Putin became one of the 'big winners' during the Iran war",
                "d": null,
                "l": "https://podcasts.apple.com/us/podcast/heres-the-scoop/id1820996352?i=1000758294485",
                "i": null
            },
            {
                "h": "Kate Snow breaks down her interview with Usha Vance",
                "d": null,
                "l": "https://www.today.com/video/usha-vance-on-new-podcast-pregnancy-life-as-the-second-lady-260354629531",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-kate-snow-ush-vance-ew-222p-cb40c3.jpg"
            },
            {
                "h": "Usha Vance on 'open-minded' talks with JD Vance, 2028 and shopping at Costco",
                "d": null,
                "l": "https://www.nbcnews.com/politics/jd-vance/usha-vance-disagreements-jd-vance-2028-costco-rcna265622",
                "i": null
            },
            {
                "h": "Usha Vance on stepping into the Republican political world",
                "d": null,
                "l": "https://www.nbcnews.com/video/shorts/usha-vance-on-stepping-into-republican-political-world-260367941821",
                "i": null
            },
            {
                "h": "ICE agents will be stationed outside Marine Corps graduation events in South Carolina",
                "d": null,
                "l": "https://www.nbcnews.com/politics/national-security/ice-agents-will-stationed-marine-corps-graduation-events-south-carolin-rcna265941",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-parris-island-gk-206feb.jpg"
            },
            {
                "h": "14 ICE detainees have died so far in 2026",
                "d": null,
                "l": "https://www.nbcnews.com/politics/immigration/14-ice-detainees-died-far-2026-rcna265843",
                "i": null
            },
            {
                "h": "'We don't want another 9/11': Frustrated travelers rip politicians over airport chaos",
                "d": null,
                "l": "https://www.nbcnews.com/politics/congress/travelers-frustrated-washington-shutdown-blame-rcna265602",
                "i": null
            },
            {
                "h": "Trump encouraging lawmakers to return to D.C. to fund DHS, White House says",
                "d": null,
                "l": "https://www.nbcnews.com/politics/trump-administration/live-blog/trump-congress-dhs-shutdown-ice-tsa-immigration-election-live-updates-rcna265648",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-us-capitol-16x9-vsb-2222-cefd91.jpg"
            },
            {
                "h": "Border czar says ICE might not leave airports once TSA officers are paid",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/border-czar-ice-agents-leave-airports-tsa-officers-paid-lines-security-rcna265693",
                "i": null
            },
            {
                "h": "Lawmakers travel home for recess as shutdown reaches day 45",
                "d": null,
                "l": "https://www.nbcnews.com/meet-the-press/video/congress-really-in-a-jam-as-lawmakers-return-home-amid-dhs-shutdown-260386373572",
                "i": "https://media3.s-nbcnews.com/i/newscms/2026_12/3721791/260319-march-madness-slug-jg-c550ec_7de3f8fd44c91e5eec15ca93d1df11f3.png"
            },
            {
                "h": "UConn, UCLA, Texas and South Carolina make Women's Final Four",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/womens-ncaa-tournament-uconn-ucla-texas-south-carolina-make-final-four-rcna265704",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-TCU-v-South-Carolina-vsb-2314-dafa0e.jpg"
            },
            {
                "h": "Men's Final Four is set with UConn, Arizona, Michigan and Illinois",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/mens-ncaa-tournament-uconn-arizona-michigan-illinois-final-four-rcna265714",
                "i": null
            },
            {
                "h": "Countdown begins for NASA's return to the moon",
                "d": null,
                "l": "https://www.nbcnews.com/nightly-news/video/nasa-prepares-for-artemis-ii-launch-260394053797",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-artemis-mn-1240-138f91.gif"
            },
            {
                "h": "Countdown to Artemis II: What to know about NASA's moon mission",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/artemis-ii-nasa-moon-launch-time-astronauts-how-watch-what-know-rcna255627",
                "i": null
            },
            {
                "h": "Inside NASA's giant rocket as it gears up to make history",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/nasa-artemis-ii-moon-rocket-astronaut-photos-rcna255622",
                "i": null
            },
            {
                "h": "Why the mission is a make-or-break moon shot for NASA",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/artemis-ii-nasa-mission-moon-delays-critics-budget-rcna255628",
                "i": null
            },
            {
                "h": "Meet the trailblazing astronauts",
                "d": null,
                "l": "https://www.nbcnews.com/science/space/nasa-moon-astronauts-artemis-ii-mission-rcna255621",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-barbie-dream-fest-3-gk-4db165.jpg"
            },
            {
                "h": "Barbie's dream fest? More like a nightmare warehouse, event attendees say",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/barbie-dream-fest-event-attendee-backlash-mattel-mischief-management-rcna265830",
                "i": null
            },
            {
                "h": "'Barbie Dream Fest' to issue refunds after lackluster event stuns attendees",
                "d": null,
                "l": "https://www.nbcnews.com/video/-barbie-dream-fest-in-florida-sparks-backlash-among-disappointed-fans-260388421779",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/rockcms/2023-07/S-H-C-3e0612.png"
            },
            {
                "h": "Amazon's Big Spring Sale ends tomorrow: Shop these 91+ impressive deals before they're gone",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-amazon-spring-sale-deals-2026-rcna265815",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-spring-sales-hero-vl-main-147a0a.jpg"
            },
            {
                "h": "Eurovision, the glitzy contest where music meets politics, is adding an Asian edition",
                "d": null,
                "l": "https://www.nbcnews.com/world/asia/eurovision-song-contest-announces-asia-edition-rcna265925",
                "i": null
            },
            {
                "h": "Trump shares renderings of his presidential library — a massive skyscraper in Miami",
                "d": null,
                "l": "https://www.nbcnews.com/politics/donald-trump/shares-renderings-presidential-library-miami-skyscraper-rcna265966",
                "i": null
            },
            {
                "h": "Jan. 6 rioter pardoned by Trump gets prison sentence for possessing 'enormous child pornography collection'",
                "d": null,
                "l": "https://www.nbcnews.com/politics/justice-department/jan-6-rioter-pardoned-by-trump-sentenced-child-pornography-collection-rcna265963",
                "i": null
            },
            {
                "h": "Meth-laced hot dogs have twice sickened a family's pups. Police don't know who's responsible or why.",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/meth-laced-hot-dogs-twice-sickened-familys-pups-police-dont-know-respo-rcna265960",
                "i": null
            },
            {
                "h": "Florida Gov. Ron DeSantis signs bill to rename Palm Beach airport after Trump",
                "d": null,
                "l": "https://www.nbcnews.com/politics/donald-trump/bill-rename-palm-beach-airport-president-donald-j-trump-international-rcna265934",
                "i": null
            },
            {
                "h": "Jan. 6 rioters accuse police of excessive force in class action lawsuit",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/jan-6-rioters-accuse-police-excessive-force-class-action-lawsuit-capit-rcna265919",
                "i": null
            },
            {
                "h": "Marine corporal accused of stealing and selling weapons from California's Camp Pendleton",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/marine-corporal-accused-stealing-selling-weapons-californias-camp-pend-rcna265933",
                "i": null
            },
            {
                "h": "'Orgasmic meditation' company's founder gets 9 years in prison in forced labor case",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/orgasmic-meditation-companys-founder-gets-9-years-prison-forced-labor-rcna265931",
                "i": null
            },
            {
                "h": "Attack on Michigan temple was Hezbollah-inspired, FBI says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/attack-michigan-temple-was-hezbollah-inspired-fbi-says-rcna265916",
                "i": null
            },
            {
                "h": "Trump's disconnect in DHS stalemate fuels Republican infighting: From the Politics Desk",
                "d": null,
                "l": "https://www.nbcnews.com/politics/politics-news/trumps-disconnect-dhs-stalemate-go-infighting-politics-desk-rcna265913",
                "i": null
            },
            {
                "h": "Taylor Swift sued by Las Vegas showgirl for trademark infringement",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/taylor-swift-sued-las-vegas-showgirl-trademark-infringement-rcna265902",
                "i": null
            },
            {
                "h": "Trump administration sues Minnesota over transgender athletes in girls sports",
                "d": null,
                "l": "https://www.nbcnews.com/sports/sports/trump-administration-minnesota-transgender-sports-rcna265920",
                "i": null
            },
            {
                "h": "Apache helicopters seen near Kid Rock's home were on training route, Army says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/apache-helicopters-seen-kid-rocks-home-viral-videos-training-route-arm-rcna265898",
                "i": null
            },
            {
                "h": "U.S. flight attendant missing in Colombia found dead, family says",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/us-flight-attendant-missing-colombia-found-dead-family-says-rcna265876",
                "i": null
            },
            {
                "h": "From The Sports Desk: Inside a March Miracle",
                "d": null,
                "l": "https://www.nbcnews.com/sports/college-basketball/sports-newsletter-march-miracle-rcna265794",
                "i": null
            },
            {
                "h": "7 best gardening shoes to keep your feet dry and comfy",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-gardening-shoes-rcna265880",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260327-gardening-shoes-oo-sq-ce3e46.jpg"
            },
            {
                "h": "Courtesy of Rebecca Rodriguez; Courtesy of Zoe Malin",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/best-filtered-showerheads-rcna153901",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-02/260224-shower-heads-vl-sq-d5baf7.jpg"
            },
            {
                "h": "Great Jones; Medicube",
                "d": null,
                "l": "https://www.nbcnews.com/select/shopping/weekly-sales-rcna123623",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260330-weekly-sales-bd-sq-a17776.jpg"
            },
            {
                "h": "Mandel Ngabn / AFP - Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/politics/trump-administration/trump-white-house-ballroom-underground-military-complex-rcna265822",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-white-house-ballroom-mn-1220-e91019.jpg"
            },
            {
                "h": "Man who crashed truck into Michigan synagogue was inspired by Hezbollah, FBI says",
                "d": null,
                "l": "https://www.nbcnews.com/video/fbi-man-who-crashed-truck-into-michigan-synagogue-was-inspired-by-hezbollah-260385349757",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-760x428,f_auto,q_auto:best/rockcms/2026-03/260330-bloomfield-synagogue-16x9-vsb-1944-0dabf4.jpg"
            },
            {
                "h": "Image Photo Agency / Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/sports/soccer/fifa-world-cup-italy-bosnia-and-herzegovina-gennaro-gattuso-rcna265757",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260329-italy1-949-gwr-f7447b.jpg"
            },
            {
                "h": "Justin Edmonds / NWSL via Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/sports/nwsl/denver-summit-shatters-nwsl-crowd-rcna265684",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/260329-denver-summit-vl-1141a-9e4a7c.jpg"
            },
            {
                "h": "NFL officially awards Super Bowl LXIII to Las Vegas",
                "d": null,
                "l": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-officially-awards-super-bowl-lxiii-to-las-vegas?cid=nbcnews",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/Getty-Images-NFL-officially-awards-Super-Bowl-LXIII-to-Las-Vegas-0d6af6.jpg"
            },
            {
                "h": "Icon Sportswire via Getty Images",
                "d": null,
                "l": "https://www.nbcsports.com/nfl/profootballtalk/rumor-mill/news/nfl-announces-new-professional-flag-football-league-for-men-and-women?cid=nbcnews",
                "i": null
            },
            {
                "h": "Kentucky Derby contenders emerge in prep races, but long road remains to first Saturday in May",
                "d": null,
                "l": "https://www.nbcsports.com/horse-racing/news/kentucky-derby-contenders-emerge-in-prep-races-but-long-road-remains-to-first-saturday-in-may?cid=nbcnews",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-200x200,f_auto,q_auto:best/rockcms/2026-03/Getty-Images-Kentucky-Derby-contenders-emerge-in-prep-races-but-long-road-remains-to-first-Saturday-in-May-5a7296.jpg"
            },
            {
                "h": "Real estate's real risks",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/real-estate-industry-safety-threats-remain-ashley-okland-killing-rcna265554",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260318-Kristin-Ramsey--vsb-2102-bb5111.jpg"
            },
            {
                "h": "Are you sitting down?",
                "d": null,
                "l": "https://www.nbcnews.com/health/aging/mentally-active-sitting-lower-dementia-risk-sedentary-brain-exercise-rcna265471",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260327-knitting-gk-3e2849.jpg"
            },
            {
                "h": "Remains of man missing since 1999 found on California beach by family looking for seashells",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/remains-banker-missing-1999-found-california-beach-family-looking-seas-rcna265781",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-80x80,f_auto,q_auto:best/rockcms/2026-03/260329-walter-kinney-mn-0940-812e49.jpg"
            },
            {
                "h": "Ronen Zvulun / AFP via Getty Images",
                "d": null,
                "l": "https://www.nbcnews.com/world/israel/israel-parliament-death-penalty-palestinians-convicted-murder-rcna265874",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260319-netanyahu-israel-iran-conflict-vsb-1750-af1099.jpg"
            },
            {
                "h": "U.S. formally reopens embassy in Venezuela following military operation to remove Maduro",
                "d": null,
                "l": "https://www.nbcnews.com/world/venezuela/us-reopens-embassy-venezuela-rcna265846",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-venezuela-us-embassy-mn-1445-9f2d87.jpg"
            },
            {
                "h": "Thieves steal paintings by Renoir, Cézanne and Matisse in Italy museum heist",
                "d": null,
                "l": "https://www.nbcnews.com/world/europe/thieves-steal-paintings-renoir-cezanne-matisse-italy-museum-heist-rcna265766",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260330-Renoir-rs-ce37b4.jpg"
            },
            {
                "h": "Over 400,000 KitKat candy bars stolen in European heist",
                "d": null,
                "l": "https://www.nbcnews.com/world/europe/kitkat-candy-bars-stolen-en-route-italy-poland-nestle-says-rcna265621",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-kitkat-italy-ww-1347-019cf8.jpg"
            },
            {
                "h": "'Project Hail Mary' flies to $54.5M second weekend; horror reaches a saturation point",
                "d": null,
                "l": "https://www.nbcnews.com/pop-culture/pop-culture-news/project-hail-mary-flies-545-million-second-weekend-horror-reaches-satu-rcna265769",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260322-project-hail-mary-vl-1224p-3d5596.jpg"
            },
            {
                "h": "Chelsea Stahl / NBC News",
                "d": null,
                "l": "https://www.nbcnews.com/tech/crypto/god-bitcoin-christians-pitch-crypto-church-rcna264787",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260324-christianity-bitcoin-cs-54c5a3.jpg"
            },
            {
                "h": "Judge pauses blockbuster merger between TV station owners Nexstar and Tegna",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/judge-pauses-merger-tv-station-owners-nexstar-tegna-rcna265626",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-tegna-ch-1520-e86bc1.jpg"
            },
            {
                "h": "Bank of America agrees to pay $72.5 million to settle Epstein survivors suit",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/bank-america-agrees-pay-72-million-epstein-survivors-rcna265607",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2026-03/260328-Bank-Of-America-ch-1310-684d68.jpg"
            },
            {
                "h": "Peter Alexander announces departure from 'Saturday Today'",
                "d": null,
                "l": "https://www.nbcnews.com/news/us-news/peter-alexander-departure-saturday-today-rcna265608",
                "i": "https://media-cldnry.s-nbcnews.com/image/upload/t_focal-762x508,f_auto,q_auto:best/rockcms/2024-08/peter-alexander-mc-240816-02-13ead9.jpg"
            }
        ]
    }
}

export default newsData;
