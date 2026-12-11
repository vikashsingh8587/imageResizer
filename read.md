quickfile-platform/
│
├── frontend/                        # React + Vite + Tailwind CSS
│   ├── public/
│   │   ├── robots.txt               # Google क्रॉलर्स के लिए
│   │   └── sitemap.xml              # सभी टूल URLs की लिस्ट (SEO के लिए)
│   ├── src/
│   │   ├── components/              # रीयूज़ेबल UI हिस्से
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── AdBanner.jsx     # भविष्य में Google AdSense लगाने के लिए
│   │   │   └── common/
│   │   │       ├── Dropzone.jsx     # Drag & Drop फाइल अपलोड बॉक्स
│   │   │       └── ImagePreview.jsx # असली साइज और आउटपुट साइज तुलना
│   │   │
│   │   ├── pages/                   # हर टूल का अलग पेज (SEO रैंकिंग के लिए)
│   │   │   ├── Home.jsx             # सभी टूल्स का ग्रिड डैशबोर्ड
│   │   │   ├── CompressImage.jsx    # सटीक KB टारगेट कम्प्रेसर
│   │   │   ├── ExamPhotoMaker.jsx   # SSC/UPSC फोटो + नाम और तारीख जनरेटर
│   │   │   └── ImageToPdf.jsx       # मल्टीपल इमेज से PDF मेकर
│   │   │
│   │   ├── utils/                   # ब्राउज़र में चलने वाले हेल्पर फंक्शन्स
│   │   │   └── clientCanvas.js      # तुरंत रिसाइज़ और क्रॉप करने का JS लॉजिक
│   │   ├── services/
│   │   │   └── api.js               # Axios / Fetch से Backend API कॉल करने के लिए
│   │   ├── config/
│   │   │   └── toolsConfig.js       # नए टूल्स की लिस्ट (यहाँ जोड़ते ही होमपेज अपडेट होगा)
│   │   ├── App.jsx                  # React Router सेटअप
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/                         # Python (FastAPI) या Java (Spring Boot)
    ├── app/
    │   ├── main.py                  # FastAPI + CORS सेटअप (Frontend को जोड़ने के लिए)
    │   ├── routers/
    │   │   ├── image_router.py      # /api/v1/image/...
    │   │   └── pdf_router.py        # /api/v1/pdf/...
    │   └── services/
    │       ├── image_service.py     # Pillow / rembg लॉजिक
    │       └── pdf_service.py       # PyMuPDF / pypdf लॉजिक
    └── requirements.txt