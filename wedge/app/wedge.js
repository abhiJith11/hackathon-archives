(()=>{const {useState,useEffect}=React;
"use client";
const TEMPLATES = ["bankruptcy", "samepicture", "staycalm", "drake"];
const ORANGE = "#F26A3D";
const H = "[font-family:var(--font-display)] font-bold tracking-tight";
const STAGES = [
    { id: "listen", label: "Signals", by: "Glasser" },
    { id: "think", label: "ICP", by: "Claude" },
    { id: "target", label: "Buyers", by: "Glasser" },
    { id: "meme", label: "Emails", by: "Runware" },
    { id: "create", label: "Ads", by: "Runware" },
];
const LOGO = { Glasser: "/wedge/app/logos/glasser.svg", Runware: "/wedge/app/logos/runware.svg", Claude: null };
function Tool({ name }) {
    const src = LOGO[name];
    return (React.createElement("span", { className: "inline-flex items-center gap-1.5" },
        src ? React.createElement("img", { src: src, alt: "", className: "h-4 w-4 object-contain" }) : React.createElement("span", { className: "text-[13px]", style: { color: "#D97757" } }, "\u2733"),
        name));
}
function Wedge() {
    const [tab, setTab] = useState("run");
    const [competitor, setCompetitor] = useState("");
    const [stages, setStages] = useState(idle());
    const [kit, setKit] = useState(null);
    const [error, setError] = useState(null);
    const [busy, setBusy] = useState(false);
    const [past, setPast] = useState([]);
    const [feed, setFeed] = useState(null);
    const key = 'archive-wedge-campaigns-v1';
    const library = [{ "competitor": "fal.ai", "product": "Runware: one fast, low-cost API for image and video models", "posts": 44, "feed": [{ "title": "fal.ai alternatives that play nice with n8n?", "url": "https://www.reddit.com/r/n8n/comments/1ylvok2/falai_alternatives_that_play_nice_with_n8n/", "date": "2026-12-16", "subreddit": "n8n" }, { "title": "December 2026 - Best Character AI Alternatives", "url": "https://www.reddit.com/r/CharacterAIrunaways/comments/1yfwqvo/december_2026_best_character_ai_alternatives/", "date": "2026-12-08", "subreddit": "CharacterAIrunaways" }, { "title": "Happy Wan, new state of the art video generation model launches on fal", "url": "https://www.reddit.com/r/fal/comments/1yf8wp7/happy_wan_new_state_of_the_art_video_generation/", "date": "2026-12-07", "subreddit": "fal" }, { "title": "Burn down all the AI Data Centers", "url": "https://www.reddit.com/r/AIDangers/comments/1yb4e9a/burn_down_all_the_ai_data_centers/", "date": "2026-12-02", "subreddit": "AIDangers" }, { "title": "DepthField Photo: the Fal-powered image editor science fiction promised us", "url": "https://www.reddit.com/r/FalAI/comments/1y7kjgp/depthfield_photo_the_falpowered_image_editor/", "date": "2026-11-28", "subreddit": "FalAI" }, { "title": "Fal.AI credits expire after 365 days. NO Reminder sent out. Way that this company makes money", "url": "https://www.reddit.com/r/fal/comments/1y3wda1/falai_credits_expire_after_365_days_no_reminder/", "date": "2026-11-23", "subreddit": "fal" }, { "title": "Realistic people on Seedance through FAL?", "url": "https://www.reddit.com/r/generativeAI/comments/1xxeqxm/realistic_people_on_seedance_through_fal/", "date": "2026-11-16", "subreddit": "generativeAI" }, { "title": "Fal.ai free video gens", "url": "https://www.reddit.com/r/generativeAI/comments/1xy4u6q/falai_free_video_gens/", "date": "2026-11-16", "subreddit": "generativeAI" }, { "title": "falAI models and kilo pass Gateway", "url": "https://www.reddit.com/r/boltai/comments/1xv97xh/falai_models_and_kilo_pass_gateway/", "date": "2026-11-13", "subreddit": "boltai" }, { "title": "Aimeos Prisma 0.8: hundreds of fal.ai models plus Kling, Meta and Adobe Firefly in your Laravel app", "url": "https://www.reddit.com/r/laravel/comments/1xv65vs/aimeos_prisma_08_hundreds_of_falai_models_plus/", "date": "2026-11-13", "subreddit": "laravel" }, { "title": "I made an AI slop game over a weekend. It somehow hit top20 on the Finnish App Store.", "url": "https://www.reddit.com/r/aigamedev/comments/1xv7teb/i_made_an_ai_slop_game_over_a_weekend_it_somehow/", "date": "2026-11-13", "subreddit": "aigamedev" }, { "title": "ALTERNATIVE'S TO C.AI", "url": "https://www.reddit.com/r/CharacterAIrunaways/comments/1xtdogm/alternatives_to_cai/", "date": "2026-11-11", "subreddit": "CharacterAIrunaways" }, { "title": "[Hiring] Sr Software Engineer, ML Infrastructure & Automation at fal | Remote - US | $170K – $230K", "url": "https://www.reddit.com/r/MLjobs/comments/1xpge3f/hiring_sr_software_engineer_ml_infrastructure/", "date": "2026-11-06", "subreddit": "MLjobs" }, { "title": "Alternatives that don’t nickle and dime you", "url": "https://www.reddit.com/r/CharacterAIrunaways/comments/1xmcxhv/alternatives_that_dont_nickle_and_dime_you/", "date": "2026-11-02", "subreddit": "CharacterAIrunaways" }, { "title": "Best kira ai alternative?", "url": "https://www.reddit.com/r/generativeAI/comments/1xk1o0p/best_kira_ai_alternative/", "date": "2026-10-31", "subreddit": "generativeAI" }, { "title": "I'm just laughing at Fal", "url": "https://www.reddit.com/r/StableDiffusion/comments/1xjkajg/im_just_laughing_at_fal/", "date": "2026-10-30", "subreddit": "StableDiffusion" }, { "title": "Fal.ai nows makes $400M a year form our pockets", "url": "https://www.reddit.com/r/VideoRouter/comments/1xidxrr/falai_nows_makes_400m_a_year_form_our_pockets/", "date": "2026-10-29", "subreddit": "VideoRouter" }, { "title": "[Hiring] Sr Software Engineer, ML Infrastructure & Automation at fal | Remote - US |  $170K - $230K", "url": "https://www.reddit.com/r/AIJobs/comments/1xboiq6/hiring_sr_software_engineer_ml_infrastructure/", "date": "2026-10-21", "subreddit": "AIJobs" }, { "title": "I want to give Claude ability to generate game assets. Where to start? Fal.ai or something else?", "url": "https://www.reddit.com/r/ClaudeAI/comments/1wy8iih/i_want_to_give_claude_ability_to_generate_game/", "date": "2026-10-05", "subreddit": "ClaudeAI" }, { "title": "Fal-powered generation that ends in a live merch store", "url": "https://www.reddit.com/r/FalAI/comments/1wcnyuj/falpowered_generation_that_ends_in_a_live_merch/", "date": "2026-09-10", "subreddit": "FalAI" }, { "title": "Fal AI vs OpenArt vs Kling", "url": "https://www.reddit.com/r/generativeAI/comments/1wbfu9o/fal_ai_vs_openart_vs_kling/", "date": "2026-09-09", "subreddit": "generativeAI" }, { "title": "Identity loss in Flux.2 Klein 9B + fal.ai pipeline for a cinematic documentary (RTX 5090 Laptop)", "url": "https://www.reddit.com/r/StableDiffusion/comments/1w9qwbz/identity_loss_in_flux2_klein_9b_falai_pipeline/", "date": "2026-09-07", "subreddit": "StableDiffusion" }, { "title": "Identity loss in Flux.2 Klein 9B + fal.ai pipeline for a cinematic documentary (RTX 5090 Laptop)", "url": "https://www.reddit.com/r/comfyui/comments/1w9qtlv/identity_loss_in_flux2_klein_9b_falai_pipeline/", "date": "2026-09-07", "subreddit": "comfyui" }, { "title": "Do you recommend fal.ai to edit marketing visuals and videos I have not created", "url": "https://www.reddit.com/r/SaaS/comments/1w7vafn/do_you_recommend_falai_to_edit_marketing_visuals/", "date": "2026-09-05", "subreddit": "SaaS" }, { "title": "Anybody using fal.ai have a bunch of their requests disappear?", "url": "https://www.reddit.com/r/generativeAI/comments/1vzxbnt/anybody_using_falai_have_a_bunch_of_their/", "date": "2026-08-27", "subreddit": "generativeAI" }, { "title": "Looking for other alternatives", "url": "https://www.reddit.com/r/CharacterAIrunaways/comments/1vx6n5j/looking_for_other_alternatives/", "date": "2026-08-24", "subreddit": "CharacterAIrunaways" }, { "title": "Any good Folk AI alternatives in 2026? Looking for a better personal AI assistant", "url": "https://www.reddit.com/r/AskVibecoders/comments/1vw9zw3/any_good_folk_ai_alternatives_in_2026_looking_for/", "date": "2026-08-23", "subreddit": "AskVibecoders" }, { "title": "Priced out the Seedance 2.5 providers at the same settings. fal, the one everyone defaults to, is the most expensive.", "url": "https://www.reddit.com/r/Seedance_AI/comments/1vkab9m/priced_out_the_seedance_25_providers_at_the_same/", "date": "2026-08-10", "subreddit": "Seedance_AI" }, { "title": "Why choosing Fal AI over Higgsfield?", "url": "https://www.reddit.com/r/FalAI/comments/1vec3ol/why_choosing_fal_ai_over_higgsfield/", "date": "2026-08-03", "subreddit": "FalAI" }, { "title": "Cheaper API providers than fal.ai for Seedance 2?", "url": "https://www.reddit.com/r/Seedance_2_API/comments/1v2nycb/cheaper_api_providers_than_falai_for_seedance_2/", "date": "2026-07-21", "subreddit": "Seedance_2_API" }, { "title": "999 piles of garbage - why fal ?", "url": "https://www.reddit.com/r/StableDiffusion/comments/1ugmx26/999_piles_of_garbage_why_fal/", "date": "2026-06-26", "subreddit": "StableDiffusion" }, { "title": "How does fal.ai can do video inferencing super fast for Wan", "url": "https://www.reddit.com/r/StableDiffusion/comments/1ufhxpk/how_does_falai_can_do_video_inferencing_super/", "date": "2026-06-25", "subreddit": "StableDiffusion" }, { "title": "Fal.ai - I have to be missing something obvious, right?", "url": "https://www.reddit.com/r/generativeAI/comments/1u7k0uo/falai_i_have_to_be_missing_something_obvious_right/", "date": "2026-06-16", "subreddit": "generativeAI" }, { "title": "Which Video company for Professional Work?  (Kling Ai, Higgsfield, Fal, Google omni)", "url": "https://www.reddit.com/r/generativeAI/comments/1u0jhm0/which_video_company_for_professional_work_kling/", "date": "2026-06-08", "subreddit": "generativeAI" }, { "title": "Why aren't there any major Indian players at the scale of Fal.ai, Replicate, or OpenRouter?", "url": "https://www.reddit.com/r/StartUpIndia/comments/1to0puz/why_arent_there_any_major_indian_players_at_the/", "date": "2026-05-26", "subreddit": "StartUpIndia" }, { "title": "Reducing video generation costs: direct provider APIs vs fal.ai?", "url": "https://www.reddit.com/r/generativeAI/comments/1sz0gyl/reducing_video_generation_costs_direct_provider/", "date": "2026-04-29", "subreddit": "generativeAI" }, { "title": "Another vibe coded UI for fal.ai focused on fast look-dev and file organisation.", "url": "https://www.reddit.com/r/generativeAI/comments/1syivit/another_vibe_coded_ui_for_falai_focused_on_fast/", "date": "2026-04-29", "subreddit": "generativeAI" }, { "title": "Idea 37 AI Short Film", "url": "https://www.reddit.com/r/fal/comments/1sz0oms/idea_37_ai_short_film/", "date": "2026-04-29", "subreddit": "fal" }, { "title": "$50 on fal.ai through a vibe coded application that creates a script -> video pipeline", "url": "https://www.reddit.com/r/generativeAI/comments/1sp1lif/50_on_falai_through_a_vibe_coded_application_that/", "date": "2026-04-18", "subreddit": "generativeAI" }, { "title": "need status ai alternatives", "url": "https://www.reddit.com/r/CharacterAIrunaways/comments/1rh9wsy/need_status_ai_alternatives/", "date": "2026-02-28", "subreddit": "CharacterAIrunaways" }, { "title": "Trusting AI cost me over USD 700.", "url": "https://www.reddit.com/r/vibecoding/comments/1qvclj0/trusting_ai_cost_me_over_usd_700/", "date": "2026-02-04", "subreddit": "vibecoding" }, { "title": "What's the cheapest image generation model from Fal ai", "url": "https://www.reddit.com/r/fal/comments/1qq4x7k/whats_the_cheapest_image_generation_model_from/", "date": "2026-01-29", "subreddit": "fal" }, { "title": "alternative to otherhalf?", "url": "https://www.reddit.com/r/otherhalfAI/comments/1q5tbiz/alternative_to_otherhalf/", "date": "2026-01-06", "subreddit": "otherhalfAI" }, { "title": "Comments on fal-ai/flux-2-trainer", "url": "https://www.reddit.com/r/fal/comments/1po01mj/comments_on_falaiflux2trainer/", "date": "2025-12-16", "subreddit": "fal" }], "themes": [{ "name": "Surprise billing rules", "mentions": 1, "description": "Prepaid credits expire after a year with no warning, which feels like a hidden charge.", "severity": 0.85, "volume": 0.08, "recency": 1, "score": 50, "quotes": [{ "text": "I deposited 50 USD into my fal account last year, had no idea that the credits expire in 365 days", "url": "https://www.reddit.com/r/fal/comments/1y3wda1/", "date": "2026-11-23" }, { "text": "how hard is it to send out an email to people to warn them about this?", "url": "https://www.reddit.com/r/fal/comments/1y3wda1/", "date": "2026-11-23" }] }, { "name": "Premium pricing", "mentions": 5, "description": "Builders priced the same models elsewhere and found fal the most expensive option.", "severity": 0.7, "volume": 0.42, "recency": 0.2, "score": 46, "quotes": [{ "text": "fal, the one everyone defaults to, is the most expensive.", "url": "https://www.reddit.com/r/Seedance_AI/comments/1vkab9m/", "date": "2026-08-10" }, { "text": "the #1 thing that can kill the unit economics is video generation cost", "url": "https://www.reddit.com/r/generativeAI/comments/1sz0gyl/", "date": "2026-04-29" }, { "text": "Right now I'm trying to cut down my generation costs, especially on the video side", "url": "https://www.reddit.com/r/Seedance_2_API/comments/1v2nycb/", "date": "2026-07-21" }] }, { "name": "Blocked generations", "mentions": 2, "description": "Safety filters block legitimate work, and there is no way to get approval for fictional characters.", "severity": 0.65, "volume": 0.17, "recency": 0.5, "score": 38, "quotes": [{ "text": "every single realistic-looking human generation I submit to Seedance gets blocked in the API", "url": "https://www.reddit.com/r/generativeAI/comments/1xxeqxm/", "date": "2026-11-16" }, { "text": "I literally can’t generate a Wan 2.7 video that has a character in a sleeveless dress", "url": "https://www.reddit.com/r/generativeAI/comments/1u7k0uo/", "date": "2026-06-16" }] }, { "name": "A different API per model", "mentions": 2, "description": "Every model needs its own request format, so integrations turn into piles of glue code.", "severity": 0.5, "volume": 0.17, "recency": 0.5, "score": 33, "quotes": [{ "text": "Each model needs its own request format, so I have a pile of HTTP nodes to maintain.", "url": "https://www.reddit.com/r/n8n/comments/1ylvok2/", "date": "2026-12-16" }, { "text": "I've seen a few posts on how unfriendly fal.ai can be", "url": "https://www.reddit.com/r/generativeAI/comments/1syivit/", "date": "2026-04-29" }] }, { "name": "Outages and lost work", "mentions": 2, "description": "Occasional outages and generation history that disappears.", "severity": 0.6, "volume": 0.17, "recency": 0, "score": 26, "quotes": [{ "text": "their server may go outage from time to time", "url": "https://www.reddit.com/r/StableDiffusion/comments/1ufhxpk/", "date": "2026-06-25" }, { "text": "I noticed all my generations from August 1-26 had disappeared, across all models.", "url": "https://www.reddit.com/r/generativeAI/comments/1vzxbnt/", "date": "2026-08-27" }] }], "angles": [{ "theme": "Premium pricing", "headline": "Same models. Smaller bill.", "subhead": "Up to 10× lower cost per generation", "line": "Run the image and video models you already use, at a fraction of the cost.", "cta": "Compare prices", "imagePrompt": "a single glowing coin on a clean white desk next to a film strip, minimal studio light" }, { "theme": "Surprise billing rules", "headline": "No fine print on your credits", "subhead": "Pay as you go. One key, one invoice.", "line": "Pricing you can read in one line, and no surprises at renewal.", "cta": "See pricing", "imagePrompt": "a magnifying glass over a blank clean receipt, soft light, calm minimal scene" }, { "theme": "A different API per model", "headline": "One request shape. Every model.", "subhead": "400K+ models on one endpoint", "line": "Swap image and video models without rewriting your integration.", "cta": "Read the docs", "imagePrompt": "many tangled cables merging into one clean glowing cable, dark background, product photography" }], "forProduct": "Runware", "icp": { "query": "Startups building AI image and video apps that pay per generation", "verticals": ["AI video generation", "AI image and art apps", "Creator platforms"], "why": "Modeled on Runware's own case studies (Higgsfield, HeyGen, OpenArt, Nim, NightCafe): consumer AI image and video apps that pay per generation, where inference cost is the margin.", "basis": "Accounts: lookalikes of Runware's published customers, same vertical and size, excluding the customers themselves. Titles: Runware sells to developers, so we reach whoever owns inference cost: CTO, Head of Engineering, technical founders.", "headcounts": ["11-50", "51-200"], "jobTitles": ["CTO", "Head of Engineering", "VP of Engineering", "Head of AI", "Founder"], "seniorities": ["c_suite", "vp", "head", "founder"] }, "companies": [{ "name": "Lumenframe", "domain": "lumenframe.example", "industry": "Generative image apps", "employees": "51-200", "country": "US" }, { "name": "Reelmint", "domain": "reelmint.example", "industry": "AI video", "employees": "51-200", "country": "US" }, { "name": "Glyphwork", "domain": "glyphwork.example", "industry": "Generative image apps", "employees": "51-200", "country": "CA" }, { "name": "Mimewell", "domain": "mimewell.example", "industry": "AI video and avatars", "employees": "11-50", "country": "US" }], "people": [{ "name": "Dario Pemberton", "title": "Co-founder & CTO", "company": "Lumenframe", "linkedin": null, "email": "d***@lumenframe.example", "emailVerified": false }, { "name": "Cora Whitfield", "title": "Co-founder & CTO", "company": "Reelmint", "linkedin": null, "email": "c***@reelmint.example", "emailVerified": true }, { "name": "Malik Renner", "title": "Co-founder & CEO", "company": "Glyphwork", "linkedin": null, "email": "m***@glyphwork.example", "emailVerified": true }, { "name": "Jude Hartley", "title": "Head of Engineering", "company": "Mimewell", "linkedin": null, "email": "j***@mimewell.example", "emailVerified": true }], "creatives": [{ "angle": "Premium pricing", "headline": "Same models. Smaller bill.", "line": "Run the image and video models you already use, at a fraction of the cost.", "cta": "Compare prices", "subhead": "Up to 10× lower cost per generation", "imageUrl": "/wedge/app/golden/ad-0.webp" }, { "angle": "Surprise billing rules", "headline": "No fine print on your credits", "line": "Pricing you can read in one line, and no surprises at renewal.", "cta": "See pricing", "subhead": "Pay as you go. One key, one invoice.", "imageUrl": "/wedge/app/golden/ad-1.webp" }, { "angle": "A different API per model", "headline": "One request shape. Every model.", "line": "Swap image and video models without rewriting your integration.", "cta": "Read the docs", "subhead": "400K+ models on one endpoint", "imageUrl": "/wedge/app/golden/ad-2.webp" }], "memes": [{ "person": "Dario Pemberton", "title": "Co-founder & CTO", "company": "Lumenframe", "pain": "Premium pricing", "format": "Expectation vs reality", "top": "When the video inference invoice lands", "bottom": "I declare bankruptcy", "imageUrl": "/wedge/app/golden/meme-0.webp", "subject": "Dario, no need to declare bankruptcy", "body": "Dario, made you this because builders keep telling us video generation cost is what squeezes their margins. Runware runs the same image and video models for less, through one API. Worth comparing last month's bill against ours?\n\n– the Runware team", "template": "bankruptcy" }, { "person": "Malik Renner", "title": "Co-founder & CEO", "company": "Glyphwork", "pain": "A different API per model", "format": "Nobody: / Me:", "top": "Image model on Runware|Video model on Runware", "bottom": "", "imageUrl": "/wedge/app/golden/meme-1.webp", "subject": "Malik, it's the same request", "body": "Malik, made you this because a lot of teams tell us every new model means new glue code. Runware gives you one request shape across image and video models, so a model swap is one line. Open to a 15 minute look?\n\n– the Runware team", "template": "samepicture" }, { "person": "Cora Whitfield", "title": "Co-founder & CTO", "company": "Reelmint", "pain": "Outages and lost work", "format": "That feeling when", "top": "Your model host at 2am on launch day:", "bottom": "", "imageUrl": "/wedge/app/golden/meme-2.webp", "subject": "Cora, fewer 2am launch pages", "body": "Cora, made you this because builders keep telling us outages on their model host land on their own users first. Runware is built for fast, steady inference at scale. Worth a look before your next launch?\n\n– the Runware team", "template": "staycalm" }, { "person": "Jude Hartley", "title": "Head of Engineering", "company": "Mimewell", "pain": "Blocked generations", "format": "Me explaining to my boss", "top": "Appealing a blocked avatar render|Renders that just work", "bottom": "", "imageUrl": "/wedge/app/golden/meme-3.webp", "subject": "Jude, fewer blocked renders", "body": "Jude, made you this because video teams keep telling us legitimate character renders get blocked with no way to appeal. We would love to show you how Runware handles it. Open to a short call?\n\n– the Runware team", "template": "drake" }], "sources": { "listen": "sample", "think": "sample", "target": "sample", "create": "sample", "meme": "sample" } }, { "competitor": "replicate.com", "product": "Runware: one fast, low-cost API for image and video models", "posts": 47, "feed": [{ "title": "Moving off Replicate, what are good Replicate alternatives for image and video generation?", "url": "https://www.reddit.com/r/StableDiffusion/comments/1ylvxby/moving_off_replicate_what_are_good_replicate/", "date": "2026-12-16", "subreddit": "StableDiffusion" }, { "title": "Anthropic gone from Replicate?", "url": "https://www.reddit.com/r/ClaudeAI/comments/1yhgy73/anthropic_gone_from_replicate/", "date": "2026-12-10", "subreddit": "ClaudeAI" }, { "title": "Anthropic gone from Replicate?", "url": "https://www.reddit.com/r/Anthropic/comments/1yhgwx9/anthropic_gone_from_replicate/", "date": "2026-12-10", "subreddit": "Anthropic" }, { "title": "Replicat, has anyone played this? I’m looking for a good portrait roguelite similar to Balatro style", "url": "https://www.reddit.com/r/iosgaming/comments/1ycsako/replicat_has_anyone_played_this_im_looking_for_a/", "date": "2026-12-04", "subreddit": "iosgaming" }, { "title": "Replicator-plus-kit", "url": "https://www.reddit.com/r/makerbot/comments/1yb1nt3/replicatorpluskit/", "date": "2026-12-02", "subreddit": "makerbot" }, { "title": "App/website with a database of replicas?", "url": "https://www.reddit.com/r/fashionreps2/comments/1yawq5r/appwebsite_with_a_database_of_replicas/", "date": "2026-12-02", "subreddit": "fashionreps2" }, { "title": "Free Notion Alternative?", "url": "https://www.reddit.com/r/ProductivityApps/comments/1y8njje/free_notion_alternative/", "date": "2026-11-29", "subreddit": "ProductivityApps" }, { "title": "Transferred from GrokBot to OpenBot/Gemini To Save 80% on Tokens", "url": "https://www.reddit.com/r/GrokBot/comments/1y514vi/transferred_from_grokbot_to_openbotgemini_to_save/", "date": "2026-11-25", "subreddit": "GrokBot" }, { "title": "I never thought I'd see the day when third-party controllers started outperforming first-party hardware.", "url": "https://www.reddit.com/r/Controller/comments/1xvegon/i_never_thought_id_see_the_day_when_thirdparty/", "date": "2026-11-13", "subreddit": "Controller" }, { "title": "Replicator 2x troubleshooting assistance", "url": "https://www.reddit.com/r/makerbot/comments/1xsjicj/replicator_2x_troubleshooting_assistance/", "date": "2026-11-10", "subreddit": "makerbot" }, { "title": "Full list of 11 Adobe alternatives and replacements (nothing left behind)", "url": "https://www.reddit.com/r/FuckAdobe/comments/1xsxn5l/full_list_of_11_adobe_alternatives_and/", "date": "2026-11-10", "subreddit": "FuckAdobe" }, { "title": "Iding makerbot replicators", "url": "https://www.reddit.com/r/makerbot/comments/1xhevw6/iding_makerbot_replicators/", "date": "2026-10-28", "subreddit": "makerbot" }, { "title": "How can I work on reverse engineering projects with AI? since it always triggers safety", "url": "https://www.reddit.com/r/ChatGPT/comments/1xhhg43/how_can_i_work_on_reverse_engineering_projects/", "date": "2026-10-28", "subreddit": "ChatGPT" }, { "title": "All the free, ad-free Spotify alternatives for Android in one post. Here are 30+ apps and my recommendations", "url": "https://www.reddit.com/r/MorpheApp/comments/1xfwat3/all_the_free_adfree_spotify_alternatives_for/", "date": "2026-10-26", "subreddit": "MorpheApp" }, { "title": "Replication Authority! [LOTM V8]", "url": "https://www.reddit.com/r/LordofTheMysteries/comments/1xdziz8/replication_authority_lotm_v8/", "date": "2026-10-24", "subreddit": "LordofTheMysteries" }, { "title": "What is the best tool for voice replication?", "url": "https://www.reddit.com/r/TextToSpeech/comments/1xba8pe/what_is_the_best_tool_for_voice_replication/", "date": "2026-10-21", "subreddit": "TextToSpeech" }, { "title": "Modèles d'IA capables d'auto-réplication", "url": "https://www.reddit.com/r/artificielle/comments/1x5m9xy/modèles_dia_capables_dautoréplication/", "date": "2026-10-14", "subreddit": "artificielle" }, { "title": "Siti per ripetizioni", "url": "https://www.reddit.com/r/Universitaly/comments/1x3jgpb/siti_per_ripetizioni/", "date": "2026-10-11", "subreddit": "Universitaly" }, { "title": "Replication issue", "url": "https://www.reddit.com/r/DBA/comments/1wy6p1z/replication_issue/", "date": "2026-10-05", "subreddit": "DBA" }, { "title": "What are some good, free Lightroom presets?", "url": "https://www.reddit.com/r/AskPhotography/comments/1wm6mek/what_are_some_good_free_lightroom_presets/", "date": "2026-09-21", "subreddit": "AskPhotography" }, { "title": "Space Replicator Free version", "url": "https://www.reddit.com/r/LEWITT/comments/1wg0r45/space_replicator_free_version/", "date": "2026-09-14", "subreddit": "LEWITT" }, { "title": "Secure Replication for Untrusted Locations", "url": "https://www.reddit.com/r/high_availability_/comments/1w63b9l/secure_replication_for_untrusted_locations/", "date": "2026-09-03", "subreddit": "high_availability_" }, { "title": "Advise on replication solution", "url": "https://www.reddit.com/r/Veeam/comments/1vzej09/advise_on_replication_solution/", "date": "2026-08-27", "subreddit": "Veeam" }, { "title": "Best two prompts you’ll ever use — free.", "url": "https://www.reddit.com/r/ClaudeAI/comments/1vybx4g/best_two_prompts_youll_ever_use_free/", "date": "2026-08-25", "subreddit": "ClaudeAI" }, { "title": "I need solution for sell replicas", "url": "https://www.reddit.com/r/PaymentProcessing/comments/1vrd2zy/i_need_solution_for_sell_replicas/", "date": "2026-08-18", "subreddit": "PaymentProcessing" }, { "title": "I’ve tested the top Omegle alternatives in 2026 here is what’s actually worth using. (Emerald Chat Vs Camsurf Vs Uhmegle Vs C24Club)", "url": "https://www.reddit.com/r/C24Club/comments/1vn94tm/ive_tested_the_top_omegle_alternatives_in_2026/", "date": "2026-08-13", "subreddit": "C24Club" }, { "title": "Suggestions to Find Replit Alternative", "url": "https://www.reddit.com/r/replit/comments/1v76ejj/suggestions_to_find_replit_alternative/", "date": "2026-07-26", "subreddit": "replit" }, { "title": "Where to Buy High Quality & Affordable Replica Football Shirts? Ranking of authentic replica football jerseys by long-time fans: Best websites and platforms", "url": "https://www.reddit.com/r/repbudgesoccer/comments/1v3go15/where_to_buy_high_quality_affordable_replica/", "date": "2026-07-22", "subreddit": "repbudgesoccer" }, { "title": "Built an AI avatar/video editing app using Replicate's API – would love feedback from this community", "url": "https://www.reddit.com/r/aicuriosity/comments/1ufknb6/built_an_ai_avatarvideo_editing_app_using/", "date": "2026-06-25", "subreddit": "aicuriosity" }, { "title": "Built an AI avatar/video editing app using Replicate's API – would love feedback from this community", "url": "https://www.reddit.com/r/AI_Tools_Land/comments/1ufkloy/built_an_ai_avatarvideo_editing_app_using/", "date": "2026-06-25", "subreddit": "AI_Tools_Land" }, { "title": "Built an AI avatar/video editing app using Replicate's API – would love feedback from this community", "url": "https://www.reddit.com/r/generativeAI/comments/1uenwkr/built_an_ai_avatarvideo_editing_app_using/", "date": "2026-06-24", "subreddit": "generativeAI" }, { "title": "I released Replic, a free MIT Blueprint-first replication plugin for UE 5.6", "url": "https://www.reddit.com/r/UnrealEngine5/comments/1tzs7a3/i_released_replic_a_free_mit_blueprintfirst/", "date": "2026-06-08", "subreddit": "UnrealEngine5" }, { "title": "Looking for film-look Lightroom presets that are actually good", "url": "https://www.reddit.com/r/Lightroom/comments/1txdajn/looking_for_filmlook_lightroom_presets_that_are/", "date": "2026-06-05", "subreddit": "Lightroom" }, { "title": "Cognito adds multi-region replication", "url": "https://www.reddit.com/r/aws/comments/1twu3k1/cognito_adds_multiregion_replication/", "date": "2026-06-04", "subreddit": "aws" }, { "title": "Why aren't there any major Indian players at the scale of Fal.ai, Replicate, or OpenRouter?", "url": "https://www.reddit.com/r/StartUpIndia/comments/1to0puz/why_arent_there_any_major_indian_players_at_the/", "date": "2026-05-26", "subreddit": "StartUpIndia" }, { "title": "The Iron Protocol gives dangerous and inaccurate advice", "url": "https://www.reddit.com/r/Anemic/comments/1tjqxtj/the_iron_protocol_gives_dangerous_and_inaccurate/", "date": "2026-05-21", "subreddit": "Anemic" }, { "title": "Replicant DevPop", "url": "https://www.reddit.com/r/DevolaPopola/comments/1te8gpg/replicant_devpop/", "date": "2026-05-15", "subreddit": "DevolaPopola" }, { "title": "A incercat Replika cineva?", "url": "https://www.reddit.com/r/programare/comments/1tdqwhf/a_incercat_replika_cineva/", "date": "2026-05-15", "subreddit": "programare" }, { "title": "Replication in StorageSpacesDirect", "url": "https://www.reddit.com/r/HyperV/comments/1tbm6t0/replication_in_storagespacesdirect/", "date": "2026-05-13", "subreddit": "HyperV" }, { "title": "Replication over high-latency link super slow", "url": "https://www.reddit.com/r/zfs/comments/1s03z6a/replication_over_highlatency_link_super_slow/", "date": "2026-03-21", "subreddit": "zfs" }, { "title": "Clone/replicate website for money", "url": "https://www.reddit.com/r/DeveloperJobs/comments/1rqsdrn/clonereplicate_website_for_money/", "date": "2026-03-11", "subreddit": "DeveloperJobs" }, { "title": "Best alternatives to Replit?", "url": "https://www.reddit.com/r/replit/comments/1rnhr1i/best_alternatives_to_replit/", "date": "2026-03-07", "subreddit": "replit" }, { "title": "PSA: Replicate.com has no real customer support. Be warned before you rely on it for anything serious!", "url": "https://www.reddit.com/r/webdev/comments/1rjngkg/psa_replicatecom_has_no_real_customer_support_be/", "date": "2026-03-03", "subreddit": "webdev" }, { "title": "Is Replicators.com good?", "url": "https://www.reddit.com/r/reenactors/comments/1r917f2/is_replicatorscom_good/", "date": "2026-02-19", "subreddit": "reenactors" }, { "title": "Replit is amazing but… is there a cheaper alternative for a total beginner?", "url": "https://www.reddit.com/r/vibecoding/comments/1r8x2a9/replit_is_amazing_but_is_there_a_cheaper/", "date": "2026-02-19", "subreddit": "vibecoding" }, { "title": "API problem, Google vs Replicate.com", "url": "https://www.reddit.com/r/googlecloud/comments/1psup59/api_problem_google_vs_replicatecom/", "date": "2025-12-22", "subreddit": "googlecloud" }, { "title": "DC Replication", "url": "https://www.reddit.com/r/sysadmin/comments/1pqpi28/dc_replication/", "date": "2025-12-19", "subreddit": "sysadmin" }], "themes": [{ "name": "Models vanish without notice", "mentions": 2, "description": "A model provider disappeared from the API overnight and apps in production broke with no announcement.", "severity": 0.9, "volume": 0.04, "recency": 1, "score": 49, "quotes": [{ "text": "I woke up to the news that requests had started failing.", "url": "https://www.reddit.com/r/ClaudeAI/comments/1yhgy73/", "date": "2026-12-10" }, { "text": "I couldn't find any news or announcements about it.", "url": "https://www.reddit.com/r/ClaudeAI/comments/1yhgy73/", "date": "2026-12-10" }] }, { "name": "Billing you can't follow", "mentions": 1, "description": "Some models charge by hardware time, others per output, so the bill is hard to predict.", "severity": 0.75, "volume": 0.02, "recency": 1, "score": 44, "quotes": [{ "text": "Billing is hard to follow too, because some charge by hardware time and others per output.", "url": "https://www.reddit.com/r/StableDiffusion/comments/1ylvxby/", "date": "2026-12-16" }] }, { "name": "Cold starts", "mentions": 1, "description": "Less popular public models take half a minute to wake up before the first image.", "severity": 0.7, "volume": 0.02, "recency": 1, "score": 42, "quotes": [{ "text": "some of the less popular models now take over 30 seconds to wake up", "url": "https://www.reddit.com/r/StableDiffusion/comments/1ylvxby/", "date": "2026-12-16" }] }, { "name": "No one answers support", "mentions": 1, "description": "A paying builder had an issue open for days with no response at all.", "severity": 0.85, "volume": 0.02, "recency": 0, "score": 27, "quotes": [{ "text": "After reaching out for help, I got nothing: no response, no acknowledgment.", "url": "https://www.reddit.com/r/webdev/comments/1rjngkg/", "date": "2026-03-03" }] }], "angles": [{ "theme": "Billing you can't follow", "headline": "One price per image.", "subhead": "Pay as you go. One key, one invoice.", "line": "No hardware seconds to decode. Every generation priced one way.", "cta": "See pricing", "imagePrompt": "" }, { "theme": "Cold starts", "headline": "No 30 second wake ups.", "subhead": "Models preloaded across regions", "line": "Image and video models stay warm, so the first request is fast too.", "cta": "Try the API", "imagePrompt": "" }, { "theme": "Models vanish without notice", "headline": "One API. Every model.", "subhead": "Switching models is a string change", "line": "If a model goes away, switching is one line, not a rewrite.", "cta": "Read the docs", "imagePrompt": "" }], "forProduct": "Runware", "icp": { "query": "Startups building AI image and video apps that pay per generation", "verticals": ["AI video generation", "AI image and art apps", "Creator platforms"], "why": "Modeled on Runware's own case studies (Higgsfield, HeyGen, OpenArt, Nim, NightCafe): consumer AI image and video apps that pay per generation, where inference cost is the margin.", "basis": "Accounts: lookalikes of Runware's published customers, same vertical and size, excluding the customers themselves. Titles: Runware sells to developers, so we reach whoever owns inference cost: CTO, Head of Engineering, technical founders.", "headcounts": ["11-50", "51-200"], "jobTitles": ["CTO", "Head of Engineering", "VP of Engineering", "Head of AI", "Founder"], "seniorities": ["c_suite", "vp", "head", "founder"] }, "companies": [{ "name": "Lumenframe", "domain": "lumenframe.example", "industry": "Generative image apps", "employees": "51-200", "country": "US" }, { "name": "Reelmint", "domain": "reelmint.example", "industry": "AI video", "employees": "51-200", "country": "US" }, { "name": "Glyphwork", "domain": "glyphwork.example", "industry": "Generative image apps", "employees": "51-200", "country": "CA" }, { "name": "Mimewell", "domain": "mimewell.example", "industry": "AI video and avatars", "employees": "11-50", "country": "US" }], "people": [{ "name": "Dario Pemberton", "title": "Co-founder & CTO", "company": "Lumenframe", "linkedin": null, "email": "d***@lumenframe.example", "emailVerified": false }, { "name": "Cora Whitfield", "title": "Co-founder & CTO", "company": "Reelmint", "linkedin": null, "email": "c***@reelmint.example", "emailVerified": true }, { "name": "Malik Renner", "title": "Co-founder & CEO", "company": "Glyphwork", "linkedin": null, "email": "m***@glyphwork.example", "emailVerified": true }, { "name": "Jude Hartley", "title": "Head of Engineering", "company": "Mimewell", "linkedin": null, "email": "j***@mimewell.example", "emailVerified": true }], "creatives": [{ "angle": "Billing you can't follow", "headline": "One price per image.", "line": "No hardware seconds to decode. Every generation priced one way.", "cta": "See pricing", "subhead": "Pay as you go. One key, one invoice.", "imageUrl": "/wedge/app/golden/ad-0.webp" }, { "angle": "Cold starts", "headline": "No 30 second wake ups.", "line": "Image and video models stay warm, so the first request is fast too.", "cta": "Try the API", "subhead": "Models preloaded across regions", "imageUrl": "/wedge/app/golden/ad-1.webp" }, { "angle": "Models vanish without notice", "headline": "One API. Every model.", "line": "If a model goes away, switching is one line, not a rewrite.", "cta": "Read the docs", "subhead": "Switching models is a string change", "imageUrl": "/wedge/app/golden/ad-2.webp" }], "memes": [{ "person": "Dario Pemberton", "title": "Co-founder & CTO", "company": "Lumenframe", "pain": "Billing you can't follow", "format": "Expectation vs reality", "top": "Hardware seconds + per output + ???", "bottom": "I declare bankruptcy", "imageUrl": "/wedge/app/golden/meme-0.webp", "subject": "Dario, one price per image", "body": "Dario, made you this because builders keep telling us their image bill mixes hardware time and per-output pricing. Runware prices every generation one way, so the invoice reads like the dashboard. Worth comparing last month's bill?\n\n– the Runware team", "template": "bankruptcy" }, { "person": "Malik Renner", "title": "Co-founder & CEO", "company": "Glyphwork", "pain": "Cold starts", "format": "Nobody: / Me:", "top": "Waiting 30 seconds for a cold start|Models that are already warm", "bottom": "", "imageUrl": "/wedge/app/golden/meme-1.webp", "subject": "Malik, no more 30 second wake ups", "body": "Malik, made you this because teams calling public models keep telling us about 30 second cold starts. Runware keeps image and video models warm, so the first request is as fast as the hundredth. Open to a 15 minute look?\n\n– the Runware team", "template": "drake" }, { "person": "Cora Whitfield", "title": "Co-founder & CTO", "company": "Reelmint", "pain": "Models vanish without notice", "format": "That feeling when", "top": "When the model you ship on vanishes overnight:", "bottom": "", "imageUrl": "/wedge/app/golden/meme-2.webp", "subject": "Cora, no surprise model removals", "body": "Cora, made you this because builders keep telling us a model they shipped on disappeared from their host with no announcement. Runware gives you one API across many models, so a swap is one line, not a fire drill. Worth a look?\n\n– the Runware team", "template": "staycalm" }, { "person": "Jude Hartley", "title": "Head of Engineering", "company": "Mimewell", "pain": "No one answers support", "format": "Me explaining to my boss", "top": "Support ticket from March|Support ticket from today", "bottom": "", "imageUrl": "/wedge/app/golden/meme-3.webp", "subject": "Jude, a human when it breaks", "body": "Jude, made you this because teams spending real money on inference keep telling us their support tickets go unanswered. With Runware you get a direct line to engineers who run the stack. Open to a short call?\n\n– the Runware team", "template": "samepicture" }], "sources": { "listen": "sample", "think": "sample", "target": "sample", "create": "sample", "meme": "sample" } }, { "competitor": "sample-company.example", "product": "Runware", "posts": 8, "feed": [{ "title": "Is anyone else getting surprise bills from sample-company.example?", "url": "", "date": "2026-12-18", "subreddit": "reddit" }, { "title": "sample-company.example pricing is out of control", "url": "", "date": "2026-11-30", "subreddit": "reddit" }, { "title": "Support tickets at sample-company.example take a week", "url": "", "date": "2026-12-22", "subreddit": "reddit" }, { "title": "sample-company.example support is a bot loop", "url": "", "date": "2026-11-15", "subreddit": "reddit" }, { "title": "sample-company.example API keeps timing out", "url": "", "date": "2026-12-10", "subreddit": "reddit" }, { "title": "Reliability issues with sample-company.example?", "url": "", "date": "2026-10-31", "subreddit": "reddit" }, { "title": "Migrating off sample-company.example, what are you using?", "url": "", "date": "2026-09-21", "subreddit": "reddit" }, { "title": "sample-company.example setup is painful", "url": "", "date": "2026-08-12", "subreddit": "reddit" }], "themes": [{ "name": "Slow, scripted support", "description": "Paid support that answers late or with canned links.", "severity": 0.85, "volume": 0.25, "recency": 1, "score": 58, "quotes": [{ "text": "Opened a P1 ticket and got a canned reply after 5 days", "url": "", "date": "2026-12-22T07:31:55.303Z" }, { "text": "Every answer links to the same docs page", "url": "", "date": "2026-11-15T07:31:55.303Z" }], "mentions": 2 }, { "name": "Unpredictable pricing", "description": "Bills change without usage changing, and renewals are a fight.", "severity": 0.8, "volume": 0.25, "recency": 1, "score": 56, "quotes": [{ "text": "Our invoice doubled this month with no change in usage", "url": "", "date": "2026-12-18T07:31:55.302Z" }, { "text": "We pay for seats nobody uses", "url": "", "date": "2026-11-30T07:31:55.303Z" }], "mentions": 2 }, { "name": "Reliability gaps", "description": "Timeouts and outages that customers notice first.", "severity": 0.7, "volume": 0.25, "recency": 1, "score": 53, "quotes": [{ "text": "Rate limits hit at random and the status page says all green", "url": "", "date": "2026-12-10T07:31:55.303Z" }, { "text": "Third outage this quarter", "url": "", "date": "2026-10-31T07:31:55.303Z" }], "mentions": 2 }, { "name": "Heavy setup", "description": "Long onboarding and every change needs an engineer.", "severity": 0.55, "volume": 0.25, "recency": 0, "score": 29, "quotes": [{ "text": "Onboarding took months and the setup still needs an engineer for every change", "url": "", "date": "2026-09-21T07:31:55.303Z" }, { "text": "Docs are outdated and the SDK examples do not compile", "url": "", "date": "2026-08-12T07:31:55.303Z" }], "mentions": 2 }], "angles": [{ "theme": "Slow, scripted support", "headline": "A human answers in minutes", "line": "Real engineers on every ticket, not a link to the docs.", "cta": "Talk to an engineer", "imagePrompt": "a calm support engineer at a bright desk wearing a headset, warm light" }, { "theme": "Unpredictable pricing", "headline": "Know your bill before it lands", "line": "Flat, usage-based pricing you can model in a spreadsheet.", "cta": "See pricing", "imagePrompt": "a clean paper invoice with a single highlighted line on a light desk, minimal" }, { "theme": "Reliability gaps", "headline": "Green means green", "line": "Uptime your customers never have to think about.", "cta": "View uptime", "imagePrompt": "abstract glowing network of nodes, steady and calm, blue and white" }], "icp": { "query": "B2B software companies that rely on sample-company.example-like tools in production", "headcounts": ["51-200", "201-500"], "jobTitles": ["VP of Engineering", "Head of Platform", "Director of Engineering", "CTO"], "seniorities": ["vp", "head", "director", "c_suite"] }, "companies": [{ "name": "Sample Co A", "domain": "example.com", "industry": "Software", "employees": "51-200", "country": "US" }, { "name": "Sample Co B", "domain": "example.org", "industry": "Software", "employees": "201-500", "country": "US" }, { "name": "Sample Co C", "domain": "example.net", "industry": "Internet", "employees": "51-200", "country": "US" }], "people": [{ "name": "Sample buyer", "title": "VP of Engineering", "company": "Sample Co A", "linkedin": null }, { "name": "Sample buyer", "title": "Head of Platform", "company": "Sample Co B", "linkedin": null }], "creatives": [{ "angle": "Slow, scripted support", "headline": "A human answers in minutes", "line": "Real engineers on every ticket, not a link to the docs.", "cta": "Talk to an engineer", "imageUrl": null }, { "angle": "Unpredictable pricing", "headline": "Know your bill before it lands", "line": "Flat, usage-based pricing you can model in a spreadsheet.", "cta": "See pricing", "imageUrl": null }, { "angle": "Reliability gaps", "headline": "Green means green", "line": "Uptime your customers never have to think about.", "cta": "View uptime", "imageUrl": null }], "memes": [{ "person": "Sample buyer", "title": "VP of Engineering", "company": "Sample Co A", "pain": "Slow, scripted support", "format": "Expectation vs reality", "top": "Sample Co A: we pay for enterprise support", "bottom": "Support: have you tried the docs?", "imageUrl": null, "subject": "your support queue, but faster", "body": "Made you this because a lot of VP of Engineerings tell us support tickets sit for days. We put real engineers on every ticket. Worth a 15 minute look?\n\n– the team" }, { "person": "Sample buyer", "title": "Head of Platform", "company": "Sample Co B", "pain": "Slow, scripted support", "format": "Expectation vs reality", "top": "Sample Co B: we pay for enterprise support", "bottom": "Support: have you tried the docs?", "imageUrl": null, "subject": "your support queue, but faster", "body": "Made you this because a lot of Head of Platforms tell us support tickets sit for days. We put real engineers on every ticket. Worth a 15 minute look?\n\n– the team" }], "sources": { "listen": "sample", "think": "sample", "target": "sample", "create": "sample", "meme": "sample" } }];
    function campaign(input) {
        const normalized = input.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
        const i = ['fal', 'fal.ai'].includes(normalized) ? 0 : ['replicate', 'replicate.com'].includes(normalized) ? 1 : 2;
        const kit = JSON.parse(JSON.stringify(library[i]), (_, v) => typeof v === 'string' ? v.replaceAll('sample-company.example', () => input) : v);
        kit.demo = i === 2 ? 'Sample' : 'Saved';
        return kit;
    }
    const examples = ['fal.ai', 'replicate.com'].map(name => ({ at: '2026-12-15', kit: campaign(name) }));
    useEffect(() => {
        let stored = [];
        try {
            stored = JSON.parse(localStorage.getItem(key) || '[]').filter(x => typeof x.name === 'string' && x.name.length <= 80 && Number.isFinite(x.time)).slice(0, 12)
                .map(x => ({ at: new Date(x.time).toISOString(), kit: campaign(x.name) }));
        }
        catch {
            stored = [];
        }
        setPast([...stored, ...examples.filter(x => !stored.some(y => x.kit.competitor === y.kit.competitor))]);
    }, []);
    function save(k) {
        const rows = [{ at: new Date().toISOString(), kit: k }, ...past.filter(r => r.kit.competitor !== k.competitor)];
        const next = [...rows.filter(r => r.kit.demo === 'Sample').slice(0, 10), ...rows.filter(r => r.kit.demo === 'Saved')].sort((a, b) => b.at.localeCompare(a.at));
        setPast(next);
        try {
            localStorage.setItem(key, JSON.stringify(next.filter(x => x.at.length > 10).map(x => ({ name: x.kit.competitor, time: Date.parse(x.at) }))));
        }
        catch { }
    }
    async function run(name = competitor) {
        name = name.trim().slice(0, 80);
        if (!name || busy)
            return;
        const k = campaign(name);
        setTab('run');
        setCompetitor(name);
        setKit(null);
        setBusy(true);
        setStages(idle());
        setFeed(null);
        setError(null);
        const counts = { listen: k.posts + ' posts', think: k.themes.length + ' pain themes', target: k.people.length + ' buyers', meme: k.memes.length + ' meme emails', create: k.creatives.length + ' ads' };
        try {
            for (const { id } of STAGES) {
                setStages(s => ({ ...s, [id]: { status: 'running', detail: 'Opening ' + k.demo.toLowerCase() + ' results…' } }));
                await new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 520));
                setStages(s => ({ ...s, [id]: { status: 'done', source: k.demo.toLowerCase(), detail: counts[id] } }));
                if (id === 'listen')
                    setFeed(k.feed ?? []);
            }
            setKit(k);
            save(k);
        }
        finally {
            setBusy(false);
        }
    }
    return (React.createElement("main", { className: "min-h-screen bg-[#FDFAF7] text-[#111]" },
        React.createElement("div", { className: "bg-slate-900 px-4 py-2 text-center text-sm text-white" },
            "Hackathon demo \u00B7 Saved campaigns for fal.ai and replicate.com. Other inputs use sample data. Fictional contacts. ",
            React.createElement("a", { href: "/wedge/", className: "underline" }, "Build story \u2197")),
        React.createElement("nav", { className: "sticky top-0 z-10 border-b border-black/10 bg-[#FDFAF7]/90 backdrop-blur" },
            React.createElement("div", { className: "mx-auto flex max-w-6xl items-center gap-4 sm:gap-8 px-3 sm:px-6 py-4" },
                React.createElement("button", { onClick: () => setTab("run"), className: `${H} text-2xl` },
                    "wedge",
                    React.createElement("span", { style: { color: ORANGE } }, ".")),
                React.createElement(NavTab, { on: tab === "run", onClick: () => setTab("run") }, "Home"),
                React.createElement(NavTab, { on: tab === "past", onClick: () => setTab("past") }, "Archives"),
                React.createElement("a", { href: "/wedge/app/slides/", className: "text-[15px] text-black/50 hover:text-black" }, "Slides"),
                React.createElement("div", { className: "ml-auto hidden md:flex items-center gap-5 text-sm font-semibold" },
                    React.createElement("span", { className: "text-xs font-normal uppercase tracking-widest text-black/40" }, "Powered by"),
                    React.createElement("span", { className: "inline-flex items-center gap-2" },
                        React.createElement("img", { src: "/wedge/app/logos/glasser.svg", alt: "", className: "h-6 w-6 object-contain" }),
                        "Glasser"),
                    React.createElement("span", { className: "inline-flex items-center gap-2" },
                        React.createElement("img", { src: "/wedge/app/logos/runware.svg", alt: "", className: "h-6 w-6 object-contain" }),
                        "Runware")))),
        tab === "past" ? (React.createElement(PastRuns, { past: past, onOpen: (r) => {
                if (busy)
                    return;
                setError(null);
                setKit(r.kit);
                setStages(doneFrom(r.kit));
                setFeed(r.kit.feed ?? null);
                setCompetitor(r.kit.competitor);
                setTab("run");
            }, onRun: () => run("fal.ai") })) : (React.createElement("div", { className: "mx-auto max-w-6xl px-6" },
            React.createElement("section", { className: "-mx-6 bg-[#FFF3EC] px-6 pb-14 pt-16 text-center" },
                React.createElement("h1", { className: `${H} text-5xl leading-[1.05] md:text-7xl` },
                    "Their users' pain.",
                    React.createElement("br", null),
                    React.createElement("span", { style: { color: ORANGE } }, "Your campaign"),
                    "."),
                React.createElement("p", { className: "mt-5 text-lg text-black/60" }, "Enter a competitor. Get scored pains, buyers, ads and meme emails."),
                React.createElement("form", { onSubmit: (e) => {
                        e.preventDefault();
                        run();
                    }, className: "mx-auto mt-10 max-w-3xl rounded-3xl bg-white p-6 text-left shadow-[0_20px_60px_-20px_rgba(0,0,0,0.15)]" },
                    React.createElement("div", { className: "font-semibold" }, "Competitor domain"),
                    React.createElement("div", { className: "mt-3 flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl bg-[#1B1B1B] p-2 sm:pl-5" },
                        React.createElement("input", { maxLength: 80, value: competitor, onChange: (e) => setCompetitor(e.target.value), placeholder: "fal.ai", "aria-label": "Competitor domain", className: "min-w-0 px-2 sm:px-0 sm:flex-1 bg-transparent py-3 font-mono text-lg text-white outline-none placeholder:text-white/30" }),
                        React.createElement("button", { disabled: busy || !competitor.trim(), className: "shrink-0 rounded-xl px-6 py-3 font-semibold text-white disabled:opacity-40", style: { background: ORANGE } }, busy ? "Running…" : "Run →")),
                    React.createElement("div", { className: "mt-4 flex flex-wrap items-center gap-2 text-sm text-black/50" },
                        "Try",
                        ["fal.ai", "replicate.com"].map((c) => (React.createElement("button", { key: c, type: "button", onClick: () => setCompetitor(c), className: "rounded-xl border border-black/10 px-3 py-1.5 text-black hover:border-black/30" }, c))))),
                React.createElement("div", { className: "mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2 text-sm" },
                    React.createElement(Chip, { label: "In", text: "Competitor domain" }),
                    React.createElement("span", { className: "text-black/30" }, "\u2192"),
                    React.createElement(Chip, { label: "Signals", text: React.createElement(Tool, { name: "Glasser" }) }),
                    React.createElement(Chip, { label: "ICP", text: React.createElement(Tool, { name: "Claude" }) }),
                    React.createElement(Chip, { label: "Buyers", text: React.createElement(Tool, { name: "Glasser" }) }),
                    React.createElement(Chip, { label: "Emails + ads", text: React.createElement(Tool, { name: "Runware" }) }),
                    React.createElement("span", { className: "text-black/30" }, "\u2192"),
                    React.createElement(Chip, { label: "Out", text: "Pains, buyers, meme emails, ads", dark: true }))),
            React.createElement("style", null, `@keyframes wedge-grow{from{width:4%}to{width:92%}}`),
            Object.values(stages).some((x) => x.status !== "idle") && (React.createElement("section", { className: "mt-10 grid grid-cols-2 md:grid-cols-5 gap-3" }, STAGES.map((s, i) => {
                const st = stages[s.id];
                return (React.createElement("div", { key: s.id, className: `rounded-2xl border p-4 transition ${st.status === "running" ? "border-[#F26A3D] bg-[#FFF3EC]" : st.status === "done" ? "border-black/10 bg-white" : "border-black/5 bg-white/50 text-black/40"}` },
                    React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" },
                        "0",
                        i + 1,
                        " \u00B7 ",
                        React.createElement(Tool, { name: s.by })),
                    React.createElement("div", { className: "mt-1 flex items-center justify-between font-semibold" },
                        s.label,
                        st.status === "done" && React.createElement("span", { style: { color: ORANGE } }, "\u2713")),
                    React.createElement("div", { className: "mt-3 h-1.5 overflow-hidden rounded-full bg-black/5" }, st.status !== "idle" && (React.createElement("div", { className: "h-full rounded-full", style: st.status === "done" ? { width: "100%", background: ORANGE, transition: "width .4s" } : { background: ORANGE, animation: "wedge-grow 7s ease-out forwards" } }))),
                    React.createElement("div", { className: "mt-2 h-5 text-sm text-black/50" },
                        st.status === "running" ? st.detail || "Working…" : st.detail,
                        st.source && React.createElement("span", { className: "ml-1 text-xs text-amber-600" },
                            "\u00B7 ",
                            st.source))));
            }))),
            feed && React.createElement(Sources, { feed: feed }),
            error && React.createElement("div", { className: "mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700" }, error),
            kit && React.createElement(Output, { kit: kit, onRerun: () => run(kit.competitor, true) }),
            React.createElement("footer", { className: "mt-20 border-t border-black/10 py-6 text-xs text-black/40" }, "Reddit authors are never identified. Ads never name the competitor. Quotes link to their source.")))));
}
function Output({ kit, onRerun }) {
    return (React.createElement("div", { className: "mt-16 space-y-20" },
        React.createElement("section", null,
            React.createElement(SectionHead, { title: React.createElement(React.Fragment, null,
                    "Where ",
                    React.createElement("span", { style: { color: ORANGE } }, kit.competitor),
                    " hurts."), sub: `${kit.posts} Reddit posts · via Glasser`, right: React.createElement("button", { onClick: onRerun, className: "text-sm text-black/40 underline" }, "re-run") }),
            React.createElement("p", { className: "mt-2 text-xs text-black/40", title: "volume = share of complaints; negativity = severity 0 to 1; recency = share from last 90 days" }, "Score = 50% volume + 30% negativity + 20% recency \u24D8"),
            React.createElement("div", { className: "mt-4 inline-flex items-center gap-2 rounded-full bg-[#FFF3EC] px-3 py-1.5 text-sm" },
                "Researched for ",
                React.createElement("b", null, kit.forProduct ?? "Runware"),
                " \u00B7 ",
                kit.demo,
                " data \u00B7 Reddit via ",
                React.createElement(Tool, { name: "Glasser" })),
            React.createElement(PainChart, { kit: kit }),
            React.createElement("div", { className: "mt-6 grid gap-4 md:grid-cols-2" }, kit.themes.map((t) => (React.createElement("div", { key: t.name, className: "rounded-3xl bg-[#FCF1EE] p-6" },
                React.createElement("div", { className: "flex items-start justify-between gap-4" },
                    React.createElement("div", null,
                        React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" }, "Pain"),
                        React.createElement("div", { className: `${H} mt-1 text-2xl` }, t.name)),
                    React.createElement("div", { className: `${H} text-5xl`, style: { color: ORANGE } }, t.score)),
                React.createElement("p", { className: "mt-2 text-black/60" }, t.description),
                React.createElement("div", { className: "mt-4 space-y-2" }, t.quotes.map((q, i) => (React.createElement("a", { key: i, href: q.url || undefined, target: "_blank", rel: "noreferrer", className: "block rounded-xl bg-white/70 px-4 py-3 text-sm hover:bg-white" },
                    "\u201C",
                    q.text,
                    "\u201D ",
                    q.url && React.createElement("span", { style: { color: ORANGE } }, "\u2197")))))))))),
        React.createElement("section", null,
            React.createElement(SectionHead, { title: React.createElement(React.Fragment, null,
                    "Who ",
                    React.createElement("span", { style: { color: ORANGE } }, "buys"),
                    "."), sub: "ICP \u00B7 defined by Claude from the signals" }),
            React.createElement("div", { className: "mt-6 grid gap-4 md:grid-cols-3" },
                React.createElement(IcpCard, { label: "Verticals", items: kit.icp.verticals ?? [kit.icp.query] }),
                React.createElement(IcpCard, { label: "Buying committee titles", items: kit.icp.jobTitles }),
                React.createElement(IcpCard, { label: "Company size", items: kit.icp.headcounts.map((h) => `${h} employees`) })),
            kit.icp.why && React.createElement("p", { className: "mt-4 rounded-2xl bg-white px-5 py-4 text-sm text-black/70" },
                React.createElement("b", null, "Why this ICP."),
                " ",
                kit.icp.why)),
        React.createElement("section", null,
            React.createElement(SectionHead, { title: React.createElement(React.Fragment, null,
                    "The buying ",
                    React.createElement("span", { style: { color: ORANGE } }, "committee"),
                    "."), sub: "Real people at ICP accounts \u00B7 via Glasser" }),
            React.createElement("div", { className: "mt-6 overflow-hidden rounded-3xl border border-black/10 bg-white" },
                React.createElement("table", { className: "w-full text-sm" },
                    React.createElement("thead", { className: "bg-[#FDFAF7] text-left text-xs uppercase tracking-widest text-black/40" },
                        React.createElement("tr", null,
                            React.createElement("th", { className: "px-5 py-3" }, "Name"),
                            React.createElement("th", { className: "px-5 py-3" }, "Title"),
                            React.createElement("th", { className: "px-5 py-3" }, "Company"),
                            React.createElement("th", { className: "px-5 py-3" }, "Email"),
                            React.createElement("th", { className: "px-5 py-3" }, "LinkedIn"))),
                    React.createElement("tbody", null, kit.people.map((p, i) => (React.createElement("tr", { key: i, className: "border-t border-black/5" },
                        React.createElement("td", { className: "px-5 py-3 font-medium" }, p.name),
                        React.createElement("td", { className: "px-5 py-3 text-black/60" }, p.title),
                        React.createElement("td", { className: "px-5 py-3" }, p.company),
                        React.createElement("td", { className: "px-5 py-3" }, p.email ? (React.createElement("span", null,
                            p.email,
                            " ",
                            p.emailVerified ? React.createElement("span", { className: "ml-1 rounded bg-green-100 px-1.5 py-0.5 text-xs text-green-700" }, "demo") : React.createElement("span", { className: "ml-1 rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-700" }, "demo"))) : (React.createElement("span", { className: "text-black/30" }, "not found"))),
                        React.createElement("td", { className: "px-5 py-3" }, p.linkedin ? (React.createElement("a", { href: p.linkedin, target: "_blank", rel: "noreferrer", style: { color: ORANGE } }, "profile \u2197")) : null))))))),
            kit.icp.basis && React.createElement("p", { className: "mt-4 rounded-2xl bg-[#FFF3EC] px-5 py-4 text-sm text-black/70" },
                React.createElement("b", null, "How these were picked."),
                " ",
                kit.icp.basis),
            React.createElement("p", { className: "mt-2 text-xs text-black/40" }, "Emails masked on this public page.")),
        React.createElement("section", null,
            React.createElement(SectionHead, { title: React.createElement(React.Fragment, null,
                    "Cold email, ",
                    React.createElement("span", { style: { color: ORANGE } }, "memeified"),
                    "."), sub: "One per buyer \u00B7 drafts, not sent" }),
            React.createElement("div", { className: "mt-6 grid gap-4 md:grid-cols-3" },
                kit.memes.map((m, i) => (React.createElement(MemeCard, { key: i, m: { ...m, template: m.template ?? TEMPLATES[i % 4] }, product: kit.forProduct ?? "Runware", email: kit.people.find((p) => p.name === m.person)?.email ?? null }))),
                !kit.memes.length && React.createElement("div", { className: "text-black/40" }, "No buyers found."))),
        React.createElement("section", null,
            React.createElement(SectionHead, { title: React.createElement(React.Fragment, null,
                    "Ads, ",
                    React.createElement("span", { style: { color: ORANGE } }, "ready"),
                    "."), sub: "One per top pain \u00B7 shared hackathon artwork by Runware" }),
            React.createElement("div", { className: "mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3" }, kit.creatives.map((c, i) => (React.createElement(LinkedInAd, { key: i, c: c, brand: kit.forProduct ?? "Runware", img: c.imageUrl ?? `/wedge/app/golden/ad-${i % 3}.webp` })))))));
}
function PastRuns({ past, onOpen, onRun }) {
    return (React.createElement("div", { className: "mx-auto max-w-6xl px-6 py-16" },
        React.createElement("h1", { className: `${H} text-5xl` },
            React.createElement("span", { style: { color: ORANGE } }, "Archives"),
            "."),
        React.createElement("p", { className: "mt-3 text-lg text-black/60" }, "Both hackathon campaigns are saved here, along with your recent demo runs on this browser."),
        React.createElement("div", { className: "mt-10 grid gap-4 md:grid-cols-3" },
            past.map((r) => (React.createElement("button", { key: r.kit.competitor, onClick: () => onOpen(r), className: "rounded-3xl bg-[#FCF1EE] p-6 text-left hover:bg-[#FBE6DF]" },
                React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" }, "Competitor intel"),
                React.createElement("div", { className: `${H} mt-2 text-2xl` }, r.kit.competitor),
                React.createElement("p", { className: "mt-2 text-black/60" },
                    "Top pain: ",
                    r.kit.themes[0]?.name ?? "n/a",
                    ". ",
                    r.kit.memes.length,
                    " meme emails, ",
                    r.kit.creatives.length,
                    " ads."),
                React.createElement("div", { className: "mt-4 text-sm text-black/50" },
                    r.kit.posts,
                    " posts \u00B7 ",
                    r.at.length === 10 ? "Dec 15 · Hackathon" : new Date(r.at).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })),
                React.createElement("div", { className: "mt-4 text-right text-sm", style: { color: ORANGE } }, "See result \u2197")))),
            !past.length && (React.createElement("button", { onClick: onRun, className: "rounded-3xl border border-dashed border-black/20 p-6 text-left text-black/50 hover:border-black/40" },
                "No runs yet. Run ",
                React.createElement("b", { className: "text-black" }, "fal.ai"),
                " \u2192")))));
}
function MemeCard({ m, product, email }) {
    const [open, setOpen] = useState(false);
    return (React.createElement(React.Fragment, null,
        React.createElement("button", { onClick: () => setOpen(true), className: "overflow-hidden rounded-3xl border border-black/10 bg-white text-left transition hover:-translate-y-0.5 hover:shadow-lg" },
            React.createElement(MemeImage, { m: m }),
            React.createElement("div", { className: "p-5 text-sm" },
                React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" }, m.pain),
                React.createElement("div", { className: "mt-1 font-semibold" },
                    m.person === m.title ? m.title : m.person,
                    " \u00B7 ",
                    m.company),
                React.createElement("div", { className: "mt-3 rounded-xl bg-[#FDFAF7] p-3" },
                    React.createElement("div", { className: "font-medium" }, m.subject),
                    React.createElement("p", { className: "mt-1 line-clamp-3 text-black/60" }, m.body)),
                React.createElement("div", { className: "mt-3 text-sm font-medium", style: { color: ORANGE } }, "Open email \u2197"))),
        open && React.createElement(Composer, { m: m, product: product, email: email, onClose: () => setOpen(false) })));
}
function MemeImage({ m, small = false }) {
    const [a, b] = (m.top || "").split("|");
    const impact = `absolute inset-x-2 text-center uppercase leading-tight text-white [font-family:Impact,'Anton','Arial_Black',sans-serif] [-webkit-text-stroke:1px_black] ${small ? "text-base" : "text-xl"}`;
    const plain = `absolute font-semibold leading-tight text-black ${small ? "text-[11px]" : "text-sm"}`;
    const t = m.template ?? "bankruptcy";
    if (t === "bankruptcy")
        return (React.createElement("div", { className: "relative bg-black" },
            React.createElement("img", { src: "/wedge/app/templates/bankruptcy.jpg", alt: "", className: "w-full" }),
            React.createElement("div", { className: `${impact} top-2` }, a),
            React.createElement("div", { className: `${impact} bottom-2` }, m.bottom || "I declare bankruptcy")));
    if (t === "staycalm")
        return (React.createElement("div", { className: "relative bg-white" },
            React.createElement("img", { src: "/wedge/app/templates/staycalm.png", alt: "", className: "w-full" }),
            React.createElement("div", { className: `${plain} inset-x-4 top-[6%] text-center ${small ? "text-sm" : "text-lg"}` }, a)));
    if (t === "samepicture")
        return (React.createElement("div", { className: "relative bg-white" },
            React.createElement("img", { src: "/wedge/app/templates/samepicture.jpg", alt: "", className: "w-full" }),
            React.createElement("div", { className: `${plain} left-[6%] top-[10%] w-[36%] -rotate-[8deg] text-center` }, a),
            React.createElement("div", { className: `${plain} right-[6%] top-[14%] w-[36%] rotate-[8deg] text-center` }, b ?? a)));
    return (React.createElement("div", { className: "relative bg-white" },
        React.createElement("img", { src: "/wedge/app/templates/drake.jpg", alt: "", className: "w-full" }),
        React.createElement("div", { className: `${plain} left-[52%] right-[4%] top-[12%] ${small ? "text-sm" : "text-lg"}` }, a),
        React.createElement("div", { className: `${plain} left-[52%] right-[4%] top-[62%] ${small ? "text-sm" : "text-lg"}` }, b ?? m.bottom)));
}
function Composer({ m, product, email, onClose }) {
    const slug = product.toLowerCase().replace(/[^a-z0-9]/g, "");
    const [from, setFrom] = useState(`you@example.com`);
    const [to, setTo] = useState(email ? `${m.person} <${email}>` : `${m.person} · ${m.company} (email not found, add one)`);
    const [subject, setSubject] = useState(m.subject);
    const [body, setBody] = useState(m.body);
    const [sent, setSent] = useState(false);
    const field = "flex items-center gap-3 border-b border-black/10 px-5 py-2.5 text-sm";
    const input = "flex-1 bg-transparent outline-none";
    return (React.createElement("div", { className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4", onClick: onClose },
        React.createElement("div", { className: "flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl", onClick: (e) => e.stopPropagation() },
            React.createElement("div", { className: "flex items-center justify-between bg-[#1c1c1c] px-5 py-3 text-sm text-white" },
                React.createElement("span", { className: "font-medium" },
                    "New message \u00B7 ",
                    m.pain),
                React.createElement("button", { onClick: onClose, className: "text-white/60 hover:text-white" }, "\u2715")),
            React.createElement("label", { className: field },
                React.createElement("span", { className: "w-14 text-black/40" }, "From"),
                React.createElement("input", { className: input, value: from, onChange: (e) => setFrom(e.target.value) })),
            React.createElement("label", { className: field },
                React.createElement("span", { className: "w-14 text-black/40" }, "To"),
                React.createElement("input", { className: input, value: to, onChange: (e) => setTo(e.target.value) })),
            React.createElement("label", { className: field },
                React.createElement("span", { className: "w-14 text-black/40" }, "Subject"),
                React.createElement("input", { className: `${input} font-medium`, value: subject, onChange: (e) => setSubject(e.target.value) })),
            React.createElement("div", { className: "flex-1 overflow-y-auto px-5 py-4" },
                React.createElement("div", { className: "mx-auto w-72 overflow-hidden rounded-lg border border-black/10" },
                    React.createElement(MemeImage, { m: m, small: true })),
                React.createElement("textarea", { value: body, onChange: (e) => setBody(e.target.value), rows: 8, className: "mt-4 w-full resize-none rounded-lg border border-transparent p-2 text-[15px] leading-relaxed outline-none hover:border-black/10 focus:border-black/20" })),
            React.createElement("div", { className: "flex items-center justify-between border-t border-black/10 px-5 py-3" },
                React.createElement("span", { className: "text-xs text-black/40" }, sent ? "Approved. Demo only: nothing was sent." : "Draft. A human reviews before anything goes out."),
                React.createElement("button", { onClick: () => setSent(true), disabled: sent, className: "rounded-xl px-5 py-2 text-sm font-semibold text-white disabled:opacity-60", style: { background: sent ? "#16a34a" : ORANGE } }, sent ? "Approved ✓" : "Approve demo")))));
}
function Sources({ feed }) {
    return (React.createElement("section", { className: "mt-10 rounded-3xl border border-black/10 bg-white p-6" },
        React.createElement("div", { className: "flex items-baseline justify-between" },
            React.createElement("div", { className: "font-semibold" },
                "Sources \u00B7 ",
                feed.length,
                " Reddit posts"),
            React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" }, "Step 1 \u00B7 raw input")),
        React.createElement("div", { className: "mt-3 max-h-64 divide-y divide-black/5 overflow-y-auto pr-2" }, feed.map((f, i) => (React.createElement("a", { key: i, href: f.url || undefined, target: "_blank", rel: "noreferrer", className: "flex items-baseline gap-3 py-2 text-sm hover:bg-[#FDFAF7]" },
            React.createElement("span", { className: "w-24 shrink-0 text-black/40" }, f.date ?? ""),
            React.createElement("span", { className: "w-40 shrink-0 truncate text-black/50" },
                "r/",
                f.subreddit),
            React.createElement("span", { className: "flex-1 truncate" }, f.title),
            f.url && React.createElement("span", { style: { color: ORANGE } }, "\u2197")))))));
}
function PainChart({ kit }) {
    const rows = [...kit.themes].map((t) => ({ name: t.name, n: t.mentions ?? Math.round(t.volume * kit.posts), score: t.score })).sort((a, b) => b.n - a.n);
    const max = Math.max(1, ...rows.map((r) => r.n));
    return (React.createElement("div", { className: "mt-6 rounded-3xl border border-black/10 bg-white p-6" },
        React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" }, "Most common pains \u00B7 posts mentioning"),
        React.createElement("div", { className: "mt-4 space-y-3" }, rows.map((r) => (React.createElement("div", { key: r.name, className: "grid grid-cols-[180px_1fr_90px] items-center gap-3 text-sm" },
            React.createElement("span", { className: "truncate font-medium" }, r.name),
            React.createElement("div", { className: "h-6 rounded-md bg-[#FCF1EE]" },
                React.createElement("div", { className: "flex h-full items-center justify-end rounded-md pr-2 text-xs font-semibold text-white", style: { width: `${Math.max(8, (r.n / max) * 100)}%`, background: ORANGE } }, r.n)),
            React.createElement("span", { className: "text-right text-black/50" },
                "score ",
                r.score)))))));
}
function IcpCard({ label, items }) {
    return (React.createElement("div", { className: "rounded-3xl bg-[#FCF1EE] p-6" },
        React.createElement("div", { className: "text-xs uppercase tracking-widest text-black/40" }, label),
        React.createElement("div", { className: "mt-3 flex flex-wrap gap-2" }, items.map((x) => (React.createElement("span", { key: x, className: "rounded-xl bg-white px-3 py-1.5 text-sm font-medium" }, x))))));
}
function LinkedInAd({ c, brand, img }) {
    const RW = { black: "#1b1b1b", green: "#afff9f", deep: "#345c2d", white: "#fbfbfb" };
    return (React.createElement("div", { className: "overflow-hidden rounded-lg border border-black/15 bg-white text-[14px] text-black/90 shadow-sm [font-family:-apple-system,system-ui,sans-serif]" },
        React.createElement("div", { className: "flex items-start gap-2 px-4 pt-3" },
            React.createElement("img", { src: "/wedge/app/logos/runware.svg", alt: "", className: "h-12 w-12 rounded p-2", style: { background: RW.black } }),
            React.createElement("div", { className: "flex-1 leading-tight" },
                React.createElement("div", { className: "font-semibold" }, brand),
                React.createElement("div", { className: "text-xs text-black/55" }, "Promoted")),
            React.createElement("span", { className: "text-sm font-semibold text-[#0A66C2]" }, "+ Follow"),
            React.createElement("span", { className: "ml-3 text-black/50" }, "\u00B7\u00B7\u00B7")),
        React.createElement("p", { className: "px-4 pb-2 pt-2 leading-snug" },
            c.line,
            " ",
            React.createElement("span", { className: "text-black/50" }, "\u2026see more")),
        React.createElement("div", { className: "grid aspect-[1.91/1] grid-cols-[48%_52%]", style: { background: RW.black } },
            React.createElement("div", { className: "flex flex-col justify-between p-5 [font-family:var(--font-rw)]" },
                React.createElement("div", { className: "flex items-center gap-1.5" },
                    React.createElement("img", { src: "/wedge/app/logos/runware.svg", alt: "", className: "h-4 w-4" }),
                    React.createElement("span", { className: "text-xs font-semibold text-white" }, "runware")),
                React.createElement("div", { className: "text-[28px] font-medium leading-[1.12] text-white" }, c.headline),
                React.createElement("span", { className: "w-fit rounded-full px-3 py-1 text-[10px] uppercase tracking-wider [font-family:var(--font-rw-mono)]", style: { background: RW.green, color: RW.black } }, c.cta)),
            React.createElement("div", { className: "h-full bg-cover bg-[70%_center]", style: { backgroundImage: `url(${img})` } })),
        React.createElement("div", { className: "flex items-center justify-between gap-3 bg-[#EEF3F8] px-4 py-2.5" },
            React.createElement("div", { className: "min-w-0 leading-tight" },
                React.createElement("div", { className: "line-clamp-2 font-semibold" }, c.subhead ?? c.headline),
                React.createElement("div", { className: "text-xs text-black/55" }, "runware.ai")),
            React.createElement("span", { className: "shrink-0 rounded-full border border-[#0A66C2] px-4 py-1 font-semibold text-[#0A66C2]" }, c.cta)),
        React.createElement("div", { className: "grid grid-cols-4 border-t border-black/10 px-2 py-1 text-center text-[13px] font-semibold text-black/60" }, ["👍 Like", "💬 Comment", "🔁 Repost", "➤ Send"].map((x) => (React.createElement("span", { key: x, className: "whitespace-nowrap rounded py-2 text-[12px] hover:bg-black/5" }, x))))));
}
function Chip({ label, text, dark }) {
    return (React.createElement("span", { className: `inline-flex items-center gap-2 rounded-xl border px-3 py-2 ${dark ? "border-transparent bg-[#1B1B1B] text-white" : "border-black/10 bg-white"}` },
        React.createElement("span", { className: `text-[10px] uppercase tracking-widest ${dark ? "text-white/50" : "text-black/40"}` }, label),
        React.createElement("span", { className: "font-medium" }, text)));
}
function SectionHead({ title, sub, right }) {
    return (React.createElement("div", { className: "flex items-end justify-between gap-4" },
        React.createElement("div", null,
            React.createElement("h2", { className: `${H} text-4xl md:text-5xl` }, title),
            React.createElement("p", { className: "mt-2 text-black/50" }, sub)),
        right));
}
function NavTab({ on, onClick, children }) {
    return (React.createElement("button", { onClick: onClick, className: `text-[15px] ${on ? "font-semibold text-black" : "text-black/50 hover:text-black"}` }, children));
}
const idle = () => ({ listen: { status: "idle" }, think: { status: "idle" }, target: { status: "idle" }, create: { status: "idle" }, meme: { status: "idle" } });
const doneFrom = (k) => Object.fromEntries(STAGES.map((s) => [s.id, { status: "done", source: k.demo.toLowerCase(), detail: k.demo }]));

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(Wedge));})();