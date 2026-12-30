# Hackathon Archives

I’m Abhi, a marketing engineer based in San Francisco. These are the questions I took on at hackathons and the prototypes I built to answer them.

[Explore the archive](https://hackathons.growthoverflow.ai/)

## Hound · Profound · Best Overall Build

Mixpanel offered session replay but appeared in zero answers for “best session replay tools” in the hackathon sample. For pricing and learning curves, it showed up in 85–95% of answers. Why send every complaint to the content team?

I built an 11-step Profound agent to compare review themes with AI visibility. It drafted content for gaps and routed other opportunities to sales for review through Clay. A person approves drafts and outreach. The award was for the prototype. I haven’t measured an increase in visibility or revenue.

[Read the build story](https://hackathons.growthoverflow.ai/hound/) · [Replay Hound](https://hackathons.growthoverflow.ai/hound/app/)

## Wedge · Glasser × Runware

What would make a buyer forward a cold email to a teammate? We started with a complaint both people would recognize.

Wedge used Glasser to find recurring complaints in Reddit discussions. It scored them by volume, negativity and recency, then paired the pitch with visuals generated using Runware. The marketer can change the message or reject the idea. I’d test qualified replies against a version with the same offer and no visual.

[Read the build story](https://hackathons.growthoverflow.ai/wedge/) · [Replay Wedge](https://hackathons.growthoverflow.ai/wedge/app/)

## Run the archive locally

Run `python3 -m http.server 8100 --bind 127.0.0.1` from this folder and open http://127.0.0.1:8100/.

## How the demos work

I presented working apps at both events. I no longer have the hackathon API access, tokens or credits. These interactive replays walk through selected results from recorded runs. They are not videos or live research.

- Hound shows the original prompt visibility figures, brief selection and review counts. The Profound export includes 11 working steps plus Start and End.
- Wedge lets you switch between two saved campaigns, inspect the theme scores and explore original headlines in new layouts. The numbers describe those runs only.

The public site is static. The story exercises and replay controls run in your browser. No account, API key or backend is required. The private integrations, contact records and raw exports stay outside this repository.

To check a change, open both stories, follow Replay, select a different example or prompt, advance through all four steps and restart. Check each link back to the story and the archive.
