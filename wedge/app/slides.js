(()=>{const {useState,useEffect}=React;
"use client";
const Y = "#FFD23F";
const INK = "#16171B";
const CREAM = "#F5F2EB";
const H = "[font-family:var(--font-display)] font-bold tracking-tight";
function Label({ children }) {
    return React.createElement("div", { className: "text-sm font-bold uppercase tracking-[0.2em]" }, children);
}
function S1() {
    return (React.createElement("div", { className: "grid h-full grid-cols-2 items-center gap-16 px-24", style: { background: INK, color: CREAM } },
        React.createElement("div", null,
            React.createElement("div", { className: "mb-16 flex items-center gap-3 font-semibold" },
                React.createElement("span", { className: "h-4 w-4", style: { background: Y } }),
                "MemeMail"),
            React.createElement("h1", { className: `${H} text-7xl leading-[1.05]` }, "Cold emails get deleted. Memes get forwarded."),
            React.createElement("p", { className: "mt-8 text-2xl text-white/70" }, "An outbound agent that finds what people hate about your competitor, then pitches them with a meme about it.")),
        React.createElement("div", { className: "space-y-4 text-2xl" },
            ["Quick question about your Q1 goals", "Following up on my last email", "Unlock 10x pipeline with AI"].map((s) => (React.createElement("div", { key: s, className: "border border-white/15 px-6 py-5 text-white/50" }, s))),
            React.createElement("div", { className: "border-2 px-6 py-5", style: { borderColor: Y } },
                React.createElement("div", { className: "font-semibold" }, "\u201CYour setup took 6 weeks. Ours takes an afternoon.\u201D \uD83D\uDE05"),
                React.createElement("div", { className: "mt-1 text-lg font-semibold", style: { color: Y } }, "\u2190 the one they open")))));
}
function S2() {
    const steps = [
        ["01", "Listen", "Scans reviews and Reddit for complaints about your competitor.", "Glasser data"],
        ["02", "Find", "Matches each complaint to a company and the right person.", "Glasser enrichment"],
        ["03", "Meme it", "Makes a meme about that exact pain, plus a 3-line email.", "Runware + Claude"],
        ["04", "You approve", "Drafts land in an outbox. You send, edit or skip.", "Human in the loop"],
    ];
    return (React.createElement("div", { className: "flex h-full flex-col justify-center px-24", style: { background: CREAM, color: INK } },
        React.createElement(Label, null, "How the agent works"),
        React.createElement("h2", { className: `${H} mt-4 text-6xl` }, "From bad review to meme in their inbox."),
        React.createElement("div", { className: "mt-14 grid grid-cols-4 gap-5" }, steps.map(([n, t, d, by], i) => (React.createElement("div", { key: n, className: "border-2 border-black p-7", style: { background: i === 2 ? Y : "#FBFAF7" } },
            React.createElement("div", { className: `${H} text-5xl` }, n),
            React.createElement("div", { className: "mt-4 text-3xl font-bold" }, t),
            React.createElement("p", { className: "mt-3 text-xl text-black/70" }, d),
            React.createElement("div", { className: "mt-4 font-bold" }, by))))),
        React.createElement("div", { className: "mt-14 border-t-2 border-black pt-6 text-2xl" },
            React.createElement("b", null, "One rule:"),
            " every email cites a real complaint the agent found. No real complaint, no email.")));
}
function S3() {
    return (React.createElement("div", { className: "flex h-full flex-col justify-center px-24", style: { background: CREAM, color: INK } },
        React.createElement(Label, null, "What lands in the inbox"),
        React.createElement("h2", { className: `${H} mt-4 text-6xl` }, "Specific enough to be relevant. Funny enough to be opened."),
        React.createElement("div", { className: "mt-14 grid grid-cols-2 gap-16" },
            React.createElement("div", { className: "border-2 border-black bg-[#FBFAF7]" },
                React.createElement("div", { className: "border-b-2 border-black p-5 text-lg" },
                    "To: Head of Ops, [Company]",
                    React.createElement("br", null),
                    React.createElement("b", null, "Subject: saw your review \uD83D\uDC40")),
                React.createElement("div", { className: "grid grid-cols-2" },
                    React.createElement("div", { className: "border-r-2 border-black bg-[#E5E0D5] p-6" },
                        React.createElement("div", { className: "font-bold uppercase tracking-widest" }, "Their tool"),
                        React.createElement("div", { className: `${H} mt-2 text-4xl` }, "6-week onboarding")),
                    React.createElement("div", { className: "p-6", style: { background: Y } },
                        React.createElement("div", { className: "font-bold uppercase tracking-widest" }, "Us"),
                        React.createElement("div", { className: `${H} mt-2 text-4xl` }, "Live by lunch"))),
                React.createElement("div", { className: "border-t-2 border-black p-5 text-xl" }, "You mentioned setup dragged on for weeks. We fixed exactly that. Worth a 15-minute look?")),
            React.createElement("div", { className: "space-y-8" },
                React.createElement("div", null,
                    React.createElement("div", { className: "text-3xl font-bold" }, "Real pain, not guesses"),
                    React.createElement("p", { className: "mt-2 text-xl text-black/70" }, "Each email starts from a complaint the prospect actually made.")),
                React.createElement("div", null,
                    React.createElement("div", { className: "text-3xl font-bold" }, "Built to be remembered"),
                    React.createElement("p", { className: "mt-2 text-xl text-black/70" }, "A meme stands out in an inbox full of look-alike AI emails.")),
                React.createElement("div", { className: "p-6 text-xl", style: { background: INK, color: CREAM } },
                    React.createElement("b", { style: { color: Y } }, "Who pays:"),
                    " SDR teams and founders doing competitive outbound. [$__] per campaign.")))));
}
function S4() {
    const rows = [
        ["Glasser", "/wedge/app/logos/glasser.svg", [
                "Reddit search: 2 queries per competitor, about $0.002 each. 44 posts pulled for fal.ai.",
                "Role finder: the CTO or Head of Engineering at each account domain. $0.05, charged only when found.",
                "Email finder: verified work emails. $0.025, charged only when found.",
            ]],
        ["Claude", "", [
                "Filters noise and groups complaints into scored pains (volume, severity, recency).",
                "Defines the ICP, then writes a 3-line email per buyer.",
                "Every quote is checked word for word against its source post.",
            ]],
        ["Runware", "/wedge/app/logos/runware.svg", [
                "Image inference (runware:100@1): meme art at 1024×1024 and ads at 1280×640.",
                "8 images for the fal.ai demo cost about $0.02.",
                "One API call per batch, results matched back by task ID.",
            ]],
    ];
    return (React.createElement("div", { className: "flex h-full flex-col justify-center px-24", style: { background: CREAM, color: INK } },
        React.createElement(Label, null, "Under the hood"),
        React.createElement("h2", { className: `${H} mt-4 text-6xl` }, "How each sponsor powers the agent."),
        React.createElement("div", { className: "mt-12 grid grid-cols-3 gap-5" }, rows.map(([name, logo, lines], i) => (React.createElement("div", { key: name, className: "border-2 border-black p-7", style: { background: i === 2 ? Y : "#FBFAF7" } },
            React.createElement("div", { className: "flex items-center gap-3 text-3xl font-bold" },
                logo ? React.createElement("img", { src: logo, alt: "", className: "h-8 w-8" }) : React.createElement("span", { className: "text-[#D97757]" }, "\u2733"),
                name),
            React.createElement("ul", { className: "mt-5 space-y-3 text-lg text-black/75" }, lines.map((l) => React.createElement("li", { key: l },
                "\u2022 ",
                l))))))),
        React.createElement("div", { className: "mt-10 text-xl text-black/60" }, "Live demo: enter a competitor domain, watch the 5 steps run, open a meme email.")));
}
const SLIDES = [S1, S2, S3, S4];
function Slides() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const k = (e) => {
            if (["ArrowRight", " ", "PageDown"].includes(e.key))
                setI((x) => Math.min(x + 1, SLIDES.length - 1));
            if (["ArrowLeft", "PageUp"].includes(e.key))
                setI((x) => Math.max(x - 1, 0));
            if (e.key === "Escape")
                window.location.href = "/wedge/app/";
        };
        window.addEventListener("keydown", k);
        return () => window.removeEventListener("keydown", k);
    }, []);
    const Slide = SLIDES[i];
    return (React.createElement("div", { className: "fixed inset-0 select-none", onClick: () => setI((x) => (x + 1) % SLIDES.length) },
        React.createElement(Slide, null),
        React.createElement("div", { className: "absolute bottom-5 right-8 flex items-center gap-4 text-sm opacity-50", style: { color: i === 0 ? CREAM : INK }, onClick: (e) => e.stopPropagation() },
            React.createElement("span", null,
                i + 1,
                " / ",
                SLIDES.length),
            React.createElement("button", { onClick: () => document.documentElement.requestFullscreen?.() }, "Full screen"),
            React.createElement("a", { href: "/wedge/app/" }, "Exit"))));
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(Slides));})();