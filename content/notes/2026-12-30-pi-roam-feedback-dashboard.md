+++
title = "How Mario Zechner runs a feedback dashboard from one Pi Roam session"
slug = "2026-12-30-pi-roam-feedback-dashboard"
date = 2026-12-30T09:28:00+05:30
[taxonomies]
tags = ["agents", "developer-tools"]
[extra]
source_url = "https://mariozechner.at/uploads/pi-roam-feedback/"
source_title = "What people say about Pi Roam"
source_type = "x-post"
saved_link = "https://x.com/badlogicgames/status/2138018642751041977"
saved_title = "Mario Zechner shares the new dashboard URL"
related_url = "https://x.com/badlogicgames/status/2136911579555807479"
related_title = "How Zechner built and scheduled the dashboard"
retrieval_note = "Read the dashboard directly and both posts via FxTwitter."
newsletter_candidate = true
why_it_matters = "Zechner shows how a recurring agent task can process thousands of posts without rereading its entire history on each run."
+++
Mario Zechner’s dashboard sorts Pi Roam discussions from X, Discord, Reddit and Hacker News into things people built, bugs and opinions. One entry describes an Android wrapper that lets someone keep using voice mode with the screen locked.

Two schedules drive the same Pi Roam session. Every hour, scripts collect new posts, a model sorts them and a temporary agent translates them into English. The scripts merge the results and publish the update. At 9 a.m. each day, the session posts a summary to Discord.

Zechner says each run ends with a handoff. The next run starts with a single message containing the instructions and scripts. Most of the data stays out of the model’s context. He puts the cost at 7 to 8 cents per run on Opus 5.5.
