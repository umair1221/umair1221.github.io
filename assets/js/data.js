/* =====================================================================
   SITE CONTENT — edit this file to update news and publications.
   Layout and BibTeX are generated from it.

   The site shows only main papers. The full list lives in the CV and on
   Google Scholar. Do not add under-review work here unless it is public
   (e.g. on arXiv), and never name the venue it is under review at.

   Publication fields
     id        short unique key (also used for BibTeX)
     title, authors ("Umair Nawaz" is highlighted; "*" = equal, "…" elides)
     venue     badge label            venueFull  longer name
     year      number                 type  conference | journal | workshop | preprint
     award     optional highlight badge
     featured  true → card with figure; false → one line in the list
     thumb     image in assets/thumbs/ (16:10)
     tldr      one-line plain-language summary (featured papers)
     links     { paper, arxiv, page, project, code, press }
   ===================================================================== */

window.SITE = {
  updated: "December 2026",
  scholar: { citations: 421, hindex: 11, asOf: "Dec 2026" }
};

/* News: newest first. "date" is shown as-is. Months are approximate
   where the CV gives only the year. */
window.NEWS = [
  { date: "Dec 2026", html: "<b>DARC</b> accepted at <b>ICLR 2027</b>. It decides when a video world model can predict its own output instead of recomputing it, and runs <span class=\"nw\">2.4-3.0×</span> faster on a Jetson AGX Thor. <a href=\"https://umair1221.github.io/DARC-page/\">Project page</a> · <a href=\"https://github.com/umair1221/DARC\">Code</a>" },
  { date: "Sep 2026", html: "<b>MedCache</b> accepted at <b>NeurIPS 2026</b>. It brings training-free caching to fast medical video generation. <a href=\"https://ufaqkhan.github.io/MedCache-Website/\">Project page</a>" },
  { date: "Jul 2026", html: "<b>WorldCache</b> accepted at <b>ECCV 2026</b>. <a href=\"https://umair1221.github.io/World-Cache/\">Project page</a> · <a href=\"https://github.com/umair1221/WorldCache\">Code</a>" },
  { date: "Jun 2026", html: "<b>Keep It Frozen</b> presented as a <b>Highlight</b> at <b>CVPR 2026</b>, and <b>MedObvious</b> accepted at <b>MICCAI 2026</b>." },
  { date: "Apr 2026", html: "Calibration-aware semi-supervised fetal head segmentation accepted at <b>MIDL 2026</b>." },
  { date: "Mar 2026", html: "Released <b>WorldCache</b> with code. Co-organizing the <a href=\"https://mi4medfm.github.io/2026/\">MI4MedFM workshop</a> at <b>MICCAI 2026</b>." },
  { date: "Jan 2026", html: "<b>Agent-X</b>, a benchmark for multi-step multimodal reasoning, accepted at <b>ICLR 2026</b>." },
  { date: "Aug 2025", html: "Started my <b>PhD in Computer Vision</b> at MBZUAI on a fully funded scholarship." },
  { date: "Jan 2025", html: "<b>AgriCLIP</b> presented at <b>COLING 2025</b> in Abu Dhabi." },
  { date: "Oct 2024", html: "<b>Best Paper Award</b> at the CaPTion workshop, MICCAI 2024." }
];

window.PUBS = [
  /* ---------------------------- featured ---------------------------- */
  {
    id: "nawaz2027darc", year: 2027, type: "conference", featured: true,
    title: "Accelerating Video World Models at the Edge via Defect-Adaptive Reanchoring",
    authors: ["Umair Nawaz", "Ufaq Khan", "Abdelrahman M. Shaker", "Muhammad Haris Khan", "Salman Khan", "Fahad Shahbaz Khan"],
    venue: "ICLR 2027", venueFull: "International Conference on Learning Representations",
    thumb: "darc.jpg",
    tldr: "DARC lets a video world model predict its own output instead of recomputing it, and calls the model again when its last prediction proves too wrong. 2.4-3.0× faster on a Jetson AGX Thor, without retraining.",
    links: { paper: "https://openreview.net/pdf?id=7lPelnWkM5", project: "https://umair1221.github.io/DARC-page/", code: "https://github.com/umair1221/DARC" }
  },
  {
    id: "nawaz2026worldcache", year: 2026, type: "conference", featured: true,
    title: "WorldCache: Content-Aware Caching for Accelerated Video World Models",
    authors: ["Umair Nawaz", "Ahmed Heakl", "Ufaq Khan", "Abdelrahman Shaker", "Salman Khan", "Fahad Shahbaz Khan"],
    venue: "ECCV 2026", venueFull: "European Conference on Computer Vision",
    thumb: "worldcache.jpg",
    tldr: "Reuses computation only where motion and salient content allow it, and blends what it skips. About 2.3× faster world-model video generation without retraining.",
    links: { paper: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/14144.pdf", project: "https://umair1221.github.io/World-Cache/", code: "https://github.com/umair1221/WorldCache", page: "https://eccv.ecva.net/virtual/2026/poster/5908" }
  },
  {
    id: "khan2026medcache", year: 2026, type: "conference", featured: true,
    title: "MedCache: Training-Free Spatially Aware Caching for Accelerated Medical Video Generation",
    authors: ["Ufaq Khan", "Umair Nawaz", "Sathira Silva", "Numan Saeed", "Muhammad Umer Sheikh", "Muhammad Bilal", "Junaid Qadir", "Lena Maier-Hein", "Yutong Xie", "Muhammad Haris Khan"],
    venue: "NeurIPS 2026", venueFull: "Conference on Neural Information Processing Systems",
    thumb: "medcache-method.jpg",
    tldr: "Brings caching to medical video generation, deciding region by region where reuse is safe, with up to 3.8× faster generation.",
    links: { paper: "https://openreview.net/pdf?id=nJdSfl9uaK", project: "https://ufaqkhan.github.io/MedCache-Website/", page: "https://neurips.cc/virtual/2026/loc/sydney/poster/149788" }
  },
  {
    id: "ashraf2026agentx", year: 2026, type: "conference", featured: true,
    title: "Agent-X: Evaluating Deep Multimodal Reasoning in Vision-Centric Agentic Tasks",
    authors: ["Tajamul Ashraf", "Amal Saqib", "Hanan Ghani", "…", "Umair Nawaz", "…", "Fahad Shahbaz Khan", "Rao Muhammad Anwer", "Salman Khan"],
    venue: "ICLR 2026", venueFull: "International Conference on Learning Representations",
    thumb: "agentx.jpg",
    tldr: "Tests whether multimodal agents can reason over several steps with tools, judging each reasoning step and tool call as well as the final answer.",
    links: { arxiv: "https://arxiv.org/abs/2505.24876", code: "https://github.com/mbzuai-oryx/Agent-X" }
  },
  {
    id: "nawaz2025agriclip", year: 2025, type: "conference", featured: true,
    title: "AgriCLIP: Adapting CLIP for Agriculture and Livestock via Domain-Specialized Cross-Model Alignment",
    authors: ["Umair Nawaz", "Muhammad Awais", "Hanan Gani", "Muzammal Naseer", "Fahad Shahbaz Khan", "Salman Khan", "Rao Muhammad Anwer"],
    venue: "COLING 2025", venueFull: "International Conference on Computational Linguistics",
    thumb: "agriclip.jpg",
    tldr: "A vision-language model for crops and livestock, built on 600,000 image-text pairs, that improves zero-shot recognition of fine-grained agricultural classes.",
    links: { paper: "https://aclanthology.org/2025.coling-main.644/", arxiv: "https://arxiv.org/abs/2410.01407", code: "https://github.com/umair1221/AgriCLIP" }
  },
  {
    id: "khan2026keepitfrozen", year: 2026, type: "conference", featured: true,
    title: "Keep It Frozen: Domain-Routed Conditional Residual Modulation for Multi-Domain Vision Transformers",
    authors: ["Ufaq Khan", "Umair Nawaz", "Massimo Caputo", "Muhammad Bilal", "Junaid Qadir", "Muhammad Haris Khan"],
    venue: "CVPR 2026", venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
    award: "Highlight", thumb: "dcrm.jpg",
    tldr: "One frozen vision transformer serves natural and medical images by routing each input to small generated residuals.",
    links: { page: "https://cvpr.thecvf.com/virtual/2026/poster/38145", project: "https://ufaqkhan.github.io/DCRM-Website/", code: "https://github.com/Ufaqkhan/DCRM-ViT" }
  },
  {
    id: "ding2026modalities", year: 2026, type: "preprint", featured: true,
    title: "Not All Modalities Are Equal: Instruction-Aware Gating for Multimodal Videos",
    authors: ["Bonan Ding", "Umair Nawaz", "Ufaq Khan", "Abdelrahman M. Shaker", "Muhammad Haris Khan", "Jiale Cao", "Jin Xie", "Fahad Shahbaz Khan"],
    venue: "arXiv 2026", venueFull: "arXiv preprint 2605.26232",
    thumb: "unimvu.jpg",
    tldr: "Video, audio and depth do not matter equally for every question, so the model weighs each modality according to the instruction.",
    links: { arxiv: "https://arxiv.org/abs/2605.26232" }
  },

  /* ---------------------------- more ---------------------------- */
  {
    id: "khan2026medobvious", year: 2026, type: "conference",
    title: "MedObvious: Exposing the Medical Moravec's Paradox in VLMs via Clinical Triage",
    authors: ["Ufaq Khan", "Umair Nawaz", "L. D. M. S. Sai Teja", "Numan Saeed", "Muhammad Bilal", "Yutong Xie", "Mohammad Yaqub", "Muhammad Haris Khan"],
    venue: "MICCAI 2026", venueFull: "Medical Image Computing and Computer Assisted Intervention",
    links: { arxiv: "https://arxiv.org/abs/2603.23501", project: "https://ufaqkhan.github.io/MedObvious-Website/" }
  },
  {
    id: "khan2026fetalhead", year: 2026, type: "conference",
    title: "Calibration-Aware Semi-Supervised Fetal Head Segmentation with Boundary-Positive Contrast",
    authors: ["Ufaq Khan", "Umair Nawaz", "Tajamul Ashraf", "…", "Muhammad Haris Khan"],
    venue: "MIDL 2026", venueFull: "Medical Imaging with Deep Learning",
    links: { paper: "https://proceedings.mlr.press/v315/khan26a.html", project: "https://ufaqkhan.github.io/UltraSemiNet-page/" }
  },
  {
    id: "khan2026surgicalreview", year: 2026, type: "journal",
    title: "Surgical Scene Understanding in the Era of Foundation AI Models: A Comprehensive Review",
    authors: ["Ufaq Khan", "Umair Nawaz", "Adnan Qayyum", "Insha Baig", "Mahmood Alam", "Shazad Q. Ashraf", "Yutong Xie", "Muhammad Haris Khan", "Muhammad Bilal", "Junaid Qadir"],
    venue: "IEEE Access", venueFull: "IEEE Access",
    links: { paper: "https://doi.org/10.1109/ACCESS.2026.3729436", arxiv: "https://arxiv.org/abs/2502.14886", project: "https://ufaqkhan.github.io/Awesome-Surgical-Scene-Understanding/" }
  },
  {
    id: "nawaz2025agrisurvey", year: 2025, type: "preprint",
    title: "AI in Agriculture: A Survey of Deep Learning Techniques for Crops, Fisheries and Livestock",
    authors: ["Umair Nawaz", "Muhammad Zaigham Zaheer", "Ufaq Khan", "Fahad Shahbaz Khan", "Hisham Cholakkal", "Salman Khan", "Rao Muhammad Anwer"],
    venue: "arXiv 2025", venueFull: "arXiv preprint 2507.22101",
    links: { arxiv: "https://arxiv.org/abs/2507.22101", code: "https://github.com/umair1221/AI-in-Agriculture" }
  },
  {
    id: "khan2024deepskinformer", year: 2024, type: "conference",
    title: "DeepSkinFormer: Skin Lesion Segmentation Using Hierarchical Transformers and Edge Enhancement",
    authors: ["Umair Nawaz*", "Ufaq Khan*", "Mustaqeem Khan", "Abdulmotaleb El Saddik", "Wail Gueaieb"],
    venue: "ICIP 2024", venueFull: "IEEE International Conference on Image Processing",
    links: { paper: "https://ieeexplore.ieee.org/abstract/document/10647899" }
  },
  {
    id: "khan2020plant", year: 2020, type: "journal",
    title: "Real-Time Plant Health Assessment via Implementing Cloud-Based Scalable Transfer Learning on AWS DeepLens",
    authors: ["Asim Khan", "Umair Nawaz", "Anwaar Ulhaq", "Randall W. Robinson"],
    venue: "PLOS ONE", venueFull: "PLOS ONE 15(12)",
    links: { paper: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0243243" }
  }
];
