# 02 — Content, privacy and ethical review

## Content inventory

All texts are stored once in `src/js/i18n.js` (keys for `kk`, `ru`, `en`); the Kazakh text is also written in `src/index.html` so the page is readable without JavaScript.

| Section (`data-section`) | Content | kk | ru | en | Source / author | Reviewed by me |
|---|---|---|---|---|---|---|
| intro | Name, nickname, one-sentence intro, photo | ✓ | ✓ | ✓ | My own facts; wording drafted by Claude Code | ✓ |
| education | KBTU, School of IT and Engineering, major, year, lyceum | ✓ | ✓ | ✓ | My own facts | ✓ |
| subjects | 4 completed subjects with one-line descriptions | ✓ | ✓ | ✓ | My own facts | ✓ |
| activities | Cooking, FTC robotics team, university hackathons | ✓ | ✓ | ✓ | My own facts | ✓ |
| projects | Wernher, PulseGym (with my role) | ✓ | ✓ | ✓ | My GitHub / public repositories | ✓ |
| plans | Future plans | ✓ | ✓ | ✓ | My own facts | ✓ |
| contact | Email, GitHub, contact form labels and validation messages | ✓ | ✓ | ✓ | My own facts | ✓ |
| privacy | Privacy statement | ✓ | ✓ | ✓ | Written for this site | ✓ |
| — | Navigation, buttons, skip link, page title, meta description, alt texts, aria-labels, 404 page | ✓ | ✓ | ✓ | Drafted by Claude Code, reviewed by me | ✓ |

### External items (source and owner)

| Item | File | Source | Owner | License / permission |
|---|---|---|---|---|
| Personal photo | `src/assets/img/me.jpg` | My own photo; cropped to 800×1000, metadata (EXIF/GPS) removed | Me (photographer: TODO — me / a friend) | Published with my consent; photographer agreed: TODO |
| Inter font (Regular, Bold) | `src/assets/fonts/*.woff2` | https://github.com/rsms/inter | The Inter Project Authors | SIL Open Font License 1.1 (`OFL.txt`) |
| Tailwind CSS (compiled output) | `src/css/styles.css` | https://tailwindcss.com | Tailwind Labs | MIT |
| Menu icon and arrows | inline SVG / text in `index.html` | Written for this site | Me | — |
| Links to Wernher | link only | https://github.com/Batyrzhan-Orunbay/Wernher | Me | My public repository |
| Link to PulseGym | link only | https://github.com/Syrym275/GymBookingSystem | Repository owner Syrym275 | Public repository; owner agreed to the link: TODO |

No other images, icons, certificates or third-party components are used.

## Classification of personal details

| Detail | Classification | Where |
|---|---|---|
| Full name, nickname "Batya" | Public | Site |
| Photo | Public (with my consent; bystanders in the background are small and not identifiable) | Site |
| University, school, major, year of study | Public | Site |
| Previous high school and town | Public | Site |
| Completed subjects, hobbies, activities, projects, plans | Public | Site |
| Email address | Public (chosen contact method) | Site |
| GitHub profile | Public | Site |
| Student ID | Public in the repository name and submission only (required by the course); not shown on the site | Repository |
| That I run a small business | Public (one general statement) | Site |
| Business name, type, income, clients | Omitted | — |
| Phone number, home address | Omitted | — |
| Date of birth, IIN, passport or ID numbers | Omitted | — |
| Grades / GPA, transcripts, certificates, documents | Omitted | — |
| Photo metadata (GPS location, device) | Omitted (stripped from the file) | — |
| Hackathon names and results | Omitted (not verified, so not claimed) | — |
| Hosting, GitHub and email passwords | Private — never written in any file | — |

**Other people:** the site names no other person. The PulseGym link shows the repository owner's GitHub username; permission for this link: TODO (ask the owner, or remove the link). People in the background of the photo are not identifiable.

## Privacy and ethical risk assessment

| Risk | Example | Mitigation | Remaining risk |
|---|---|---|---|
| Oversharing | Location in photo metadata, phone number, home city details | Classification above; EXIF removed; only town of the school shown | Low |
| Copyright | Copying a template, a font or an image without a license | Original design; only Inter (OFL) and Tailwind (MIT), listed in `LICENSES.md` | Low |
| False claims | AI adds prizes, years or skills I do not have; overstating my role in a team project | Prompt forbids invented facts; every text reviewed; PulseGym marked "collaborator, not owner"; hackathon results not claimed | Low |
| Bias in generated text | AI translations with gendered or unnatural wording; promotional tone | Translations reviewed by me; neutral wording; no superlatives | Medium (I am not a professional translator) |
| Account security | Hosting or GitHub account taken over and the site defaced | Strong unique passwords, 2FA on GitHub and email, credentials never in the repository | Low |
| Spam | Public email address collected by bots | Accepted: I use an address I can filter; the form does not store data | Medium (accepted) |

## Contact method

Visitors contact me by email or through the contact form. The form validates input in the browser and then opens the visitor's own email app with the message filled in (`mailto:`). Nothing is sent to a server or stored, and no phone number or address is published. GitHub is the second, professional contact link.
