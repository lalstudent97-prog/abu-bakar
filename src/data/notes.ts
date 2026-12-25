import type {StudyNote} from '../types';

export const SAMPLE_NOTES: StudyNote[] = [
  // Computer Fundamentals
  {
    id: 'cf-1',
    subjectId: 'computer-fundamentals',
    chapter: 'Chapter 1',
    title: 'Hardware, Software & The IPO Cycle',
    summary: 'Understand how physical parts work with programs using Input, Processing, Output, and Storage.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'What is a Computer?',
        body: 'A computer is an electronic machine that accepts raw data (Input), processes it according to instructions (Processing), gives meaningful results (Output), and saves them for later use (Storage).',
        bullets: [
          'Input devices: Keyboard, Mouse, Scanner, Microphone, Webcam.',
          'Output devices: Monitor, Printer, Speaker, Projector.',
          'Storage devices: SSD, Hard Disk (HDD), USB Flash Drive.',
        ],
      },
      {
        heading: 'Hardware vs. Software',
        body: 'Hardware refers to the physical parts you can touch and see. Software is the set of instructions that tells the hardware what to do.',
        bullets: [
          'System Software: Windows 11, Linux, macOS, Device Drivers.',
          'Application Software: MS Word, Excel, Adobe Photoshop, Google Chrome.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Win + E', action: 'Open File Explorer'},
      {keys: 'Win + D', action: 'Show or hide Desktop'},
      {keys: 'Alt + Tab', action: 'Switch between open apps'},
    ],
    examTip: 'Remember the IPO cycle in order: Input -> Process -> Output -> Storage. Exams frequently ask to classify a printer (output) vs. scanner (input).',
  },
  {
    id: 'cf-2',
    subjectId: 'computer-fundamentals',
    chapter: 'Chapter 2',
    title: 'CPU, RAM & ROM Explained Simply',
    summary: 'Learn the role of the processor and the difference between temporary and permanent memory.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'The Central Processing Unit (CPU)',
        body: 'Often called the brain of the computer, the CPU runs every calculation and decision inside your PC. It contains two main functional units:',
        bullets: [
          'ALU (Arithmetic Logic Unit): Performs addition, subtraction, and comparisons.',
          'CU (Control Unit): Directs data flow between memory, CPU, and devices.',
        ],
      },
      {
        heading: 'RAM vs. ROM',
        body: 'RAM is short-term working memory where open apps stay while you use them. ROM stores startup instructions permanently.',
        bullets: [
          'RAM (Random Access Memory): Volatile — data is cleared when power turns off.',
          'ROM (Read-Only Memory): Non-volatile — keeps BIOS/UEFI boot instructions safely.',
          'More RAM lets you keep more browser tabs and design apps open smoothly.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + Shift + Esc', action: 'Open Task Manager to check RAM/CPU usage'},
      {keys: 'Win + Pause', action: 'View System Specifications'},
    ],
    examTip: 'Volatile means "disappears when electricity turns off." RAM is volatile; ROM and SSDs are non-volatile.',
  },
  {
    id: 'cf-3',
    subjectId: 'computer-fundamentals',
    chapter: 'Chapter 3',
    title: 'Storage Units & Binary Basics',
    summary: 'Convert between Bits, Bytes, KB, MB, GB, and TB confidently for exams and everyday file sizes.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Computers Use Binary (0 and 1)',
        body: 'Inside a processor, billions of tiny switches can only be OFF (0) or ON (1). Every letter, photo, and video is ultimately saved as patterns of 0s and 1s.',
        codeOrFormula: '1 Byte = 8 Bits  |  1 KB = 1,024 Bytes  |  1 MB = 1,024 KB  |  1 GB = 1,024 MB',
      },
      {
        heading: 'Everyday Size Examples',
        body: 'Knowing rough file sizes helps you manage USB drives and email attachments easily.',
        bullets: [
          'A plain Word document: 20 KB to 500 KB.',
          'A smartphone photo: 2 MB to 5 MB.',
          'An HD video (1 minute): 60 MB to 150 MB.',
        ],
      },
    ],
    examTip: 'Always double-check whether a question asks for Bits (b) or Bytes (B). 1 Byte equals 8 Bits.',
  },

  // MS Word
  {
    id: 'mw-1',
    subjectId: 'ms-word',
    chapter: 'Chapter 1',
    title: 'Document Formatting & Paragraph Styles',
    summary: 'Build clean resumes, letters, and reports using headings, alignment, and line spacing.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Why Use Built-In Styles?',
        body: 'Instead of changing font size manually on every heading, apply Heading 1 and Heading 2 styles. This keeps documents consistent and lets Word generate an automatic Table of Contents.',
        bullets: [
          'Use Left alignment for letters and resumes; Justify for formal reports.',
          'Set line spacing to 1.15 or 1.5 for comfortable reading.',
          'Use Page Break (Ctrl + Enter) instead of pressing Enter repeatedly.',
        ],
      },
      {
        heading: 'Format Painter',
        body: 'Select properly formatted text, click Format Painter, and brush over another line to copy the exact font, color, and spacing instantly.',
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + B / I / U', action: 'Bold / Italic / Underline'},
      {keys: 'Ctrl + E', action: 'Center align paragraph'},
      {keys: 'Ctrl + J', action: 'Justify paragraph'},
      {keys: 'Ctrl + Enter', action: 'Insert a Page Break'},
    ],
    examTip: 'Ctrl + E centers text, while Ctrl + C copies text. Double-click Format Painter to apply formatting multiple times.',
  },
  {
    id: 'mw-2',
    subjectId: 'ms-word',
    chapter: 'Chapter 2',
    title: 'Page Layout, Headers, Footers & Tables',
    summary: 'Control margins, orientation, page numbers, and structured tables for printable assignments.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Setting Up Your Page Correctly',
        body: 'Always configure paper size (A4 is standard in Pakistan) and margins before finalizing layout so nothing clips when printing.',
        bullets: [
          'Portrait is tall (letters, CVs); Landscape is wide (certificates, wide tables).',
          'Standard margins are 1 inch on all sides (Normal) or 0.5 inch (Narrow).',
          'Headers appear at the top of every page; Footers hold page numbers at the bottom.',
        ],
      },
      {
        heading: 'Clean Tables in Word',
        body: 'Go to Insert -> Table to organize schedules, fee slips, or comparison lists. Press Tab inside the last cell to add a new row automatically.',
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + P', action: 'Open Print Preview and settings'},
      {keys: 'Ctrl + Z / Y', action: 'Undo / Redo last action'},
      {keys: 'F7', action: 'Run Spelling & Grammar check'},
    ],
    examTip: 'Remember that pressing the Tab key in the last bottom-right cell of a Word table automatically inserts a new row.',
  },
  {
    id: 'mw-3',
    subjectId: 'ms-word',
    chapter: 'Chapter 3',
    title: 'Mail Merge for Certificates & Letters',
    summary: 'Send one template letter or certificate to 100 students automatically using an Excel list.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'How Mail Merge Works',
        body: 'Mail Merge connects two files: a Main Document (your letter or certificate in Word) and a Data Source (a list of student names, roll numbers, and marks in Excel).',
        bullets: [
          'Step 1: Open Mailings -> Start Mail Merge -> Letters.',
          'Step 2: Click Select Recipients -> Use an Existing List and pick your Excel sheet.',
          'Step 3: Click Insert Merge Field to place <<Name>> and <<Roll_No>>.',
          'Step 4: Click Finish & Merge -> Edit Individual Documents to generate all copies.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + H', action: 'Find and Replace text'},
      {keys: 'Ctrl + S', action: 'Save document'},
      {keys: 'F12', action: 'Open Save As dialog (e.g., export PDF)'},
    ],
    examTip: 'Mail Merge uses the Mailings tab, NOT the Insert tab. The two essential components are Main Document and Data Source.',
  },

  // Excel
  {
    id: 'ex-1',
    subjectId: 'excel',
    chapter: 'Chapter 1',
    title: 'Cells, Ranges & Essential Formulas',
    summary: 'Start every formula with an equals sign (=) and master SUM, AVERAGE, MAX, MIN, and COUNT.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Workbook Anatomy',
        body: 'An Excel file is called a Workbook (.xlsx) containing one or more Worksheets. Where a Column (A, B, C) meets a Row (1, 2, 3), you get a Cell (like B4).',
        codeOrFormula: '=SUM(B2:B10)   |   =AVERAGE(B2:B10)   |   =MAX(B2:B10)   |   =MIN(B2:B10)',
      },
      {
        heading: 'Formula Rules Every Beginner Needs',
        body: 'Always type = first so Excel calculates instead of displaying plain text.',
        bullets: [
          'Use a colon (:) for a continuous range: B2:B10 means B2 through B10.',
          'Use a comma (,) for separate cells: SUM(B2, B5) adds only those two cells.',
          'COUNT counts numbers only; COUNTA counts all non-empty cells including text.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Alt + =', action: 'Insert AutoSum formula'},
      {keys: 'Ctrl + ;', action: 'Insert today’s date'},
      {keys: 'F2', action: 'Edit the active cell'},
    ],
    examTip: 'In Excel exams, forgetting the = sign is the #1 mistake. Every formula and function must begin with =.',
  },
  {
    id: 'ex-2',
    subjectId: 'excel',
    chapter: 'Chapter 2',
    title: 'The IF Function & Logical Decisions',
    summary: 'Automatically calculate Pass/Fail results, student grades, and discount rules.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Syntax of IF()',
        body: 'The IF function checks whether a condition is TRUE or FALSE, then returns one value if true and another if false.',
        codeOrFormula: '=IF(C2>=50, "Pass", "Fail")',
      },
      {
        heading: 'Reading Each Part',
        body: 'In the example above, suppose C2 holds a student’s marks out of 100:',
        bullets: [
          'Logical test: C2>=50 checks if marks are 50 or higher.',
          'Value if true: "Pass" (text values must stay inside double quotes).',
          'Value if false: "Fail".',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + D', action: 'Fill formula down from cell above'},
      {keys: 'Ctrl + Shift + L', action: 'Turn Filter dropdowns on/off'},
    ],
    examTip: 'Words like "Pass" and "Fail" inside IF formulas require quotation marks. Numbers do not.',
  },
  {
    id: 'ex-3',
    subjectId: 'excel',
    chapter: 'Chapter 3',
    title: 'Relative vs. Absolute References ($)',
    summary: 'Stop formulas from breaking when copied down by locking key cells with dollar signs.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Relative vs. Absolute ($A$1)',
        body: 'By default, Excel adjusts cell references when you drag a formula down (Relative: A2 becomes A3). If every row needs to multiply by one fixed tax rate or total cell, lock it with dollar signs.',
        codeOrFormula: '=B2*$F$1   (B2 moves down each row; $F$1 stays locked)',
      },
      {
        heading: 'Quick Reference Types',
        body: 'Press F4 while editing a cell address to cycle through all four reference styles:',
        bullets: [
          'A1 — Relative (column and row both change).',
          '$A$1 — Absolute (column and row both locked).',
          '$A1 — Mixed (column locked, row changes).',
          'A$1 — Mixed (row locked, column changes).',
        ],
      },
    ],
    shortcuts: [
      {keys: 'F4', action: 'Toggle $ signs for absolute reference'},
      {keys: 'Ctrl + Arrow', action: 'Jump to the edge of a data region'},
    ],
    examTip: 'Remember F4 cycles through A1 -> $A$1 -> A$1 -> $A1. That shortcut is tested constantly in DIT practicals.',
  },

  // PowerPoint
  {
    id: 'pp-1',
    subjectId: 'powerpoint',
    chapter: 'Chapter 1',
    title: 'Designing Clear, Impactful Slides',
    summary: 'Avoid crowded text slides by applying visual hierarchy, contrast, and the 6x6 rule.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'The 6x6 Rule for Presentations',
        body: 'Slides support your voice—they should not be printed essays. Aim for roughly 6 short bullet points per slide and 6 words per bullet whenever possible.',
        bullets: [
          'Keep headings at least 28–36 pt and body text at 20–24 pt so the back row can read.',
          'Leave clean white space around images and text.',
          'Stick to one consistent color palette and two fonts across the whole deck.',
        ],
      },
      {
        heading: 'Slide Master for Consistency',
        body: 'Open View -> Slide Master to add your institute logo, footer, or heading font once—it automatically updates every slide in the presentation.',
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + M', action: 'Insert a new slide'},
      {keys: 'Ctrl + N', action: 'Create a new presentation'},
      {keys: 'Ctrl + G', action: 'Group selected objects together'},
    ],
    examTip: 'Ctrl + M adds a new slide, NOT Ctrl + N (Ctrl + N creates a whole new file).',
  },
  {
    id: 'pp-2',
    subjectId: 'powerpoint',
    chapter: 'Chapter 2',
    title: 'Transitions vs. Animations',
    summary: 'Know when to move between slides versus animating individual text and graphics.',
    readTime: '3 min read',
    sections: [
      {
        heading: 'Two Different Effects',
        body: 'Students often confuse Transitions and Animations. Keeping their difference clear makes presentations look professional rather than distracting.',
        bullets: [
          'Transitions apply to the whole SLIDE (how one slide switches to the next, e.g., Fade, Push, Morph).',
          'Animations apply to individual OBJECTS inside a slide (titles, icons, charts: Entrance, Emphasis, Exit).',
          'Best practice: stick to subtle effects like Fade or Appear with 0.4s duration.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'F5', action: 'Start Slide Show from the first slide'},
      {keys: 'Shift + F5', action: 'Start Slide Show from the current slide'},
      {keys: 'B', action: 'Turn screen black temporarily during talk'},
    ],
    examTip: 'F5 launches from slide 1; Shift + F5 launches from whichever slide you are currently editing.',
  },
  {
    id: 'pp-3',
    subjectId: 'powerpoint',
    chapter: 'Chapter 3',
    title: 'SmartArt, Charts & Presenter View',
    summary: 'Turn plain bullet points into visual diagrams and rehearse smoothly before class.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Show Data Visually',
        body: 'Whenever you explain steps, hierarchies, or numbers, swap plain bullets for a visual.',
        bullets: [
          'SmartArt: Great for process flows, cycles, and organization charts.',
          'Charts: Use Bar/Column charts to compare categories; Line charts for growth over time.',
          'Speaker Notes: Type reminders under each slide so only you see them in Presenter View.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Alt + F5', action: 'Open Presenter View'},
      {keys: 'Esc', action: 'Exit Slide Show mode'},
    ],
    examTip: 'Use Ctrl + D to quickly duplicate a slide or shape with exact alignment.',
  },

  // Graphic Designing
  {
    id: 'gd-1',
    subjectId: 'graphic-designing',
    chapter: 'Chapter 1',
    title: 'Raster vs. Vector Graphics',
    summary: 'Choose Photoshop or Illustrator wisely by understanding pixels, math paths, and resolution.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Pixels vs. Mathematical Curves',
        body: 'Every digital image falls into one of two formats. Choosing the wrong one causes blurry logos or huge print files.',
        bullets: [
          'Raster (Bitmap): Made of tiny square pixels (JPEG, PNG, PSD). Zooming in too far makes it blurry. Best for photos and digital painting (Photoshop).',
          'Vector: Made of mathematical lines and curves (SVG, AI, EPS, PDF). Scales to billboard size with zero blur. Best for logos, icons, and typography (Illustrator, CorelDRAW).',
        ],
      },
      {
        heading: 'Resolution (DPI / PPI)',
        body: 'Use 72 PPI for websites and social media posts. Use 300 DPI for flyers, visiting cards, and banners that go to a printing press.',
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + 0', action: 'Fit canvas to screen'},
      {keys: 'Ctrl + + / -', action: 'Zoom in and zoom out'},
    ],
    examTip: 'Logos should always be designed as Vector graphics so they remain sharp on both a tiny business card and a huge signboard.',
  },
  {
    id: 'gd-2',
    subjectId: 'graphic-designing',
    chapter: 'Chapter 2',
    title: 'RGB vs. CMYK Color Modes',
    summary: 'Prevent dull printed colors by setting the right color mode before starting a design.',
    readTime: '4 min read',
    sections: [
      {
        heading: 'Screen Light vs. Printer Ink',
        body: 'Screens mix light to make colors, while printers mix ink on paper. Always select your color mode when creating a new canvas.',
        bullets: [
          'RGB (Red, Green, Blue): Additive light colors for screens — websites, YouTube thumbnails, Instagram posts, mobile apps.',
          'CMYK (Cyan, Magenta, Yellow, Key/Black): Subtractive ink colors for printing — brochures, posters, visiting cards, flexing banners.',
        ],
      },
      {
        heading: 'Color Harmony Basics',
        body: 'Stick to one dominant color, one supporting color, and one accent color (60-30-10 rule) for balanced, readable layouts.',
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + N', action: 'Create new canvas with color mode'},
      {keys: 'I', action: 'Eyedropper tool to sample any color'},
    ],
    examTip: 'The "K" in CMYK stands for Key (Black). Never send a bright neon RGB file directly to print without converting to CMYK.',
  },
  {
    id: 'gd-3',
    subjectId: 'graphic-designing',
    chapter: 'Chapter 3',
    title: 'Layers, Masking & Export Formats',
    summary: 'Work non-destructively in Photoshop and pick JPEG, PNG, or PDF for the right output.',
    readTime: '5 min read',
    sections: [
      {
        heading: 'Non-Destructive Editing with Layer Masks',
        body: 'Avoid deleting pixels permanently with the Eraser tool. Use a Layer Mask instead: paint Black to hide parts of a layer, and paint White to bring them right back.',
        bullets: [
          'Organize layers with clear names and groups (Header, Text, Background).',
          'Use PNG when you need a transparent background (logos, stickers).',
          'Use JPEG for photographs and smaller file sizes (no transparency).',
          'Use PDF for print-ready flyers, resumes, and multi-page brochures.',
        ],
      },
    ],
    shortcuts: [
      {keys: 'Ctrl + J', action: 'Duplicate selected layer'},
      {keys: 'Ctrl + T', action: 'Free Transform (resize or rotate)'},
      {keys: 'V / B', action: 'Move Tool / Brush Tool'},
    ],
    examTip: 'Remember the layer mask rule: "Black conceals (hides), White reveals (shows)."',
  },
];
