/**
 * Anjali's Core — Single Editable Data & Asset Configuration
 * -------------------------------------------------------------------------
 * Update this file once a month with fresh Instagram Insights, or drop real
 * .mp4 files into `assets/videos/` matching the paths below.
 * No HTML or CSS edits are required for monthly metric refreshes.
 */

window.ANJALI_SITE_DATA = {
  profile: {
    name: "Anjali",
    brandTitle: "Anjali's Core",
    handle: "@anjalis_core",
    instagramUrl: "https://www.instagram.com/anjalis_core/",
    youtubeHandle: "@LEESWAY0",
    youtubeUrl: "https://www.youtube.com/@LEESWAY0",
    email: "anjali.core@outlook.com",
    locationLabel: "India-based",
    auditPeriod: "11 Nov – 10 Dec 2026",
    accountStatus: "100% Green (5/5 IG checks)",
    turnaround: "5–7 day turnaround"
  },

  /**
   * Drop local .mp4 clips into assets/videos/ when recorded.
   * While a file is not present yet, the site automatically renders its
   * poster frame and opens the interactive Hinglish script & hook preview.
   */
  videos: {
    heroCollage: {
      src: "assets/videos/hero-collage.mp4",
      poster: "assets/plates/hero-collage-media.png"
    },
    pitch30s: {
      src: "assets/videos/pitch-30s.mp4",
      poster: "assets/plates/pitch-card-video-full.png",
      duration: "0:30",
      beats: [
        { time: "0:00 – 0:04", label: "Visual Hook", line: "3,593 followers. 2.65 million views in 30 days — zero bought reach." },
        { time: "0:04 – 0:18", label: "Format Proof", line: "I blend Hinglish storytimes with everyday GRWM & skincare hooks so products feel lived-in, never forced." },
        { time: "0:18 – 0:30", label: "Brand CTA", line: "Paid integrations, 3-hook UGC ad packs, or aligned barter. Pitch me a brief below in 20 seconds." }
      ]
    }
  },

  /**
   * Verified 30-day & 90-day Instagram Professional Dashboard metrics
   * Source: Instagram Insights export (11 Nov – 10 Dec 2026)
   */
  insights: {
    periods: {
      "30d": {
        label: "Last 30 Days",
        window: "11 Nov – 10 Dec 2026",
        views: 2649040,
        viewsDisplay: "2.65M",
        uniqueViewers: 885882,
        uniqueViewersDisplay: "885.8K",
        nonFollowerShare: 97.3,
        followerShare: 2.7,
        interactions: 288757,
        interactionsDisplay: "288.7K",
        profileVisits: 102256,
        profileVisitsDisplay: "102.2K",
        followers: 3593,
        followersDisplay: "3,593",
        followerGrowthPct: "+61.2%",
        netFollows: "+1,364",
        peakDayViews: "647K",
        peakDayFollows: "+376",
        sharedItems: 186,
        bioTaps: 410,
        reelsMixShare: "98%",
        reelsNote: "Reels drove 2.6M views & 287K interactions (Stories 28K, Posts 14.4K)"
      },
      "90d": {
        label: "Last 90 Days",
        window: "12 Sept – 10 Dec 2026",
        views: 3749779,
        viewsDisplay: "3.75M",
        uniqueViewers: 1553043,
        uniqueViewersDisplay: "1.55M",
        nonFollowerShare: 96.4,
        followerShare: 3.6,
        interactions: 432324,
        interactionsDisplay: "432.3K",
        profileVisits: 109729,
        profileVisitsDisplay: "109.7K",
        followers: 3593,
        followersDisplay: "3,593",
        followerGrowthPct: "+67.7%",
        netFollows: "+1,451",
        peakDayViews: "647K",
        peakDayFollows: "+376",
        sharedItems: 186,
        bioTaps: 410,
        reelsMixShare: "96%",
        reelsNote: "Sustained 3-month velocity: 3.75M views & 1.55M unique accounts reached"
      }
    },

    demographics: {
      gender: [
        { label: "Women", pct: 72.5, note: "Primary beauty, skincare & fashion decision-makers" },
        { label: "Men", pct: 27.5, note: "Gifting, casual lifestyle & pop-culture viewers" }
      ],
      ages: [
        { range: "18–24", pct: 40.5, core: true },
        { range: "25–34", pct: 22.7, core: true },
        { range: "13–17", pct: 15.6, core: false },
        { range: "35–44", pct: 13.7, core: false },
        { range: "45+", pct: 7.6, core: false }
      ],
      countries: [
        { name: "India", pct: 80.9 },
        { name: "Pakistan", pct: 9.9 },
        { name: "Bangladesh", pct: 1.7 },
        { name: "United States", pct: 1.0 },
        { name: "Nepal", pct: 0.9 }
      ]
    },

    topReels: [
      {
        title: "Storytimeeee (Narrative Hook)",
        views: 410000,
        viewsLabel: "410K",
        format: "Storytime",
        detail: "+570 new follows from one organic reel"
      },
      {
        title: "Pinned Behind-the-Scenes Reel",
        views: 226137,
        viewsLabel: "226K",
        format: "BTS / Aesthetic",
        detail: "49.2K likes (21.8%) · 10.3K shares · 8.2K saves · 16s avg watch"
      },
      {
        title: "True Beauty Drama Glow-Up",
        views: 140000,
        viewsLabel: "140K",
        format: "Makeup & Pop Culture",
        detail: "Seamless skincare-to-glam transition integration"
      },
      {
        title: "Hostel & Everyday Storytime",
        views: 130000,
        viewsLabel: "130K",
        format: "Storytime",
        detail: "High-completion Hinglish voiceover pacing"
      },
      {
        title: "Real-Talk POV Mini-Episode",
        views: 110000,
        viewsLabel: "110K",
        format: "Lifestyle",
        detail: "186+ organic reshares driving cold discovery"
      }
    ]
  },

  /**
   * Filterable "What I Do" / Format Lab Showcase
   * Categories align to top-level highlight bubbles: grwm | storytime | lifestyle | youtube
   */
  formatCards: [
    {
      id: "fmt-grwm",
      category: "grwm",
      categoryLabel: "GRWM & Skincare",
      title: "Morning Routine + Lip/Skin Prep",
      deliverableTag: "Organic Reel + Story Frame",
      outcome: "140K Reel Benchmark",
      duration: "0:24",
      hook03s: "\"Three steps before stepping out in humidity — zero white cast, zero stickiness.\"",
      whyItWorks: "Close-mic ASMR texture shots hold eye gaze while daylight swatches prove shade & finish honestly.",
      bestFor: "Serums, SPF, tinted lip oils, haircare & apparel",
      poster: "assets/plates/bubble-grwm.png",
      videoSrc: "assets/videos/reel-grwm.mp4"
    },
    {
      id: "fmt-storytime",
      category: "storytime",
      categoryLabel: "Hinglish Storytimes",
      title: "Story-Infused Native Brand Integration",
      deliverableTag: "410K Peak Format",
      outcome: "410K Views · +570 Follows",
      duration: "0:28",
      hook03s: "\"Wait until you hear what actually happened — while I fix this one travel staple first.\"",
      whyItWorks: "Narrative curiosity keeps viewers watching past second 15 instead of swiping away on frame 1 of a product demo.",
      bestFor: "Snacks, beverages, personal care, campus essentials & apps",
      poster: "assets/plates/bubble-storytime.png",
      videoSrc: "assets/videos/reel-storytime.mp4"
    },
    {
      id: "fmt-lifestyle",
      category: "lifestyle",
      categoryLabel: "Aesthetic Mini-Vlogs",
      title: "20-Second Life Lesson / Cafe & Desk POV",
      deliverableTag: "10.3K Shares Benchmark",
      outcome: "226K Views · 21.8% Likes",
      duration: "0:20",
      hook03s: "\"Tiny daily reset when the week feels chaotic — step one is already on my desk.\"",
      whyItWorks: "Warm color grading and quiet aspiration generate high Saves (8.2K) and Shares (10.3K), signaling the algorithm to push cold reach.",
      bestFor: "Beverages, lifestyle accessories, stationery, reading & wellness",
      poster: "assets/plates/bubble-lifestyle.png",
      videoSrc: "assets/videos/reel-lifestyle.mp4"
    },
    {
      id: "fmt-ugc-pack",
      category: "grwm",
      categoryLabel: "Pure UGC Ad Pack",
      title: "3-Hook Performance Ad Matrix",
      deliverableTag: "Meta Ads & Raw B-Roll",
      outcome: "Ready for Paid Whitelisting",
      duration: "0:22",
      hook03s: "Hook A (Problem) · Hook B (Texture Reveal) · Hook C (Hinglish Reaction) paired with 1 core body.",
      whyItWorks: "Media buyers can test three 0–3s scroll stoppers against one validated product storyline to drop CPA fast.",
      bestFor: "D2C performance teams scaling Meta & Instagram Ads",
      poster: "assets/plates/hero-mini-video-pip.png",
      videoSrc: "assets/videos/reel-ugc-pack.mp4"
    },
    {
      id: "fmt-series",
      category: "storytime",
      categoryLabel: "Multi-Part Mini-Series",
      title: "Serialized Cliffhanger Placement",
      deliverableTag: "High Return-Viewer Loop",
      outcome: "13K–23K Consistent Baseline",
      duration: "0:26",
      hook03s: "\"Part 2 of why everyone asked about this look — and the detail I missed yesterday.\"",
      whyItWorks: "Recurring serialized arcs bring audiences back to profile visits (102.2K/mo) rather than one-off impressions.",
      bestFor: "Routine-based skincare cycles, jewelry drops & multi-SKU launches",
      poster: "assets/plates/pitch-card-video-full.png",
      videoSrc: "assets/videos/reel-series.mp4"
    },
    {
      id: "fmt-youtube",
      category: "youtube",
      categoryLabel: "YouTube (@LEESWAY0)",
      title: "Long-Form Haul / GRWM & Shorts Mirror",
      deliverableTag: "Secondary Cross-Platform",
      outcome: "Day-in-the-Life + Shorts",
      duration: "0:45 / 6:00",
      hook03s: "\"Testing the full routine from 8 AM commute to midnight wind-down on camera.\"",
      whyItWorks: "Instagram carries cold viral velocity; @LEESWAY0 adds unhurried try-on context and evergreen search shelf life.",
      bestFor: "Bundled brand add-ons, deeper unboxings & seasonal routines",
      poster: "assets/plates/hero-collage-media.png",
      videoSrc: "assets/videos/reel-youtube.mp4"
    }
  ],

  /**
   * Collaboration Tiers (Flexible pricing: both Paid & Aligned Barter, no public rate sheet)
   */
  collaborationFormats: [
    {
      id: "paid-organic",
      badge: "Most Booked · Paid",
      title: "Organic Integrated Reel + Stories",
      summary: "Native Hinglish Reel crafted around your SKU's hero benefit, plus 2–3 follow-up Story frames with brand tag & link sticker.",
      points: [
        "Concept, hook script & shot list approved before filming",
        "100% daylight, close-mic audio & natural texture B-roll",
        "Optional Spark / Partnership Ad code & ASCI #Ad compliance"
      ]
    },
    {
      id: "ugc-ad-pack",
      badge: "Performance · Paid",
      title: "Pure UGC 3-Hook Ad Pack",
      summary: "Delivered directly for your brand ad account without posting on @anjalis_core — engineered for Meta/IG media buyers.",
      points: [
        "1 core problem-to-solution body + 3 distinct 0–3s visual hooks",
        "Clean 9:16 1080p MP4 + ungraded raw B-roll clips included",
        "Optional paid usage / whitelisting extensions & rapid 5–7 day delivery"
      ]
    },
    {
      id: "aligned-barter",
      badge: "Selective · Barter / Seeding",
      title: "Aligned Barter & Gifted Reviews",
      summary: "Open to thoughtfully aligned product seeding across skincare, lip care, cozy fashion, cafe snacks & campus/reading apps.",
      points: [
        "Accepted when SKU matches @anjalis_core daily aesthetic cleanly",
        "Guaranteed honest storytelling slot or unboxing Story integration",
        "YouTube @LEESWAY0 cross-feature available as a bundled add-on"
      ]
    }
  ],

  briefOptions: {
    categories: ["Skincare & Beauty", "Fashion & Jewelry", "Snacks & Beverages", "Apps & Lifestyle"],
    formats: ["Organic Reel + Stories", "Pure UGC 3-Hook Pack", "Storytime Integration", "YouTube + IG Bundle"],
    models: ["Paid Collaboration", "Aligned Barter / Seeding", "Open to Discuss"]
  }
};
