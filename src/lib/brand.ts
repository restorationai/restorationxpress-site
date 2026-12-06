// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "restorationxpress",
  displayName: "RestorationXpress ",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Restoration Xpress",
  shortName: "RestorationXpress",
  legalName: "RestorationXpress ",
  domain: "restorationxpress.com",
  canonicalUrl: "https://restorationxpress.com",
  phone: "(954) 964-6471",
  phoneRaw: "+19549646471",
  // Sitewide call-tracking display number (DNI — see BaseLayout).
  // Schema/NAP keep the canonical number above.
  trackingPhone: "(954) 932-5420",
  trackingPhoneRaw: "+19549325420",
  email: "issac@restorationxpress.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2011",
  primaryCity: "Davie",
  primaryState: "FL",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Davie, FL & Broward County",
  serviceRegionDetail: "Plantation, Hollywood, Pembroke Pines, Fort Lauderdale, Sunrise, Miramar, Weston",
  streetAddress: "4700 SW 51 ST SUIT 205 DAVIE FL33314 ",
  postalCode: "33314",
  lat: "26.0628665",
  lng: "-80.2331038",
  placeId: "",
  googleCid: "",
  imagesBase: "https://images.restorationxpress.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-YMWBHG8Y4F",
  clarityProjectId: "zmcjg2hrpk",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["1057"] as string[],
  licenseAuthority: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: [] as string[],
  trustBadges: ["Licensed & Insured", "24/7 Emergency Response", "Serving Broward, Palm Beach & Miami-Dade Since 2011", "Insurance Billing Accepted"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipM6H2n34Uf_dWUSU8Ia3zUIugjJVotp-1Zj52U4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipOi4VBKaXYL9TYoi4fSxhXYWLIiImwL5Xp7at3N.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipMKUFAx5TmZf2atwu0hbgOlpiv5cRH9nuEeoSQf.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNJ2kPx8NMqJMpmKFSIFuc2El5gxSRZyg9qitvD.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipM26ytIo8qNcST5_Lfuj_bK7Z-kwCWfysM-7ilm.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipOtAMfwCgHK6U1USCMg2nGq7MlemnJgybAbxYxb.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNlQ5qQCpu7Y--bzrar8h5shcJQjuojKWZTua4b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/r1794877810_gbp-AF1QipPqpCyEmc-37OFISY4V6qNmhjJ9gjE15wIB1Loy.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNnQfT0mJMBe2KxavuJBzqeG_nyicqJfelfCS50.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNr5IKuxH86-vFzEr7N95MtO8dC-MyJfuF5S44p.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNIBCPlpiu8piyOjAcO7WorFux-UXUjx-zuFYeo.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNSxYp6Rn5-XFNvodVvn25rZD5oj3G5fqHNqOaM.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipN5TFqIXTi_t3UOYLPqRyOSPCUbNPETJEeh8vrZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipPiH5Q7wtGRAFA2vR-gRyjZTA6H2dSu8MUMH9Ps.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipMe_WSF3Ei0JHAQG-tG6zj8VsQOS5z3FnzLpDfM.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipO1LH67T0NgKztorKxd_HMrAK3ffQc3l1BB-74T.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipMGlZ_NDSYlmZB_n8kpsErwNzeu9RFWiEweldoB.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNrpRkGuaSdCQ6MGULLQjb28YKEadez5v4aB0E4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipOYQJTf9mMOV1wsHiVB-gksxuieYuNI204d-mmZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNXK9eNaK7hUz1J5LZtclV-BiVN2xSzr8_ejdg3.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipOzuVgTHMer0sE71_uEpdc4X4daxMMXeuf0gDbw.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipPyw7FPNrm6s_BTBrTokXCeyRKugxfCvgGA32s6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipNMFmghMO2Ur0t8cpDUoUqdJxN2nOGLN6aOjlw-.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1784745317157/job-photos/posted/gbp-AF1QipPZTCjwp1V8RN1ruU2j4yZKY6vBB_kG3MYuNu64.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/restorationxpress/", "https://search.sunbiz.org/Inquiry/CorporationSearch/SearchResults?InquiryType=EntityName&InquiryDirectionType=PreviousRecord&SearchTerm=RESTORATION%20WELL%20LLC&SearchNameOrder=RESTORATIONXPRESSWESTFLORIDA%20L130001451140&ListNameOrder=RESTORATIONWELL%20L180001624880&Detail=FL.DOS.Corporations.Shared.Contracts.FilingRecord", "https://maps.google.com/maps?cid=16857264021556416183", "https://www.homeadvisor.com/rated.RestorationXpressLLC.85203543.html", "https://homeguide.com/fl/davie/water-damage-restoration/restorationxpress-_VgGv-Adz"] as string[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "143",
  gbpReviews: [
    { author: "Milo", rating: 5, text: "Great service from Chris and Shadi!", when: "November 2026" },
    { author: "Pablo", rating: 5, text: "The best of the best!!!! ⭐️ ⭐️ ⭐️ ⭐️ ⭐️", when: "November 2026" },
    { author: "Zion", rating: 5, text: "Restoration Xpress were very professional with removal of the mold in my house, thank you Chris and Shadi", when: "November 2026" },
    { author: "Virginia", rating: 4, text: "Good work, thorough and timely", when: "November 2026" },
    { author: "Blue", rating: 5, text: "If I could use this company to handle all my projects, I would lol. Their customer service and follow through is unmatched. I had concerns of mold, made outreach, and received a free consultation the same day. Jaziel is amazing and so easy to work with, she assisted with coordinating the…", when: "October 2026" },
    { author: "Sharon", rating: 5, text: "Restoration Xpress was incredible!! They were quick to answer my call and arrived promptly to set everything up. Recommended 100%!!!", when: "October 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Davie, FL.",
  ctaLabel: "24/7 Emergency Line",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
