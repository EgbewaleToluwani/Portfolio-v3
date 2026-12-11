const PROJECTS = [
    {
        id: "hard-rock-landscape-redesign",
        image: "../../assets/img/hardrock.png",
        name: "Hard Rock Landscape Redesign",
        category: "webdev",
        tagline: "A local landscaper's website, rebuilt around the stone.",
        description: "An unofficial redesign concept for a Wisconsin landscaping and hardscaping company, built as a portfolio piece in plain HTML, CSS and JavaScript with no frameworks. Concept only, not the company's live site.",
        tags: [
            "javascript", "css", "responsive", "animation"
        ],
        link: {
            demo: "https://hardrock-landscape-pitch.vercel.app/",
            blog: "https://egbewaletoluwani-portfolio.vercel.app/post.html?slug=hard-rock-landscape-redesign-concept"
        }
    },

    {
        id: "phishing-simulation-lab",
        image: "../../assets/img/gophish.png",
        name: "Phishing Simulation Lab",
        category: "cyber",
        tagline: "Build the lure. Track every click. Map the gaps.",
        description: "A class project that built a mock phishing scenario from scratch and ran it end to end in an isolated local environment. GoPhish handled the campaign, email template, landing page and tracking, while MailHog caught the outgoing mail locally, so no real email was sent and all data was fake. The GoPhish dashboard recorded each stage: delivery, open, click and captured credentials.",
        tags: [
            "gophish", "mailhog", "phishing", "security"
        ],
        link: {
            blog: "https://egbewaletoluwani-portfolio.vercel.app/post.html?slug=gophish-phishing-simulation-lab"
        }
    },

    {
        id: "clatter",
        image: "../../assets/img/clatter2.png",
        name: "Clatter",
        category: "webdev",
        tagline: "Your loudest chat deserves its own app.",
        description: "A group chat web app built in about a week — my first project with real authentication, persistent state, and a live database instead of a static site. Handles email/password and Google sign-in via Firebase Auth,  and real-time group messaging backed by Firestore, secured with custom Firestore security rules I wrote and later audited for access control flaws. Proof of concept only.",
        tags: [
            "javascript", "firebase", "webapp", "auth"
        ],
        link: {
            demo: "https://augustfire26-8463d.web.app/",
            github: "https://github.com/EgbewaleToluwani/Clatter",
            blog: "https://egbewaletoluwani-portfolio.vercel.app/post.html?slug=clatter-launch-web-dev-and-security-showcase"
        }
    },

    {
        id: "domain-exposure-audit",
        image: "../../assets/img/dae.png",
        name: "Domain Exposure Audit",
        category: "cyber",
        tagline: "See your domain the way an attacker would — before they do.",
        description: "A CLI tool that generates a defensive exposure report for any domain, pulling publicly available information an attacker would gather before a phishing campaign — certificate transparency logs, WHOIS contact exposure, and breach history — so the owner can close those gaps first.",
        tags: [
            "bash", "cli", "security", "osint"
        ],
        link: {
            demo: "",
            github: "https://github.com/EgbewaleToluwani/Kali/tree/main/Domain%20Exposure%20Audit",
            blog: "https://egbewaletoluwani-portfolio.vercel.app/post.html?slug=domain-exposure-audit-bash-tool"
        }
    },

    {
        id: "dalians-cafe",
        image: "../../assets/img/dalians.png",
        name: "Dalian's Cafe",
        category: "webdev",
        tagline: "An unsolicited redesign of a Downtown LA coffee shop.",
        description: "A full unsolicited redesign of Dalian's Cafe — a European-inspired coffee shop in Downtown Los Angeles. Focused on translating the shop's in-person warmth into a considered digital identity. Concept only, not the company's live site.",
        tags: [
            "html", "css", "responsive", "ui-design"
        ],
        link: {
            demo: "http://dalians-cafe.vercel.app/",
            github: "https://github.com/EgbewaleToluwani/Dalians-Cafe"
        }
    },

    {
        id: "kohi-coffee-brand",
        image: "../../assets/img/kohi.png",
        name: "Kōhī Coffee Brand",
        category: "webdev",
        tagline: "A full brand identity for a fictional specialty coffee house.",
        description: "Full specialty coffee brand website for a fictional coffee store — built to explore how far a brand's visual identity can carry a purely fictional product.",
        tags: [
            "html", "css", "responsive", "ui-design", "branding"
        ],
        link: {
            demo: "https://kohi-nine.vercel.app/kohi.html",
            github: "https://github.com/EgbewaleToluwani/Kohi"
        }
    },

    {
        id: "portfolio-website",
        image: "../../assets/img/portfolio.png",
        name: "Portfolio Website",
        category: "webdev",
        tagline: "This site. Two personas, one build.",
        description: "This site. A dual-mode, interactive portfolio built to be explored rather than scrolled — bold Studio/Ops duality, an animated mode transition, and real interaction instead of a static resume in disguise.",
        tags: [
            "html", "css", "javascript", "ui-design", "responsive"
        ],
        link: {
            demo: "http://egbewaletoluwani-portfolio.vercel.app/",
            github: "https://github.com/EgbewaleToluwani/Portfolio-v3"
        }
    },

    {
        id: "the-place-collective",
        image: "../../assets/img/landing.png",
        name: "The Place Collective: Landing Page Recreation",
        category: "webdev",
        tagline: "Layout discipline, stripped of decoration.",
        description: "A front-end recreation of The Place Collective's landing page, built from the live site as a design reference. I focused on matching the layout and typography, responsive behavior down to 375px, and the loading and scroll interactions. Unofficial and not affiliated with the original; all content belongs to its owners.",
        tags: [
            "html", "css", "responsive", "recreation"
        ],
        link:  {
            demo: "http://theplacecollective.vercel.app/",
            github: "https://github.com/EgbewaleToluwani/The-Place-Collective"
        }
    },

    {
        id: "file-encryption-tool",
        image: "../../assets/img/compress.png",
        name: "File Encryption Tool",
        category: "cyber",
        tagline: "Compression in different formats, no GUI required.",
        description: "A CLI compression tool, built entirely in Bash, which supports gzip, bzip2, tar, and zip.",
        tags: [
            "bash", "cli", "security"
        ],
        link: {
            demo: "",
            github: "https://github.com/EgbewaleToluwani/Kali/tree/main"
        }
    },

    {
        id: "file-decompressor",
        image: "../../assets/img/compress.png",
        name: "File Decompressor",
        category: "cyber",
        tagline: "The encryption tool's counterpart — format-agnostic, on purpose.",
        description: "Follow-up to the encryption tool, using format-agnostic decompression to detect and extract archives without the user needing to know the format in advance.",
        tags: [
            "bash", "cli", "security"
        ],
        link: {
            demo: "",
            github: "https://github.com/EgbewaleToluwani/Kali/tree/main"
        }
    },

    {
        id: "kali-vm-environment",
        image: "../../assets/img/kali.png",
        name: "Kali Linux VM Environment",
        category: "others",
        tagline: "A hands-on lab, built and troubleshot from scratch.",
        description: "Configured and troubleshot a Kali Linux virtual machine environment for hands-on security practice.",
        tags: [
            "kali-linux", "vmware", "lab-environment"
        ],
        link: {

        }
    }
]

window.PROJECTS = PROJECTS;