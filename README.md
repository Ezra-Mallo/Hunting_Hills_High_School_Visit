# HuntingHill: Discovery Day live page

```
HuntingHill/
├── index.html   the whole site: 5 screens (Home, Stations, Schedule, Photos, Puzzle), each fits one screen
├── assets/
│   ├── Dec_17/  ON THE DAY: drop photos and videos here (they appear live)
│   └── ...      logos, the Hunting Hills photos and drawn backup pictures
├── build.js     makes the photo list (photos.json) on each upload (don't edit)
├── server.js    only for a Render Web Service (a Static Site ignores it)
├── package.json tells Render how to build and start (don't edit)
└── README.md    this guide
```

## Set up once (about 10 minutes)
1. Make a **private** GitHub repository called `HuntingHill` and upload these files, keeping the `assets/Dec_17` folder (it holds an empty `.gitkeep` file so GitHub keeps it). Add your co-organizers as collaborators.
2. Connect a host. Pick one:
   - **Render Static Site (recommended)**: New → **Static Site** (not Web Service) → pick the repo. Build command `node build.js`, Publish directory `.`
   - **Render Web Service** (if you already made one): Settings → Build command `npm run build`, Start command `npm start`. This uses `server.js`. On Render's free plan a web service falls asleep after about 15 minutes with no visitors and takes up to a minute to wake, so the Static Site is better on the day.
   - **Vercel**: Add New → Project → pick the repo. Framework preset **Other**, Build command `node build.js`, leave Output directory empty (it then uses this folder).
3. Done: every upload to GitHub now updates the live site by itself in about a minute.

Vercel's free plan is meant for personal, non-commercial use. For a college site, Render's free static site, or an account the college already has, is the safer choice.

## On the day: add a photo or video
GitHub (app or browser) → `assets` → `Dec_17` → **Add file → Upload files** → **Commit changes**. About a minute later it is on the site. There is no limit and nothing to edit: add as many as you like, and every one joins both slideshows, on the Home page (the Hunting Hills picture) and on the Photos screen. The Photos screen is a live slideshow: the newest photo jumps on screen with a "New" badge, no refresh needed. Put it on a projector or TV during the visit.

**Name files like this** (every part optional):

`0815_robotics_robot-arm-picks-a-block.jpg`

| Part | Meaning |
|---|---|
| `0815` | time, 08:15 (newest shows first) |
| `robotics` | station: `robotics`, `computing`, `iaet` or `day`. Leave it out for "The day" |
| `robot-arm-picks-a-block` | caption: "Robot arm picks a block" |

A plain camera name such as `IMG_1234.jpg` works too: it goes under "The day" with no caption.

**Tips**
- Videos: short `.mp4` clips under about 20 MB. GitHub's web upload stops at 25 MB per file.
- iPhone: Settings → Camera → Formats → **Most Compatible**, so photos save as JPG (HEIC does not show in browsers).
- To remove a photo: open it on GitHub → ⋯ → Delete file → commit.

## Photos not showing? Check how the site is opened
The page finds the pictures in `assets/Dec_17/` in two ways, so new photos show up within about 20 seconds without editing anything:
1. **Online (Render / Vercel):** `build.js` lists the folder each time you push. Check that the host's **Build command is `node build.js`**; without it, no photos appear online.
2. **On your own computer:** open the folder through a small web server, for example **VS Code → right-click index.html → Open with Live Server**, or run `npx serve .` or `python -m http.server` in the HuntingHill folder and open the address it prints. The page reads the folder listing directly, so you don't need to run build.js.

Double-clicking `index.html` (an address starting with `file://`) does **not** work: browsers block a page from reading a folder that way. The Photos page says so if this happens.

## Home page pictures
**Left, under the writing: Hunting Hills changing picture.** It changes every 4.5 seconds.
- Before the visit it shows `assets/hunting-hills-school.jpg`, `hh-2.jpg`, `hh-3.jpg` and `hh-4.jpg`. Photos 2 to 4 are blue placeholders: replace them with real Hunting Hills photos, using the same file names.
- Once photos are in `assets/Dec_17/`, it shows those instead: the same photos as the Photos page, newest first. Tapping it opens that photo full size.
- To add more slots, add a line to `HH_PICTURES` in `index.html`. To change the timing, edit `HH_EVERY`.

**Right: three Red Deer Polytechnic pictures.** These stay still. Each one tries your own copy first (`assets/home-1.jpg`, `home-2.jpg`, `home-3.jpg`), then the photo on rdpolytech.ca, then a drawn backup.

## Picture puzzle
The **Puzzle** screen turns a picture into a swap puzzle. Tap a piece and then the spot where it goes, or drag it there.
- **Pictures:** the Hunting Hills school photo, four Red Deer Polytechnic pictures, and **every photo in `assets/Dec_17/`**, newest first. New uploads are added to the list on their own; when there are many, the picture list scrolls.
- **Sizes:** 3 × 3 (easy), 4 × 4 (medium) and 5 × 5 (hard). The screen counts moves and time and shows how many pieces are in place. **Peek** shows the whole picture.
- Each device remembers its best score for every picture and size.
- To add a picture, add a line to `PZ_PICTURES` in `index.html`, for example `{ key: 'team', label: 'Our team', srcs: ['assets/team.jpg'] }`. Pictures are cut to a square from the middle, so keep the main subject centred.

## Station pictures (real RDP photos)
The three station cards show real photos from the Red Deer Polytechnic program pages, loaded from rdpolytech.ca:

| Card | Photo | From | Save your own copy as |
|---|---|---|---|
| Robotics | Mechanical Engineering Technology | Mechanical Engineering Technology Diploma page | `assets/robotics.jpg` |
| Computing | Three students on laptops (backup: Computer Programming class) | AI and Data Analytics Diploma page | `assets/computing.jpg` |
| Instrumentation & Automation | Instrumentation and Automation program photo (backup: students in the instrumentation lab) | Instrumentation and Automation Eng Tech Diploma page | `assets/iaet.jpg` |

Each picture tries your own copy in `assets/` first, then the photo on rdpolytech.ca, then a drawn placeholder (`assets/placeholder-*.jpg`). Saving copies (right-click the photo on the program page → Save image as) means the site no longer depends on rdpolytech.ca.

`assets/logo-rdp.png` and `assets/logo-hunting-hills.png` are the cleaned-up logos (transparent background). Use them on light backgrounds only.

## Home screen pictures
The three still Red Deer Polytechnic pictures on the right of the Home page:

| Picture | File | Where it comes from |
|---|---|---|
| Large, top left | `assets/home-1.jpg` | RDP students at the Arts Centre (loads from rdpolytech.ca until you save a copy) |
| Top right | `assets/home-2.jpg` | RDP students in the instrumentation lab (loads from rdpolytech.ca until you save a copy) |
| Bottom | `assets/home-3.jpg` | RDP chemistry lab (loads from rdpolytech.ca until you save a copy) |

To use your own pictures (for example from RDP Connect), upload them with these names. Check with RDP Marketing & Communications first: photos of real students and staff need permission for a public page.

## Change the words
Open `index.html` on GitHub (pencil icon) and edit the text between the tags. Each section is marked with a comment: ABOUT, STATIONS, SCHEDULE, LIVE PHOTOS.

## Before the visit: privacy
The students are minors. Check with the teacher which students have photo consent, follow the college's communications policy, and put no student names in file names. The page tells search engines not to list it, but anyone with the link can open it, so share it only with the group.
