window.PORTFOLIO = {
  profile: {
    name: "Sakibul Hasan Chowdhury",
    initials: "SHC",
    role: "Researcher · Deep Learning · Computer Vision",
    tagline: "AI for Agriculture, Healthcare & Real-World Applications",
    email: "chowdhury22205341041@diu.edu.bd",
    phone: "+880 1733851761",
    location: "Dhaka, Bangladesh",
    degree: "B.Sc. in Software Engineering (Major in Data Science)",
    institution: "Daffodil International University",
    cgpa: "3.54/4.00"
  },
  links: [
    { label: "Google Scholar", short: "Scholar", url: "https://scholar.google.com/citations?view_op=list_works&hl=en&hl=en&user=7d6BKdsAAAAJ", icon: "🎓" },
    { label: "ORCID", short: "ORCID", url: "https://orcid.org/0009-0009-2035-749X", icon: "◉" },
    { label: "LinkedIn", short: "LinkedIn", url: "https://www.linkedin.com/in/sakibul-hasan-chowdhury/", icon: "in" },
    { label: "ResearchGate", short: "ResearchGate", url: "https://www.researchgate.net/profile/Sakibul-Hasan-Chowdhury", icon: "RG" },
    { label: "Scopus", short: "Scopus", url: "https://www.scopus.com/authid/detail.uri?authorId=60636730800", icon: "S" },
    { label: "GitHub", short: "GitHub", url: "https://github.com/chowdhurysakib01", icon: "⌘" }
  ],
  research: [
    {
      id: "agriculture", category: "Agriculture", color: "coral",
      title: "AI for Agriculture",
      subtitle: "Computer vision for crop health and field-acquired datasets",
      description: "Developing and evaluating deep learning methods for plant disease and pest-damage recognition using real-field agricultural images.",
      topics: ["Tea leaf disease classification", "Rice leaf disease and pest damage", "Maize leaf biotic and abiotic stress", "Papaya disease classification", "Lychee leaf disease detection"],
      projects: ["Tea leaf disease dataset and lightweight classification framework", "RiceLeaf-06-2777 dataset", "FieldMaizeLeaf-8 dataset"]
    },
    {
      id: "healthcare", category: "Healthcare", color: "teal",
      title: "AI for Healthcare",
      subtitle: "Medical image analysis and diagnostic support",
      description: "Applying deep learning to medical imaging tasks, including chest X-ray analysis, diabetic retinopathy, and panoramic dental radiographs.",
      topics: ["Chest X-ray lung disease classification", "Diabetic retinopathy diagnosis", "Panoramic dental X-ray analysis", "DentalOPG-1550 dataset"],
      projects: ["Comparative chest X-ray classification study", "Dental AI research pipeline"]
    },
    {
      id: "xai", category: "Explainable AI", color: "purple",
      title: "Explainable & Trustworthy AI",
      subtitle: "Interpretable models for real-world visual recognition",
      description: "Researching explainable deep learning approaches and model interpretation to support transparent, reliable AI systems.",
      topics: ["Explainable deep learning", "Attention Rollout", "Explainable papaya disease classification", "SY-Xception deepfake detection (under review)"],
      projects: ["Explainable lightweight papaya disease classification framework", "SY-Xception explainable deepfake detection"]
    },
    {
      id: "vision", category: "Computer Vision", color: "gold",
      title: "Computer Vision & Object Detection",
      subtitle: "Visual recognition, detection, and model benchmarking",
      description: "Exploring image classification, segmentation, object detection, and comparisons of pretrained vision models.",
      topics: ["Image classification", "Object detection", "YOLO pretrained models", "Vision Transformers", "CLIP and transfer learning"],
      projects: ["Comparative evaluation of YOLO-based pretrained models for multi-class vegetable detection"]
    }
  ],
  publications: [
    { id: 1, year: 2026, status: "Published", type: "Journal", title: "A curated dataset and lightweight deep learning framework for tea leaf disease classification", authors: "Chowdhury, S. H., Arman, M. S., Siam, M. B. H., Khan, M. R., Hasan, A., & Fahim, P. A. M.", venue: "PLOS ONE, 21(5), e0349210", doi: "10.1371/journal.pone.0349210" },
    { id: 2, year: 2026, status: "Published", type: "Journal", title: "A field-acquired tea leaf image dataset for disease and pest-damage classification in Bangladesh", authors: "Chowdhury, S. H., & Arman, M. S.", venue: "Data in Brief", doi: "10.1016/j.dib.2026.113356" },
    { id: 3, year: 2026, status: "Published", type: "Journal", title: "FieldMaizeLeaf-8: A real-field early vegetative maize leaf stress image dataset from Bangladesh", authors: "Akter, L., Arman, M. S., & Chowdhury, S. H.", venue: "Data in Brief", doi: "10.1016/j.dib.2026.113337" },
    { id: 4, year: 2026, status: "Published", type: "Journal", title: "An explainable and lightweight deep learning framework for automated classification of papaya diseases", authors: "Chowdhury, S. H., Ashari, M., Srabon, T., Kutlu, Y., & Prioti, S.", venue: "Journal of Artificial Intelligence with Applications, 7(2), 29–49", doi: "10.71350/jaiwa.2026163" },
    { id: 5, year: 2026, status: "Published", type: "Journal", title: "Comparative evaluation of YOLO-based pretrained models for multi-class vegetable detection", authors: "Chowdhury, S. H., Kutlu, Y., & Goongoon, N.", venue: "Tethys Environmental Science, 3(1), 16–30", doi: "10.71350/tethysjournal.2" },
    { id: 6, year: 2025, status: "Published", type: "Journal", title: "Deep learning-based multi-class classification of lung diseases on chest X-ray: A comparative study", authors: "Chowdhury, S. H., & Kutlu, Y.", venue: "Akıllı Sistemler ve Uygulamaları Dergisi, 8(2), 1–10", doi: "10.64799/joiswa.v8.i2.1" },
    { id: 7, year: 2024, status: "Published", type: "Journal", title: "Diabetic retinopathy diagnosis using deep learning", authors: "Chowdhury, S. H., Kutlu, Y., & Pekmezci, A.", venue: "Journal of Artificial Intelligence with Applications, 5(1), 5–7", doi: "10.5281/zenodo.14643992" },
    { id: 8, year: 2026, status: "Accepted", type: "Journal", title: "Impact of dataset size on pretrained CNN performance for lung disease classification on chest X-rays", authors: "Chowdhury, S. H., & Kutlu, Y.", venue: "Natural and Engineering Sciences (accepted)", doi: "", extra: "Accepted" },
    { id: 9, year: 2026, status: "Under Review", type: "Journal", title: "SY-Xception: An explainable deep learning framework for deepfake detection", authors: "Chowdhury, S. H., Kutlu, Y., & Akter, L.", venue: "Natural and Engineering Sciences (under review)", doi: "" },
    { id: 10, year: 2026, status: "Under Review", type: "Journal", title: "RiceLeaf-06-2777: A rice leaf disease and pest damage image dataset for automated classification of rice leaf disease and pest", authors: "Akter, L., Sahriar, F., Susmita, S., Chowdhury, S. H., Ayon, S. J., Haque, M. M., Apu, A. D., & Parvez, M. S.", venue: "Data in Brief (under review)", doi: "" },
    { id: 11, year: 2026, status: "Under Review", type: "Journal", title: "Deep Learning-Based Automatic Detection and Classification of Lychee Leaf Diseases", authors: "Chowdhury, S. H., Fahim, P. A. M., Ahmed, I., & Kutlu, Y.", venue: "Journal of Environmental Research and Engineering (under review)", doi: "" },
    { id: 12, year: 2026, status: "In Preparation", type: "Manuscript", title: "An explainable deep learning framework for automated detection of dental diseases on panoramic X-ray images", authors: "Chowdhury, S. H., Arman, M. S., & Akter, L.", venue: "Drafted", doi: "" },
    { id: 13, year: 2026, status: "In Preparation", type: "Manuscript", title: "Unraveling Early-Phase Crop Stress: Explainable Multi-Class CNN and Comparison Architectures for Biotic and Abiotic Maize Leaves Stress Classification", authors: "Akter, L., Chowdhury, S. H., Haque, M. M., & Arman, M. S.", venue: "Drafted", doi: "" },
    { id: 14, year: 2026, status: "In Preparation", type: "Dataset Article", title: "DentalOPG-1550: A Panoramic Dental X-Ray Image Dataset for Dental Disease Research", authors: "Chowdhury, S. H., Akter, L., & Arman, M. S.", venue: "Drafted", doi: "" },
    { id: 15, year: 2026, status: "In Preparation", type: "Manuscript", title: "RiceDr: An explainable deep learning framework and a curated dataset for automated rice leaf disease classification", authors: "Chowdhury, S. H., Akter, L., Apu, A. D., & Haque, M. M.", venue: "In preparation", doi: "" }
  ],
  datasets: [
    { title: "RiceLeaf-06-2777", host: "Mendeley Data · Version 1", description: "A rice leaf disease and pest damage image dataset.", doi: "10.17632/4sdw6gstgs.1" },
    { title: "DentalOPG-1550", host: "Mendeley Data", description: "A panoramic dental X-ray image dataset for dental disease research.", doi: "10.17632/rtt726b26d.3" },
    { title: "FieldMaizeLeaf-8", host: "Zenodo", description: "A real-field early vegetative maize leaf stress image dataset from Bangladesh.", doi: "10.5281/zenodo.22162541" },
    { title: "Tea leaf disease image dataset", host: "Mendeley Data · Version 1", description: "Tea leaf disease images for automated classification research.", doi: "10.17632/3x42rbj8yv.1" }
  ],
  experience: [
    { date: "2025 – Present", title: "Undergraduate Researcher – Computer Vision for Agriculture and Healthcare", place: "Department of Software Engineering, Daffodil International University · Dhaka, Bangladesh", detail: "Supervisor: Md Shohel Arman. Built field-acquired leaf image datasets for tea, rice, and maize disease and pest damage; developed and evaluated lightweight deep learning frameworks; created the DentalOPG-1550 panoramic X-ray dataset and am developing an explainable dental disease detection framework." },
    { date: "2024 – Present", title: "Research Collaborator – Medical Imaging and Deep Learning", place: "Iskenderun Technical University · Hatay, Türkiye", detail: "Research collaboration with Prof. Dr. Yakup Kutlu on chest X-ray classification, dataset-size analysis, diabetic retinopathy diagnosis, YOLO-based vegetable detection, and explainable deepfake detection." },
    { date: "Sep 2024 – Feb 2025", title: "Erasmus+ Semester Exchange", place: "Iskenderun Technical University · Hatay, Türkiye", detail: "B.Sc. in Computer Engineering (one semester); CGPA: 3.75/4.00." }
  ],
  education: [
    { date: "Jun 2022 – Jun 2026", title: "B.Sc. in Software Engineering (Major in Data Science)", place: "Daffodil International University · Dhaka, Bangladesh", detail: "CGPA: 3.54/4.00" },
    { date: "Jul 2019 – Dec 2021", title: "Higher Secondary Certificate (H.S.C.) · Science", place: "Chunarughat Govt. College · Habiganj, Bangladesh", detail: "GPA: 4.83/5.00" },
    { date: "Jan 2017 – May 2019", title: "Secondary School Certificate (S.S.C.) · Science", place: "Dakshinacharan Pilot High School · Habiganj, Bangladesh", detail: "GPA: 4.50/5.00" }
  ],
  programmes: [
    { date: "13 Jul – 27 Jul 2025", title: "Beihang International Summer School – AI Photonic", place: "Beihang University · Hangzhou, China", detail: "Participated in the AI Photonic programme at the Hangzhou International Campus." },
    { date: "02 Jun – 10 Jun 2026", title: "Immersion 2026", place: "Techno India University · India", detail: "Cross-cultural and leadership development programme." },
    { date: "11 Jul – 19 Jul 2026", title: "Global Student Leadership Program 2026", place: "Daegu Health College · Daegu, South Korea", detail: "International cross-cultural and leadership development programme." },
    { date: "19 Jul 2026", title: "Electric Vehicle Communication Practice Program", place: "Kyungnam College of Information & Technology · Busan, South Korea", detail: "International practice programme focused on electric vehicle communication and related technologies." }
  ],
  projects: [
    { type: "AI · Medical Imaging", title: "Dental AI", description: "Deep learning pipeline for detecting dental diseases on panoramic X-ray images, built on the DentalOPG-1550 dataset." },
    { type: "AI · Agriculture", title: "MyMaizeCare App", description: "Mobile app that classifies biotic and abiotic maize leaf stress using the maizeleaf_dmnet model." },
    { type: "Web Platform", title: "Room and Maid for Bachelor", description: "Web platform connecting bachelors with rental rooms and maid services." },
    { type: "Java Application", title: "Pharmacy Management System", description: "Java application for managing pharmacy inventory, sales, and records." },
    { type: "C Application", title: "Hall Management System", description: "C-based system for managing hall residents and room allocation." }
  ],
  skills: [
    { title: "Programming", items: "Python · R · C · C++ · Java · SQL (MySQL)" },
    { title: "Deep Learning", items: "PyTorch · TensorFlow · CNNs · Vision Transformers (ViT) · YOLO (v8/v11/v12/v26) · CLIP · Transfer Learning · Few-shot Learning" },
    { title: "Computer Vision & XAI", items: "Image Classification · Segmentation · Object Detection · Attention Rollout · Explainable AI" },
    { title: "Machine Learning & Data Analysis", items: "Scikit-learn · NumPy · Pandas · SciPy · Matplotlib · Jupyter Notebook · Power BI" },
    { title: "Research & Development", items: "Dataset Collection & Annotation · Experimental Benchmarking · LaTeX · Academic Writing · Git/GitHub · HTML · CSS · JavaScript" }
  ],
  news: [
    { date: "2026", type: "PUBLICATION", tone: "purple", text: "Published in PLOS ONE: A curated dataset and lightweight deep learning framework for tea leaf disease classification.", link: "https://doi.org/10.1371/journal.pone.0349210" },
    { date: "2026", type: "PUBLICATION", tone: "purple", text: "Published in Data in Brief: A field-acquired tea leaf image dataset for disease and pest-damage classification in Bangladesh.", link: "https://doi.org/10.1016/j.dib.2026.113356" },
    { date: "2026", type: "PUBLICATION", tone: "purple", text: "FieldMaizeLeaf-8: A real-field early vegetative maize leaf stress image dataset from Bangladesh, published in Data in Brief.", link: "https://doi.org/10.1016/j.dib.2026.113337" },
    { date: "2026", type: "PUBLICATION", tone: "purple", text: "Published research on explainable and lightweight deep learning for automated papaya disease classification.", link: "https://doi.org/10.71350/jaiwa.2026163" },
    { date: "2026", type: "DATASET", tone: "teal", text: "RiceLeaf-06-2777, a rice leaf disease and pest damage dataset, is publicly available on Mendeley Data.", link: "https://doi.org/10.17632/4sdw6gstgs.1" },
    { date: "2026", type: "DATASET", tone: "teal", text: "DentalOPG-1550 panoramic dental X-ray dataset is available on Mendeley Data.", link: "https://doi.org/10.17632/rtt726b26d.3" },
    { date: "2026", type: "PROGRAMME", tone: "gold", text: "Participated in the Global Student Leadership Program 2026 at Daegu Health College, South Korea.", link: "" },
    { date: "2026", type: "PROGRAMME", tone: "gold", text: "Participated in the Electric Vehicle Communication Practice Program at Kyungnam College of Information & Technology, Busan, South Korea.", link: "" },
    { date: "2025", type: "PROGRAMME", tone: "gold", text: "Participated in Beihang International Summer School – AI Photonic at Beihang University, Hangzhou, China.", link: "" },
    { date: "2024–25", type: "ACADEMIC", tone: "coral", text: "Completed an Erasmus+ semester exchange at Iskenderun Technical University, Türkiye.", link: "" }
  ]
};