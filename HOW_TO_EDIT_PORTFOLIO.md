# How to Edit Your Google Drive & Portfolio Links (No Coding Required)

All Google Drive folder links, individual project file links, preview images, Canva links, and live website links are stored in one single easy-to-edit file:

**`src/data/portfolioLinks.ts`**

Look for the section at the very top titled:
**`EDIT YOUR GOOGLE DRIVE LINKS HERE`**

---

## 1. Paste Your 8 Google Drive Folder Links
At the top of `src/data/portfolioLinks.ts`, you will find `GOOGLE_DRIVE_FOLDER_LINKS` containing all 8 folders together:
1. `abhishekPhotographsPortfolio` — **Abhishek photographs portfolio**
2. `aiAutomationSystem` — **AI automation system**
3. `certification` — **Certification**
4. `graphicDesignsForPortfolio` — **Graphic designs for portfolio**
5. `infographicsForPortfolio` — **Infographics for portfolio**
6. `socialMediaManagement` — **Social media management**
7. `websiteAndCanvaLinks` — **Website and Canva links**
8. `youtubeAndInstagramThumbnail` — **YouTube and Instagram thumbnail**

To link any folder:
1. Open Google Drive and right-click the folder.
2. Click **Share** → under **General access**, choose **Anyone with the link** (Viewer).
3. Click **Copy link**.
4. Replace `"PASTE_YOUR_GOOGLE_DRIVE_FOLDER_LINK_HERE"` (keep the quotes `""`) with your copied link.

> **Important:** Google Drive folder names alone do not automatically give the website access to private files. Every **View Project Files** button opens the shareable link you manually paste here.

---

## 2. Add Multiple Individual Project Links Inside Any Category
Below `GOOGLE_DRIVE_FOLDER_LINKS` in `src/data/portfolioLinks.ts`, each of the 8 categories has its own `projects: [ ... ]` list.

Every item supports:
- `title`: Project title
- `description`: Short project description
- `driveFileUrl`: Individual Google Drive file URL (`"PASTE_YOUR_GOOGLE_DRIVE_FILE_LINK_HERE"`)
- `previewImageUrl`: Optional image URL (`"PASTE_YOUR_PREVIEW_IMAGE_URL_HERE"`)
- `canvaUrl`: Canva share link (`"PASTE_YOUR_CANVA_LINK_HERE"`)
- `liveWebsiteUrl`: Live website URL (`"PASTE_YOUR_LIVE_WEBSITE_LINK_HERE"`)

**To add another project to any folder:**
1. Copy an existing entry from `{` down to `},`.
2. Paste it right below inside the same `projects: [ ... ]` list.
3. Give it a unique `id` (for example `"gd-my-new-design"`).
4. Update the title, description, and links—new entries automatically show up on the website.

---

## 3. Replace Portraits & Project Images
1. Put your `.jpg` or `.png` files in `public/images/` (e.g. `public/images/black-suit.jpg`).
2. Set `previewImageUrl: "/images/black-suit.jpg"` in `src/data/portfolioLinks.ts`.

---

## 4. Update Your Resume & Contact Details
Open `src/data/portfolioData.ts` and scroll to `PERSONAL_PROFILE.contact` to replace:
- `email`: `"[ADD EMAIL ADDRESS HERE]"`
- `linkedinUrl`: `"[ADD LINKEDIN PROFILE HERE]"`
- `whatsappUrl`: `"[ADD WHATSAPP LINK HERE]"`
- `resumeDownloadUrl`: `"[ADD RESUME LINK HERE]"` (e.g. `"/Abhishek-Yadav-Resume.pdf"` after placing your PDF in `public/`).
