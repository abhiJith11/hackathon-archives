# Hackathon Archives

I’m Abhi, a marketing engineer based in San Francisco. These are the questions I took on at hackathons and the prototypes I built to answer them.

[Explore the archive](https://hackathons.growthoverflow.ai/)

## Hound · Profound · Best Overall Build

Mixpanel offered session replay but appeared in zero answers for “best session replay tools” in the hackathon sample. For pricing and learning curves, it showed up in 85–95% of answers. Why send every complaint to the content team?

I built an 11-step Profound agent to compare review themes with AI visibility. It drafted content for gaps and routed other opportunities to sales for review through Clay. A person approves drafts and outreach. The award was for the prototype. I haven’t measured an increase in visibility or revenue.

[Read the build story](https://hackathons.growthoverflow.ai/hound/) · [Try Hound](https://hackathons.growthoverflow.ai/hound/app/)

## Wedge · Glasser × Runware

What would make a buyer forward a cold email to a teammate? We started with a complaint both people would recognize.

Wedge used Glasser to find recurring complaints in Reddit discussions. It scored them by volume, negativity and recency, then paired the pitch with visuals generated using Runware. The marketer can change the message or reject the idea. I’d test qualified replies against a version with the same offer and no visual.

[Read the build story](https://hackathons.growthoverflow.ai/wedge/) · [Try Wedge](https://hackathons.growthoverflow.ai/wedge/app/)

## Run the archive locally

Run `python3 -m http.server 8100 --bind 127.0.0.1` from this folder and open http://127.0.0.1:8100/.

## Try the original apps

I presented working apps at both events. I no longer have the hackathon API access, tokens or credits. Both apps now run in your browser using the results I saved. The people and prospect companies in the demos are fictional.

**Hound** — Select competitors and choose Run Hound, or open the successful October 3 report under Runs. Inspect the visibility charts and open the drafts, account reviews and creative briefs. The two earlier attempts are saved too. Scheduling and Figma are previews.

**Wedge** — Choose fal.ai for the 44-post campaign or replicate.com for the 47-post campaign. Run it or open either one in Archives. Explore the pain scores, open an email, edit it and preview the ads. Both examples use the saved hackathon artwork. Other domains use sample results.

Recent demo runs are remembered in this browser when storage is available. The public apps have no API keys, perform no live research and send no messages. Edits to drafts are temporary. The original service integrations and private workspace data stay outside this repository.

The public build uses Hound’s original HTML and JavaScript and Wedge’s React interface compiled for static hosting. The Wedge folder includes React and React DOM with their license notices. Serve the repository at the site root for the asset links to work.
