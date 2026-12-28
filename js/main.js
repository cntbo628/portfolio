(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.querySelector(".bobo-chau-portfolio");
    if (!root) return;

    // Proportionally scale the portfolio stage to fit narrower viewports without
    // distorting images, and compensate the wrapper height to avoid blank gaps.
    const designWidth = Math.max(root.scrollWidth || root.offsetWidth || 1440, 1);
    let scaleRaf = null;

const updateViewportScale = () => {
  scaleRaf = null;
  const availableWidth = document.documentElement.clientWidth || window.innerWidth;

  if (availableWidth <= 900) {
    root.style.transform = "none";
    if (root.parentElement) {
      root.parentElement.style.height = "auto";
    }
    return;
  }

  const scale = Math.min(1, availableWidth / designWidth);
  root.style.transform = `scale(${scale})`;

  if (root.parentElement) {
    root.parentElement.style.height = `${Math.ceil(root.offsetHeight * scale)}px`;
  }
};

    const scheduleScaleUpdate = () => {
      if (scaleRaf !== null) return;
      scaleRaf = window.requestAnimationFrame(updateViewportScale);
    };

    updateViewportScale();
    window.addEventListener("resize", scheduleScaleUpdate, { passive: true });
    window.addEventListener("orientationchange", scheduleScaleUpdate, { passive: true });

    const projectData = {
      playground: {
        context: "Landscape Studio\nThe University of Hong Kong",
        image: "img/info-playground.png",
        title: "Redesigning Third Street Playground",
        description: "Pocket spaces in old urban areas of Hong Kong are characterized by standard play equipment, strict demarcation of activities and borders. By superimposing a case study of playground design that prioritizes experiences of nature and adventure, this design softens the boundaries by landforms, constructive play and textures that weave into the surrounding urban fabric.",
        tags: "Landscape design | Play | Public space"
      },
      village: {
        context: "Interdisciplinary course (Coursework completed with Lincoln Chan and Ryan Wong)\nThe University of Hong Kong",
        image: "img/info-village.png",
        title: "Reimagining Dialogue Between New Villagers",
        description: "As revitalization programmes launched, the vacant houses of historical Lai Chi Wo Village, where many original occupants had moved out, have now been populated by new villagers. In this project, the daily routine of three artists (coded as WD, HM, SZ) are studied and documented in a sketch dialogue, which informs the conceptual design of a prototype that mediates interactions between them.",
        tags: "Social Design | Fieldwork | Community"
      },
      contest: {
        context: "Competition Entry (Team: Jason Hilgefort, Zhou Gangy, Bryan Bvyn Wong and Ma On Ki)\nLand+Civilization Compositions (L+CC)",
        image: "img/info-contest.png",
        title: "Community 2050",
        description: "What will IJplein be like in 2050? In this competition entry, we developed a conceptual masterplan that covers six dimensions of future city: sustainability, climate resilience, ecology, preservation, social interaction and transportation. The transformations envisioned are placed onto the current plan of IJplein and further visualized through graphical representations.",
        tags: "Resilience | Urbanism | Design Visualization"
      },
      church: {
        context: "Speculative Design Studio (Coursework completed with Aicha Orsel, Merel van Tienen and Yuree Kang)\nDelft University of Technology",
        image: "img/info-church.png",
        title: "Community after the Waters",
        description: "Protected by dunes, rising water is rarely considered a threat to the church community in Scheveningen. However, if coastal defense fails, the Nieuwe Badkapel is estimated to be flooded to a depth of 5 m. This project takes a speculative approach to present the “what if” scenario: the church is destroyed, the community is displaced and social practices are lost. This provocative scenario aims to broaden the framework of climate resilience where social connections, cultural practices and spirituality are given less consideration than physical or economic infrastructure.",
        tags: "Speculative Design | Climate resilience | Interaction Design"
      },
      ashley: {
        context: "Landscape Design Studio\nThe University of Hong Kong",
        image: "img/info-ashely.png",
        title: "Solidarity Landscape",
        description: "Minority groups’ prolonged resistance against the construction of Nam Yuam Dam, which affects the land and resources that they rely on, has been undermined by authorities and experts’ impact assessments. This project speculates on how solidarity may be achieved between two minority communities -- refugees and an ethnic community living upstream and downstream of the proposed dam. This conceptual design brings together fragmented resistances effort through scenarios backcasting the connections, exchange of resources and interactions involved.",
        tags: "Speculative Design | Environmental Justice"
      },
      weed: {
        context: "Bi-City Biennale of Urbanism/Architecture (UABB), Central Pier, Hong Kong, 2023\nWEEDsilience exhibition team",
        image: "img/info-weed.png",
        title: "WEEDsilience",
        description: "WEEDsilience is an ongoing campaign that challenges definitions of “weed” in landscape practice through public education and raising awareness. Instead of treating naturally occurring plants as defects to get rid of, the problem is reframed to reconsider weeds as natural forms of resilience in urban contexts and reestablish a symbiotic relationship between humans and the more-than-human actors.",
        tags: "Exhibition Design | Sustainability | Resilience | More-than-human Design"
      }
    };

    const researchData = {
      BCI: [
        "Research Project\nDelft University of Technology",
        "Systematic Review on NeuroHCI",
        "Responding to NeuroCHI 2024’s call for a new perspective of HCI considering brain and body as the new interface of interaction, this research project conducts a systematic review on papers in the Brain-computer interface (BCI) field and emerging output modalities, namely electrical muscle stimulation (EMS) and transcranial magnetic stimulation (TMS) from an HCI perspective. Historically, these domains have existed in isolation, with BCI research focusing on input modality and decoding human intent, while EMS and TMS research focused on physiological or clinical applications. This research establishes NeuroHCI as a new framework that connects the fields and traces the critical convergence between neuro-adaptive technologies and broader paradigm shifts within HCI. This includes but not limits to the transformations from active to implicit interaction, and from single modality to multi-modality interaction. This project’s contribution includes:\n\n1. Establishing a theoretical framework for NeuroHCI, which connects fragmented bodies of knowledge in BCI that tends to focus on input technology, and literature of EMS and TMS as output technologies.\n2. Reporting the state of art of BCI, EMS and TMS in terms of human factors, system technology and interaction.\n3. Identifying gaps in the corpus and opportunities for future research and design directions.",
        "Supervisor: Pan Wang\nCo-author: Yijia An, Giovanni De Conti, Giorgia Benedetti"
      ],
      codesign: [
        "Research Project\nDelft University of Technology",
        "Alternative Modalities of Co-design",
        "This research area is approached in two ways concerning i) designers’ use of image-generation AI to facilitate ideation processes, and ii) non-designers’ use of AI in co-design or participatory design practice. Here, designer refers to individual who has received formal training or education of industrial design, vice versa.\n\nFor the first facet, an on-going research project concerns how alternative visualization modality can reduce design fixation caused by high-fidelity renders generated by AI. The project’s contribution includes:\n\n1. Developing a tool with mechanisms that alleviate design fixation during human-AI co-design process.\n2. Validating the effectiveness of the alternative modality in reducing design fixation, supported with quantitative and qualitative data derived from experiments.\n\nMeanwhile, the second research direction explores how technology-mediated modalities, which are especially important in asynchronous participatory design practices, mediate interactions and shape participation of stakeholders without a design background. This project is outlined as a research scheme.",
        "Supervisor: Pan Wang"
      ],
      "urban transition": [
        "Research Project\nDelft University of Technology",
        "Contextualizing Urban Transitions",
        "Urban transitions are frequently governed by meta-narratives such as 'smart cities' and 'sustainability,' which risk imposing homogeneity and disconnection from situated realities. Resisting dominant narratives requires actively reframing how complex systemic problems are defined and addressed. This research area focuses on revealing the underlying socio-spatial structures and dynamics that shape urban environments. In Dar es Salaam, for example, over-congestion is frequently framed solely as an issue of inadequate housing supply. This interpretation obscures systemic failures in urban planning and transportation infrastructure.\n\nTo navigate these urban complexities, this approach investigates how diverse actors, infrastructures, and everyday practices interact, moving away from singular, universal frameworks toward situated knowledge. By integrating pluralistic perspectives and lived experiences into the problem-framing process, this research aims to foster more equitable and resilient urban transitions.\n\nPotential research question: How can socio-technical transition models integrate situated, everyday urbanisms without reducing informal spatial practices to temporary anomalies awaiting formalization?",
        ""
      ],
      "digital community": [
        "Research Project\nDelft University of Technology",
        "Role-ascription and conflicts",
        "As Large Language-model Artificial Intelligence advanced, the design of smart home agents are moving beyond functionality. As your smart home assistants, they are increasingly programmed to communicate in prescribed roles. Meanwhile, prior works have explored conflicts scenarios in smart home environment, but little was known regarding how role settings of AI might influence such conflicts. A qualitative study was conducted to examine how role-ascription of smart home agents affects users’ conflict resolution. This study adopted a research-through-design approach to construct a speculative smart home scenario where 4 different roles of smart home agents are available. Through wizard-of-oz tests and role-playing in a living room setting, participants experienced and reacted to each role. Lastly, transcripts from role-playing sessions and interviews were coded and analyzed.\n\nThe project’s contribution includes:\n\n1. Examining empirically the effect of role-ascription on how users react to conflicts during interaction.\n2. Establishing criteria of consideration when designers assign roles to AI agents.",
        "Supervisor: Nazli Cila\nCo-author: Advaita Jairam, Daphne, E., Swaan, Shruti Bhagwat"
      ]
    };

    const galleryItems = [
      ["elevator", "img/info-elevator.png", "Towards Active Waiting", "Dare to Design Studio\nDelft University of Technology", "In office towers, waiting for elevators is a mundane part of workday. The waiting experience is passive with no opportunities for users to intervene in the process. This prototype turns waiting into an active process through a Rube Goldberg machine mechanism that is embedded with interruptions where users can intervene, and from which their sense of agency can be exercised and regained.", "Interaction Design | Social Design"],
      ["GIS", "img/info-GIS.png", "Spatial Resolution Analysis", "Landscape Media (Coursework completed with Maisy Lai and William Li),\nThe University of Hong Kong", "Through geoprocessing in ArcGIS Pro, vegetation data is derived from satellite images. Then, different spatial resolutions (5 m, 10 m, 30 m) are studied and compared.", "Spatial Analysis | Geomatics"],
      ["daressalaam", "img/info-dar.png", "Towards Bottom-up Transportation Design", "Urban Shelter Studio\nLund University", "The transportation system in Dar es Salaam is rapidly developing in a top-down manner: the BRT network provides high-speed transportation for commuting across districts. However, short-distance transportation still relies on informal transportation such as Dala-dala and Bajaj, and they are crucial for supporting livelihood in “satellite cities” developed by the government to ease congestion and squatting around the city centre. This project focuses on designing space for informal transportation in a neighborhood, and accommodating social interactions around these hotspots.", "Landscape Design | Urbanism | Systemic Design"],
      ["ho-chung", "img/info-hochung.png", "Beast Path", "Landscape Design Studio\nThe University of Hong Kong", "River and coast in Ho Chung valley of Sai Kung have long been seen as resources, back in the days it was the site of salt production, and now it has become a scenic commodity for low-density property development. This project approaches the landscape from a more-than-human design approach, inspired by Strandbeest (Theo Jansen), designing a pavilion that is regenerative and negotiates the relationship between the artificial and the wild.", "Landscape Design | More-than-Human Design"],
      ["genova", "img/info-genova.png", "Unfolding and Re-configuring Values", "Designing for Ecosystem in Transition (Coursework completed with Esther van Dieren)\nDelft University of Technology", "This project began by exploring how a value system is constructed in Genoa. The city struggles between top-down branding for tourism economy transition and bottom-up local narratives. This project unfolds the Aquarium of Genoa, a staple symbol of top-down development and hierarchy, for visitors to reconfigure the elements and establish alternative dynamics.", "Speculative Design | Urban Transition | Critical Design"],
      ["playground", projectData.playground.image, projectData.playground.title, projectData.playground.context, projectData.playground.description, projectData.playground.tags],
      ["village", projectData.village.image, projectData.village.title, projectData.village.context, projectData.village.description, projectData.village.tags],
      ["contest", projectData.contest.image, projectData.contest.title, projectData.contest.context, projectData.contest.description, projectData.contest.tags],
      ["church", projectData.church.image, projectData.church.title, projectData.church.context, projectData.church.description, projectData.church.tags],
      ["ashley", projectData.ashley.image, projectData.ashley.title, projectData.ashley.context, projectData.ashley.description, projectData.ashley.tags],
      ["weed", projectData.weed.image, projectData.weed.title, projectData.weed.context, projectData.weed.description, projectData.weed.tags]
    ];

    // Scroll to the beginning of the gallery section when clicking "Full gallery of projects ▼".
    const galleryJump = root.querySelector(".element-DESIGN-PROJECTS");
    const gallerySection = root.querySelector(".gallery");
    if (galleryJump && gallerySection) {
      galleryJump.style.cursor = "pointer";
      galleryJump.setAttribute("role", "button");
      galleryJump.setAttribute("tabindex", "0");
      const scrollToGallery = () => gallerySection.scrollIntoView({ behavior: "smooth", block: "start" });
      galleryJump.addEventListener("click", scrollToGallery);
      galleryJump.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); scrollToGallery(); }
      });
    }

    // Gallery modal mounted on document.body so CSS transform scaling never shifts fixed centering.
    const galleryModal = document.createElement("div");
    galleryModal.className = "portfolio-detail-modal";
    galleryModal.setAttribute("aria-hidden", "true");
    galleryModal.innerHTML = `
      <div class="info-panel">
        <div class="info-panel-header">
          <p class="info-panel-context"></p>
          <button type="button" class="slideshow-panel-close" aria-label="Close project information">&times;</button>
        </div>
        <div class="info-panel-image-wrap"><img class="info-panel-image" alt=""></div>
        <h3 class="info-panel-title"></h3>
        <p class="info-panel-description"></p>
        <div class="info-panel-tags"></div>
      </div>`;
    document.body.appendChild(galleryModal);

    const galleryFields = {
      context: galleryModal.querySelector(".info-panel-context"),
      image: galleryModal.querySelector(".info-panel-image"),
      title: galleryModal.querySelector(".info-panel-title"),
      description: galleryModal.querySelector(".info-panel-description"),
      tags: galleryModal.querySelector(".info-panel-tags")
    };

    function openGalleryDetail(info) {
      galleryFields.context.textContent = info.context || "PROJECT_CONTEXT_PLACEHOLDER";
      galleryFields.image.src = info.image || "";
      galleryFields.image.alt = info.title || "Project image";
      galleryFields.title.textContent = info.title || "PROJECT_TITLE_PLACEHOLDER";
      galleryFields.description.textContent = info.description || "PROJECT_DESCRIPTION_PLACEHOLDER";
      galleryFields.tags.textContent = info.tags || "TAG_1_PLACEHOLDER | TAG_2_PLACEHOLDER";
      galleryModal.classList.add("is-open");
      galleryModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("project-panel-open");
      galleryModal.querySelector(".slideshow-panel-close").focus();
    }

    function closeGalleryDetail() {
      galleryModal.classList.remove("is-open");
      galleryModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("project-panel-open");
    }
    galleryModal.querySelector(".slideshow-panel-close").addEventListener("click", closeGalleryDetail);
    galleryModal.addEventListener("click", event => { if (event.target === galleryModal) closeGalleryDetail(); });

    // Research modal mounted on document.body (header, title, text description, and footer only; no image).
    const researchModal = document.createElement("div");
    researchModal.className = "portfolio-detail-modal is-research-detail";
    researchModal.setAttribute("aria-hidden", "true");
    researchModal.innerHTML = `
      <div class="info-panel research-info-panel">
        <div class="info-panel-header">
          <p class="info-panel-context"></p>
          <button type="button" class="slideshow-panel-close" aria-label="Close research information">&times;</button>
        </div>
        <h3 class="info-panel-title"></h3>
        <div class="info-panel-description"></div>
        <p class="research-credits"></p>
      </div>`;
    document.body.appendChild(researchModal);

    const researchFields = {
      context: researchModal.querySelector(".info-panel-context"),
      title: researchModal.querySelector(".info-panel-title"),
      description: researchModal.querySelector(".info-panel-description"),
      tags: researchModal.querySelector(".research-credits")
    };

    function renderLines(container, text) {
      const lines = String(text || "")
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean);
      container.replaceChildren(
        ...lines.flatMap((line, index) => index === 0 ? [line] : [document.createElement("br"), line])
      );
    }

    function renderResearchDescription(container, text) {
      const paragraphs = String(text || "")
        .split(/\n+/)
        .map(part => part.trim())
        .filter(Boolean);
      container.replaceChildren(
        ...paragraphs.map(line => {
          const p = document.createElement("p");
          p.textContent = line;
          return p;
        })
      );
    }

    function openResearchDetail(info) {
      renderLines(researchFields.context, info.context || "");
      researchFields.title.textContent = info.title || "";
      renderResearchDescription(researchFields.description, info.description || "");
      if (info.tags) {
        renderLines(researchFields.tags, info.tags);
        researchFields.tags.style.display = "";
      } else {
        researchFields.tags.replaceChildren();
        researchFields.tags.style.display = "none";
      }
      researchModal.classList.add("is-open");
      researchModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("project-panel-open");
      researchModal.querySelector(".slideshow-panel-close").focus();
    }

    function closeResearchDetail() {
      researchModal.classList.remove("is-open");
      researchModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("project-panel-open");
    }
    researchModal.querySelector(".slideshow-panel-close").addEventListener("click", closeResearchDetail);
    researchModal.addEventListener("click", event => { if (event.target === researchModal) closeResearchDetail(); });

    // Existing featured-project slideshow and its original information panel.
    const slideshow = root.querySelector(".project-slideshow");
    const banners = slideshow ? Array.from(slideshow.querySelectorAll(
      ".banner-playground, .banner-village, .banner-contest, .banner-church, .banner-ashley, .banner-weed"
    )) : [];
    const panel = root.querySelector(".info-panel-slideshow");
    if (banners.length && panel) {
      if (panel.parentElement !== document.body) {
        document.body.appendChild(panel);
      }
      const panelHeader = panel.querySelector(".info-panel-header");
      let closeButton = panel.querySelector(".slideshow-panel-close");
      if (!closeButton) {
        closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.className = "slideshow-panel-close";
        closeButton.setAttribute("aria-label", "Close project information");
        closeButton.textContent = "×";
        (panelHeader || panel.querySelector(".info-panel")).appendChild(closeButton);
      }
      let activeIndex = Math.max(0, banners.findIndex(b => b.classList.contains("banner-playground")));
      let panelIsOpen = false;
      let timer = null;
      const rotationInterval = 3000;

      const showBanner = index => {
        activeIndex = (index + banners.length) % banners.length;
        banners.forEach((banner, i) => {
          const active = i === activeIndex;
          banner.classList.toggle("is-active", active);
          banner.classList.remove("is-masked");
          banner.setAttribute("aria-hidden", String(!active));
        });
      };
      const stopRotation = () => { if (timer !== null) { window.clearInterval(timer); timer = null; } };
      const startRotation = () => {
        stopRotation();
        if (!panelIsOpen && banners.length > 1) timer = window.setInterval(() => showBanner(activeIndex + 1), rotationInterval);
      };
      const closeSlideshowPanel = () => {
        panelIsOpen = false;
        panel.classList.remove("is-open");
        panel.setAttribute("aria-hidden", "true");
        document.body.classList.remove("project-panel-open");
        startRotation();
      };
      const openSlideshowPanel = () => {
        panelIsOpen = true;
        stopRotation();
        const key = banners[activeIndex].dataset.project || "";
        const info = projectData[key] || {};
        panel.dataset.project = key;
        panel.querySelector(".info-panel-context").textContent = info.context || "PROJECT_CONTEXT_PLACEHOLDER";
        const image = panel.querySelector(".info-panel-image");
        image.src = info.image || "";
        image.alt = info.title || "Project image";
        panel.querySelector(".info-panel-title").textContent = info.title || "PROJECT_TITLE_PLACEHOLDER";
        panel.querySelector(".info-panel-description").textContent = info.description || "PROJECT_DESCRIPTION_PLACEHOLDER";
        panel.querySelector(".info-panel-tags").textContent = info.tags || "TAG_1_PLACEHOLDER | TAG_2_PLACEHOLDER";
        panel.classList.add("is-open");
        panel.setAttribute("aria-hidden", "false");
        document.body.classList.add("project-panel-open");
      };
      closeButton.addEventListener("click", closeSlideshowPanel);
      panel.addEventListener("click", event => { if (event.target === panel) closeSlideshowPanel(); });
      banners.forEach((banner, index) => {
        banner.addEventListener("mouseenter", () => { if (!panelIsOpen) { showBanner(index); banner.classList.add("is-masked"); } });
        banner.addEventListener("mouseleave", () => banner.classList.remove("is-masked"));
        banner.addEventListener("click", () => { if (!panelIsOpen) { showBanner(index); openSlideshowPanel(); } });
      });
      showBanner(activeIndex);
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
      startRotation();
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && panelIsOpen) closeSlideshowPanel();
      });
    }

    // Research cards open a research detail panel (no image) on click or keyboard activation.
    root.querySelectorAll("[data-project]").forEach(card => {
      const key = card.dataset.project;
      if (!researchData[key]) return;
      card.classList.add("has-detail-panel");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-haspopup", "dialog");
      const data = researchData[key];
      const info = { context: data[0], title: data[1], description: data[2], tags: data[3] };
      card.addEventListener("click", () => openResearchDetail(info));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openResearchDetail(info); }
      });
    });

    // Gallery cards: the two existing images remain untouched; click either to open project details.
    galleryItems.forEach(([className, image, title, context, description, tags]) => {
      const card = root.querySelector(".gallery-slot > ." + className);
      if (!card) return;
      card.classList.add("has-detail-panel");
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-haspopup", "dialog");
      const info = { context, image, title, description, tags };
      card.addEventListener("click", () => openGalleryDetail(info));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openGalleryDetail(info); }
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        if (galleryModal.classList.contains("is-open")) closeGalleryDetail();
        if (researchModal.classList.contains("is-open")) closeResearchDetail();
      }
    });
  });
})();
