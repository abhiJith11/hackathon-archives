# Hackathon Archives

I’m Abhi, a marketing engineer based in San Francisco. These are the questions I took on at hackathons and the prototypes I built to answer them.

[Explore the archive](https://hackathons.growthoverflow.ai/)

## Hound · Profound · Best Overall Build

Mixpanel offered session replay but appeared in zero answers for “best session replay tools” in the hackathon sample. For pricing and learning curves, it showed up in 85–95% of answers. Why send every complaint to the content team?

I built an 11-step Profound agent to compare review themes with AI visibility. It drafts content for gaps and routes other opportunities to sales for review through Clay. A person approves drafts and outreach. The award was for the prototype. I haven’t measured an increase in visibility or revenue.

[Read the build story](https://hackathons.growthoverflow.ai/hound/) · [Try Hound](https://hackathons.growthoverflow.ai/hound/app/)

## Wedge · Glasser × Runware

What would make a buyer forward a cold email to a teammate? We started with a complaint both people would recognize.

Wedge uses Glasser to find recurring complaints in Reddit discussions. It scores them by volume, negativity and recency, then pairs the pitch with visuals generated using Runware. The marketer can change the message or reject the idea. I’d test qualified replies against a version with the same offer and no visual.

[Read the build story](https://hackathons.growthoverflow.ai/wedge/) · [Try Wedge](https://hackathons.growthoverflow.ai/wedge/app/)

## Run the archive locally

Run `python3 -m http.server 8100 --bind 127.0.0.1` from this folder and open http://127.0.0.1:8100/.

The story pages include a local topic selector and scoring exercise. Each app page embeds the original prototype from profound-hackathon.vercel.app and offers a direct link if your browser blocks embeds. The apps require internet access and may send inputs to third-party services. Use public examples only.

This repository contains the archive HTML, CSS, illustrations and app launch pages. The original app code, backend services and credentials are separate.
