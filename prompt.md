@Agent: FullStack_Architect
**Mission:** Build E-DAC Demo App from Visual References (Greenfield)

**Context:**
We do not have access to the legacy codebase. We need to build a "Pixel-Perfect" functional demo of the E-DAC platform based on the attached screenshots in the `/reference-images` folder.

**Tech Stack:**
- **Framework:** React 19 (Vite) + TypeScript
- **UI Library:** Ant Design v5 (Use the "Happy/Playful" theme tokens)
- **Routing:** React Router v7
- **Icons:** Lucide-React (modern replacements for the old flat icons)

**Core Objective:**
Analyze the screenshots and generate a working web app with 3 distinct pages.

**Step-by-Step Execution Plan:**

1.  **Scaffold Project:**
    - Initialize a new Vite project.
    - Install `antd`, `react-router-dom`, `lucide-react`.
    - Configure the Ant Design ConfigProvider with the brand colors:
      - Primary: #102542 (Navy)
      - Secondary: #F47920 (Orange)
      - BorderRadius: 12px (Playful/Child-friendly)

2.  **Visual Analysis & Implementation (Page by Page):**
    - **Global Layout:** Create a `MainLayout.tsx` with a Sticky Header (Logo left, Navigation center, User Profile right) as seen in `dashboard-old.png`.
    - **Dashboard (`/`):** Analyze `dashboard-old.png`. Convert the static tiles into a Responsive Grid of Ant Design `<Card>` components. Add hover animations.
    - **Class Selection (`/select-class`):** Analyze `class-selection.png`. Instead of the text accordion, build a "Grid of Badges" component where clicking a class highlights it.
    - **Contact Us (`/contact`):** Analyze `contact-us.png`. Rebuild the form using `<Form>` and `<Input>` components, but fix the layout alignment (split 50/50 view).

3.  **Mock Data:**
    - Since we have no API, create a `data/mockData.ts` file.
    - Populate it with dummy JSON that matches the text in the screenshots (e.g., "Walls That Speak", "Quiz Dashboard").

4.  **Verification:**
    - Run `npm run dev`.
    - Launch the Browser Agent to navigate through all 3 links and verify no crashes occur.

**Output:**
A fully runnable local web app.