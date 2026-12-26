const papers = [
  {
    "id": 11,
    "title": "DAC-MACE: Context-Conditioned Expert Routing for Compact Scene Coordinate Regression in Camera Relocalization",
    "authors": "Dingying Fan, Mingkai Liu, Haohua Que, Haojia Gao, Xianliang Huang, Qian Zhang, Xueqian Wang, Fei Qiao",
    "year": 2026,
    "venue": "arXiv preprint",
    "short": "Preprint",
    "topic": "Localization",
    "pic": "research/11-3.jpg",
    "links": {
      "arXiv": "https://arxiv.org/abs/2611.10263",
      "PDF": "https://arxiv.org/pdf/2611.10263"
    }
  },
  {
    "id": 12,
    "title": "RayCo4D: Ray-Conditioned Continuous Motion Model for Monocular 4D Dynamic Reconstruction",
    "authors": "Yuanxiang Ni, Xianliang Huang, Ruihan Hou, Feng Xie, Hao Zhang",
    "year": 2026,
    "venue": "arXiv preprint",
    "short": "Preprint",
    "topic": "World models",
    "pic": "research/12-10.png",
    "links": {
      "arXiv": "https://arxiv.org/abs/2610.28351",
      "PDF": "https://arxiv.org/pdf/2610.28351"
    }
  },
  {
    "id": 13,
    "title": "Think Locally, Refine Globally for Memory-Efficient 3D Reconstruction",
    "authors": "Jingke Zhou, Chenhang Ma, Zhizhou Zhong, Mingkai Liu, Zhuang Zhou, Yicheng Ji, Binghua Su, Bo Cai, Xianliang Huang",
    "year": 2026,
    "venue": "arXiv preprint",
    "short": "Preprint",
    "topic": "3D vision",
    "pic": "research/13-3.jpg",
    "links": {
      "arXiv": "https://arxiv.org/abs/2609.21437",
      "PDF": "https://arxiv.org/pdf/2609.21437"
    }
  },
  {
    "id": 14,
    "title": "Bench2Dex: Benchmarking Visuo-Tactile Bimanual Dexterous Manipulation Across Dexterous Hands",
    "authors": "Zhenjie Yang, Yideng Zhang, Dongjie Zhang, Chenyu Jiang, Xianshuai Liu, Yufeng Li, Zuhao Ge, Xingyu Jiao, Zheng Zhang, Kaiyu He, He Wang, Yuwen Zhong, Yi Deng, Muyun Jiang, Xianliang Huang, Haisheng Su, Donghang Zhang, Jian Zhang, Xue Yang, Hongyang Li, Zuxuan Wu, Yu-Gang Jiang, Xiaosong Jia, Junchi Yan",
    "year": 2026,
    "venue": "arXiv preprint",
    "short": "Preprint",
    "topic": "Robotics",
    "pic": "research/bench.png",
    "links": {
      "arXiv": "https://arxiv.org/abs/2609.15726",
      "Project": "https://bench2dex.github.io/",
      "Code": "https://github.com/Bench2Dex/Bench2Dex",
      "PDF": "https://arxiv.org/pdf/2609.15726"
    }
  },
  {
    "id": 5,
    "title": "OV3DSeg-VGGT: Open-Vocabulary 3D Segmentation with Visual Geometry-Grounded Transformers",
    "authors": "Jingke Zhou, Xianliang Huang, Yixin Ren, Dikai Fan, Shengyu Gu, Bin Tian, Xiao Liu, Tianjia Shao",
    "year": 2026,
    "venue": "Visual Informatics",
    "short": "Visual Informatics",
    "topic": "3D vision",
    "pic": null,
    "links": {
      "Paper": "https://doi.org/10.1016/j.visinf.2026.100311"
    }
  },
  {
    "id": 6,
    "title": "CoGeo-GS: Concept-Driven and Geometry-Aware Multi-Object Removal in 3D Scenes",
    "authors": "Yuanxiang Ni, Xianliang Huang, Chenhang Ma, Chen Xiao, Yuewen Ma, Ruxin Wang, Hao Zhang",
    "year": 2026,
    "venue": "IEEE International Conference on Multimedia and Expo (ICME)",
    "short": "ICME",
    "topic": "Scene editing",
    "pic": null,
    "links": {
      "Paper": "https://doi.org/10.1109/ICME66108.2026.11791737"
    }
  },
  {
    "id": 3,
    "title": "Semantic-Guided Progressive Object Removal with Gaussian Splatting",
    "authors": "Xianliang Huang, Chen Xiao, Yuanxiang Ni, Guanming Liu, Mingkai Liu, Dikai Fan, Xiao Liu, Hao Zhang",
    "year": 2026,
    "venue": "IEEE International Conference on Robotics and Automation (ICRA)",
    "short": "ICRA",
    "topic": "Scene editing",
    "pic": "research/3-3.jpg",
    "links": {
      "Project": "data/ICRA26-semantic-guided-progressive/",
      "arXiv": "https://arxiv.org/abs/2607.04144",
      "PDF": "data/ICRA26-semantic-guided-progressive/ICRA2026__Semantic_Guided_Progressive_Object_Removal__camera_ready_version_.pdf"
    }
  },
  {
    "id": 4,
    "title": "MACE: Mixture-of-Experts Accelerated Coordinate Encoding for Large-Scale Scene Localization and Rendering",
    "authors": "Mingkai Liu, Dikai Fan, Haohua Que, Haojia Gao, Xiao Liu, Shuxue Peng, Meixia Lin, Shengyu Gu, Ruicong Ye, Wanli Qiu, Handong Yao, Ruopeng Zhang, Xianliang Huang",
    "year": 2026,
    "venue": "IEEE International Conference on Robotics and Automation (ICRA)",
    "short": "ICRA",
    "topic": "Localization",
    "pic": "research/4-3.jpg",
    "links": {
      "Project": "data/MACE/",
      "Paper": "https://doi.org/10.1109/ICRA57385.2026.11696040",
      "arXiv": "https://arxiv.org/abs/2510.14251",
      "PDF": "data/MACE/MACE.pdf"
    }
  },
  {
    "id": 15,
    "title": "ACEsplat: Accelerated 3D Gaussian Scene Regression via RGB and Poses Only",
    "authors": "Mingkai Liu, Haohua Que, Dikai Fan, Haojia Gao, Tianle Zhu, Handong Yao, Qian Zhang, Ruopeng Zhang, Xianliang Huang, Fei Qiao",
    "year": 2026,
    "venue": "arXiv preprint",
    "short": "Preprint",
    "topic": "3D vision",
    "pic": "research/15-5.jpg",
    "links": {
      "arXiv": "https://arxiv.org/abs/2606.22091",
      "PDF": "https://arxiv.org/pdf/2606.22091"
    }
  },
  {
    "id": 16,
    "title": "IntPro: Context-Aware Intent Inference via Selective Retrieval from User History",
    "authors": "Guanming Liu, Meng Wu, Peng Zhang, Yu Zhang, Yubo Shu, Xianliang Huang, Kainan Tu, Ning Gu, Liuxin Zhang, Qianying Wang, Tun Lu",
    "year": 2026,
    "venue": "arXiv preprint",
    "short": "Preprint",
    "topic": "Language",
    "pic": "research/16-1.jpg",
    "links": {
      "arXiv": "https://arxiv.org/abs/2603.03325",
      "PDF": "https://arxiv.org/pdf/2603.03325"
    }
  },
  {
    "id": 0,
    "title": "NeRF-MIR: Toward High-Quality Restoration of Masked Images With Neural Radiance Fields",
    "authors": "Xianliang Huang, Zhizhou Zhong, Shuhang Chen, Yi Xu, Jihong Guan, Shuigeng Zhou",
    "year": 2026,
    "venue": "IEEE Transactions on Neural Networks and Learning Systems",
    "short": "IEEE TNNLS",
    "topic": "Scene editing",
    "pic": "research/0-11.jpg",
    "links": {
      "Project": "data/nerf-mir/",
      "Paper": "https://doi.org/10.1109/TNNLS.2026.3651302",
      "PDF": "data/nerf-mir/NeRF-MIR.pdf"
    }
  },
  {
    "id": 2,
    "title": "A Focused Human Body Model for Accurate Anthropometric Measurements Extraction",
    "authors": "Shuhang Chen, Xianliang Huang, Zhizhou Zhong, Jihong Guan, Shuigeng Zhou",
    "year": 2025,
    "venue": "CVPR",
    "short": "CVPR",
    "topic": "Human modeling",
    "pic": "research/2-10.jpg",
    "links": {
      "Project": "data/focused-human-body/",
      "Paper": "https://openaccess.thecvf.com/content/CVPR2025/html/Chen_A_Focused_Human_Body_Model_for_Accurate_Anthropometric_Measurements_Extraction_CVPR_2025_paper.html",
      "PDF": "data/focused-human-body/A_Focused_Human_Body_Model_for_Accurate_Anthropometric_Measurements_Extraction_CVPR_2025_paper.pdf"
    }
  },
  {
    "id": 8,
    "title": "Hi-NeRF: Hybridizing 2D Inpainting with Neural Radiance Fields for 3D Scene Inpainting",
    "authors": "Xianliang Huang, Shuhang Chen, Zhizhou Zhong, Jiajie Gou, Jihong Guan, Shuigeng Zhou",
    "year": 2024,
    "venue": "ACCV",
    "short": "ACCV",
    "topic": "Scene editing",
    "pic": "research/8-2.jpg",
    "links": {
      "Project": "data/hi-nerf/",
      "Paper": "https://openaccess.thecvf.com/content/ACCV2024/html/Huang_Hi-NeRF_Hybridizing_2D_Inpainting_with_Neural_Radiance_Fields_for_3D_ACCV_2024_paper.html",
      "PDF": "data/hi-nerf/Huang_Hi-NeRF_Hybridizing_2D_Inpainting_with_Neural_Radiance_Fields_for_3D_ACCV_2024_paper.pdf"
    }
  },
  {
    "id": 1,
    "title": "IDDR-NGP: Incorporating Detectors for Distractor Removal with Instant Neural Radiance Field",
    "authors": "Xianliang Huang, Jiajie Gou, Shuhang Chen, Zhizhou Zhong, Jihong Guan, Shuigeng Zhou",
    "year": 2023,
    "venue": "ACM Multimedia",
    "short": "ACM MM",
    "topic": "Scene editing",
    "pic": "research/../academic_homepage/assets/publications/iddr-ngp.png",
    "links": {
      "Project": "data/iddr-ngp/",
      "Paper": "https://dl.acm.org/doi/abs/10.1145/3581783.3612045",
      "PDF": "data/iddr-ngp/IDDR-NGP.pdf"
    }
  },
  {
    "id": 7,
    "title": "DR-Net: A Multi-View Face Synthesis Network Driven by Dual Representation",
    "authors": "Xianliang Huang, Yining Lang, Ying Guo, Yuan He, Hui Xue, Li Zhao, Shuigeng Zhou",
    "year": 2023,
    "venue": "IEEE International Conference on Multimedia and Expo (ICME)",
    "short": "ICME",
    "topic": "Human modeling",
    "pic": "research/7-1.jpg",
    "links": {
      "Project": "data/ICME-DR-Net/",
      "Paper": "https://ieeexplore.ieee.org/abstract/document/10219741",
      "PDF": "data/ICME-DR-Net/ICME_2023_DR_Net_Camera_ready_version_.pdf"
    }
  },
  {
    "id": 10,
    "title": "Fast and Reliable Reconstruction of 3-D Arbitrary Anisotropic Objects Buried in Layered Media by Cascaded Inverse Solvers",
    "authors": "Xianliang Huang, Jiawen Li, Jianliang Zhuo, Feng Han, Qinghuo Liu",
    "year": 2021,
    "venue": "IEEE Geoscience and Remote Sensing Letters",
    "short": "IEEE GRSL",
    "topic": "Inverse problems",
    "pic": "research/10-2.jpg",
    "links": {
      "Paper": "https://doi.org/10.1109/LGRS.2021.3076433",
      "PDF": "data/papers/Fast and Reliable Reconstruction of 3-D Arbitrary.pdf"
    }
  },
  {
    "id": 9,
    "title": "Hybrid Electromagnetic Inversion of 3-D Irregular Scatterers Embedded in Layered Media by VBIM and MET",
    "authors": "Xianliang Huang, Jiawen Li, Yanjin Chen, Feng Han, Qinghuo Liu",
    "year": 2020,
    "venue": "IEEE Transactions on Antennas and Propagation",
    "short": "IEEE TAP",
    "topic": "Inverse problems",
    "pic": "research/9-0.jpg",
    "links": {
      "Project": "data/hybrid-em-inversion/",
      "Paper": "https://ieeexplore.ieee.org/document/9062553",
      "PDF": "data/hybrid-em-inversion/MET-hxl.pdf"
    }
  }
];
