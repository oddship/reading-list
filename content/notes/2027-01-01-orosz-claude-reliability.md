+++
title = "Why Gergely Orosz stopped using Claude and softened his advice to other teams"
slug = "2027-01-01-orosz-claude-reliability"
date = 2027-01-01T03:03:00+05:30
[taxonomies]
tags = ["agents", "developer-tools"]
[extra]
source_url = "https://x.com/GergelyOrosz/status/2138652651185197347"
source_title = "Gergely Orosz questions Claude’s reliability for engineering teams"
source_type = "x-post"
saved_link = "https://x.com/GergelyOrosz/status/2138652651185197347"
saved_title = "Gergely Orosz questions Claude’s reliability for engineering teams"
related_urls = ["https://x.com/SeanTAllen/status/2138661208471605412", "https://x.com/GeorgeLubaretsi/status/2138044288638337072", "https://x.com/lawrjones/status/2138669230837108976"]
related_titles = ["A developer reports refusals from Astra", "George Lubaretsi’s account of the refactor", "Lawrence Jones on daily use by roughly 80 developers"]
retrieval_note = "Read Orosz’s own sequence of posts via Xunroll and checked the posts he quoted via FxTwitter."
newsletter_candidate = false
why_it_matters = "An explicit refusal tells an engineer to take over. A silent failure can go unnoticed until someone independently checks the result."
+++
Gergely Orosz opens his thread by arguing that no engineering team should use Claude. By the end, he’s asking teams to check whether the problems that drove him away affect their own work.

For Orosz, the deciding question was whether he needed a second model to check Claude’s work. He cites George Lubaretsi’s account of Claude removing features without warning during an unrelated refactor. If Orosz had to run another vendor’s model to catch changes like that, he’d rather use it for the original task.

He also questions how Anthropic’s privacy practices square with its public commitment to safety and wonders whether its engineers work under the same restrictions as customers. The thread doesn’t establish that internal settings differ.

Orosz initially suggests Astra as an alternative, then acknowledges a developer’s report that Astra also refused work on memory safety. He closes by sharing Lawrence Jones’s experience: roughly 80 developers on Jones’s team used Claude daily without seeing the problems Orosz described. His proposed test for any model is how often it refuses work that matters to your team and whether its changes match what it claims to have done.

*Correction: Earlier versions missed the progression of Orosz’s own thread and mixed in examples from separate replies.*
