import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Stack,
} from "@mui/material";
import {
  // Contract,
  Verified,
  Analytics,
  Code,
  Storage,
  Api,
  Web,
  Html,
  Memory,
  GitHub,
  AccountTree,
} from "@mui/icons-material";
import LinkIcon from '@mui/icons-material/Link';

const ExperienceSection = () => {
useEffect(() => {
    // ============================================
    // ONE-TIME REVEAL ELEMENTS
    // ============================================
    const revealElements = document.querySelectorAll(
      ".reveal-on-scroll, .journey-heading, .tech-chip-animated, .stat-reveal"
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            // Headings, chips and stats animate only once.
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

    // ============================================
    // JOURNEY TIMELINE CARDS
    // ============================================
    const journeyCards = document.querySelectorAll(".journey-card");

    const journeyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("timeline-active");
            journeyObserver.unobserve(entry.target);
          }
        });
      },
      {
        // Trigger as soon as a small part of the card enters the viewport.
        threshold: 0.08,
        rootMargin: "-5% 0px -10% 0px",
      }
    );

    journeyCards.forEach((card) => {
      journeyObserver.observe(card);
    });

    return () => {
      revealObserver.disconnect();
      journeyObserver.disconnect();
    };
  }, []);

  // Technology skills data
  const techStack = [
    { name: "C++", icon: <Code />, color: "#d83b48" },
    { name: "HTML/CSS", icon: <Html />, color: "#006b60" },
    { name: "JavaScript", icon: <Code />, color: "#b59b00" },
    { name: "REST APIs", icon: <Api />, color: "#a53173" },
    { name: "SQL", icon: <Storage />, color: "#2d3337" },
    { name: "React", icon: <Web />, color: "#4647d3" },
    { name: "MERN", icon: <Code />, color: "#006b60" },
    { name: "Blockchain", icon: <AccountTree />, color: "#6e3bd8" },
    { name: "Solidity", icon: <LinkIcon />, color: "#a53173" },
    { name: "Hardhat", icon: <Memory />, color: "#2d3337" },
    { name: "Git/GitHub", icon: <GitHub />, color: "#2d3337" },
    { name: "TypeScript", icon: <Web />, color: "#230a1883" },
  ];

  const journeySteps = [
    {
      stage: "01 • PROGRAMMING FOUNDATIONS",
      title: "C++ — Learning How to Think",
      description:
        "Started with programming fundamentals, logic building, functions, arrays, OOP, debugging, and problem decomposition through hands-on C++ work.",
      details: [
        ["Early Projects", "Guess The Number, Tic-Tac-Toe, Snake, Rock Paper Scissors, and small game experiments."],
        ["Applied OOP", "Moved into ATM, hospital, bookshop, museum, and other management-style systems."],
      ],
      tags: ["C++", "OOP", "Logic Building", "Problem Solving"],
      color: "#d83b48",
      icon: <Code fontSize="small" />,
      watermark: <Code />,
    },
    {
      stage: "02 • WEB FOUNDATIONS",
      title: "HTML & CSS — Moving to the Web",
      description:
        "Learned how browser interfaces are structured and styled, then began turning programming logic into visual, responsive web experiences.",
      details: [
        ["HTML", "Semantic page structure, forms, reusable sections, and content organization."],
        ["CSS", "Responsive layouts, styling, animations, visual hierarchy, and UI experimentation."],
      ],
      tags: ["HTML5", "CSS3", "Responsive Design", "UI"],
      color: "#006b60",
      icon: <Html fontSize="small" />,
      watermark: <Html />,
    },
    {
      stage: "03 • EARLY EXPLORATION",
      title: "First Exposure to Blockchain",
      description:
        "Began understanding blockchain fundamentals alongside web development: blocks, transactions, decentralization, consensus, wallets, Ethereum, and why trust can be moved into software.",
      details: [
        ["Concepts", "Blockchain vs databases, nodes, transactions, consensus, PoW/PoS, EVM, and public/private networks."],
        ["Direction", "This early exploration later became a deeper Solidity and dApp development focus."],
      ],
      tags: ["Blockchain", "Ethereum", "EVM", "Web3 Fundamentals"],
      color: "#6e3bd8",
      icon: <AccountTree fontSize="small" />,
      watermark: <AccountTree />,
    },
    {
      stage: "04 • JAVASCRIPT + EXPERIMENTATION",
      title: "JavaScript, APIs & AI Experiments",
      description:
        "Used JavaScript to make interfaces interactive, consume APIs, and experiment with chat applications and early AI-powered ideas while continuing small projects in parallel.",
      details: [
        ["JavaScript", "DOM manipulation, events, async/await, application logic, and reusable functions."],
        ["APIs & AI", "Weather/API projects, chat applications, document/AI experiments, and learning how external services connect to applications."],
      ],
      tags: ["JavaScript", "REST APIs", "Async/Await", "AI Experiments"],
      color: "#b59b00",
      icon: <Api fontSize="small" />,
      watermark: <Api />,
    },
    {
      stage: "05 • DATA LAYER",
      title: "SQL & Database Thinking",
      description:
        "Learned relational data modeling and SQL while building academic and application-oriented database work, giving me a stronger understanding of how application data should be structured.",
      details: [
        ["SQL", "Queries, JOINs, relationships, CRUD operations, and relational thinking."],
        ["Database Design", "Schemas, normalization, ER diagrams, and connecting application requirements to stored data."],
      ],
      tags: ["SQL", "MySQL", "Database Design", "CRUD"],
      color: "#2d3337",
      icon: <Storage fontSize="small" />,
      watermark: <Storage />,
    },
    {
      stage: "06 • MODERN FRONTEND",
      title: "React — Component-Based Development",
      description:
        "Moved from direct DOM manipulation to reusable React components, routing, state-driven interfaces, API integration, and more structured frontend applications.",
      details: [
        ["Frontend Architecture", "Reusable components, props, state, routing, and application-level UI structure."],
        ["UI Work", "Bootstrap, Material UI, GSAP, Framer Motion, and responsive frontend experimentation."],
      ],
      tags: ["React", "Vite", "Bootstrap", "Material UI"],
      color: "#4647d3",
      icon: <Web fontSize="small" />,
      watermark: <Web />,
    },
    {
      stage: "07 • FULL-STACK DEVELOPMENT",
      title: "MERN — Connecting the Whole Application",
      description:
        "Combined React with Node.js, Express, and MongoDB to build end-to-end applications with authentication, APIs, databases, real product workflows, and internship work.",
      details: [
        ["Backend", "Node.js, Express, REST APIs, JWT authentication, validation, and server-side application logic."],
        ["Projects", "BUY-ZAR, authentication systems, notes/chat applications, and internship-related full-stack work."],
      ],
      tags: ["MongoDB", "Express", "React", "Node.js", "JWT"],
      color: "#a53173",
      icon: <Storage fontSize="small" />,
      watermark: <Code />,
    },
    {
      stage: "08 • SMART CONTRACT DEVELOPMENT",
      title: "Solidity — From Learning Blockchain to Building It",
      description:
        "Moved from blockchain concepts into Solidity and smart-contract implementation, learning contract state, functions, mappings, events, permissions, gas, testing, and Ethereum development workflows.",
      details: [
        ["Smart Contracts", "Registry, voting, NFT, marketplace, escrow, and related contract patterns."],
        ["Tooling", "Hardhat, ethers.js, OpenZeppelin, ABIs, local testing, deployment, and transaction flows."],
      ],
      tags: ["Solidity", "Hardhat", "ethers.js", "OpenZeppelin"],
      color: "#6e3bd8",
      icon: <LinkIcon fontSize="small" />,
      watermark: <LinkIcon />,
    },
    {
      stage: "09 • DAPP & WEB3 BUILDING",
      title: "dApps — Building Larger Web3 Products",
      description:
        "Now combining smart contracts with real frontends and product architecture: wallet flows, transaction states, contract events, marketplaces, governance, escrow, licensing, and verifiable work.",
      details: [
        ["Projects", "ProofWork, NFT Marketplace, Web3 Voting/Governance, and other Solidity experiments."],
        ["Current Learning", "Contract architecture, testing, indexing, security thinking, DeFi concepts, and production-style Web3 integration."],
      ],
      tags: ["dApps", "Web3", "NFT", "Governance", "Escrow"],
      color: "#6e3bd8",
      icon: <AccountTree fontSize="small" />,
      watermark: <AccountTree />,
    },
  ];

  return (
    <Box className="position-relative min-vh-100" sx={{ pt: 12, pb: 20 }}>
      {/* Background Decorative Elements */}
      <Box
        className="ethereal-blur"
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
        }}
      />
      <Box
        className="mesh-gradient-bg"
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: -2,
          pointerEvents: "none",
        }}
      />

      <Container fluid="xl">
        {/* Hero Section */}
        <Box className="text-center mb-5 journey-heading">
          <Typography
            variant="overline"
            sx={{
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#6e3bd8",
              opacity: 0.8,
              display: "block",
              mb: 2,
            }}
          >
            Chronicle of Growth
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontFamily: "Plus Jakarta Sans, Lato, sans-serif",
              fontSize: { xs: "2.5rem", md: "4rem", lg: "5rem" },
              letterSpacing: "-0.04em",
              mb: 3,
            }}
          >
            Professional{" "}
            <Box
              component="span"
              sx={{
                background: "linear-gradient(90deg, #6e3bd8, #a53173)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Journey
            </Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: "42rem",
              mx: "auto",
              fontSize: "1.25rem",
              color: "#596063",
              lineHeight: 1.6,
            }}
          >
            A chronological journey from C++ foundations and web development to databases, React, MERN, Solidity, and production-style dApp building.
          </Typography>
        </Box>

        {/* Timeline Section */}
        {/* Technologies & Tools Timeline */}
        <Box sx={{ mt: 16 }}>
          {/* Technologies & Tools Section */}
          <Box sx={{ my: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: '400',
                fontFamily: "Plus Jakarta Sans, Lato, sans-serif",
                letterSpacing: "-0.02em",
                textAlign: "center",
                mb: 2
              }}
            >
              Technologies &amp; Tools
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#596063",
                textAlign: "center",
                maxWidth: "36rem",
                mx: "auto",
                mb: 6
              }}
            >
              Technologies picked up across each stage of the journey — from programming fundamentals to full-stack and Web3 development.
            </Typography>

            <Box className="d-flex flex-wrap justify-content-center gap-3">
              {techStack.map((tech, idx) => (
                <Chip
                  className="tech-chip-animated"
                  key={idx}
                  icon={tech.icon}
                  label={tech.name}
                  sx={{
                    px: 2,
                    py: 3,
                    borderRadius: 999,
                    bgcolor: "#ffffff",
                    color: tech.color,
                    fontWeight: 600,
                    fontSize: "1rem",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                    border: "1px solid rgba(172, 179, 183, 0.15)",
                    transition: "all 0.3s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 12px 24px -8px rgba(110,59,216,0.15)",
                      bgcolor: tech.color,
                      color: "#ffffff",
                      "& .MuiChip-icon": {
                        color: "#ffffff",
                      },
                    },
                    "& .MuiChip-icon": {
                      color: tech.color,
                      transition: "color 0.3s",
                    },
                  }}
                />
              ))}
            </Box>
          </Box>

          <Box className="position-relative">
            {/* Vertical Connection Line */}
            <Box
              // <Col md={5}
              className="d-none d-md-block timeline-line"
              sx={{
                position: "absolute",
                left: "50%",
                top: 0,
                bottom: 0,
                width: 2,
                background: "linear-gradient(to bottom, rgba(0,107,96,0.4), rgba(110,59,216,0.4), transparent)",
                transform: "translateX(-50%)",
                zIndex: 0,
              }}
            />
            <Box
              className="d-md-none timeline-line"
              sx={{
                position: "absolute",
                left: 24,
                top: 0,
                bottom: 0,
                width: 2,
                background: "linear-gradient(to bottom, rgba(0,107,96,0.4), rgba(110,59,216,0.4), transparent)",
                zIndex: 0,
              }}
            />

            <Stack spacing={{ xs: 6, md: 8 }}>
              {journeySteps.map((step, index) => {
                const reverse = index % 2 === 1;

                return (
                  <Row
                    key={step.title}
                    className={`align-items-center timeline-row ${reverse ? "flex-md-row-reverse" : ""}`}
                  >
                    <Col md={5} className="d-none d-md-block" />

                    <Col md={2} className="d-none d-md-flex justify-content-center">
                      <Box
                        className="journey-dot"
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          bgcolor: "#ffffff",
                          border: `4px solid ${step.color}`,
                          boxShadow: `0 0 20px ${step.color}55`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: step.color,
                          zIndex: 10,
                        }}
                      >
                        {step.icon}
                      </Box>
                    </Col>

                    <Col md={5}>
                      <Paper
                        elevation={0}
                        className={`journey-card ${
                          index % 2 === 0
                            ? 'journey-card-left'
                            : 'journey-card-right'
                        }`}
                        sx={{
                          p: { xs: 4, md: 5 },
                          borderRadius: 4,
                          bgcolor: "#ffffff",
                          boxShadow: "0 20px 40px -10px rgba(45,51,55,0.1)",
                          position: "relative",
                          overflow: "hidden",
                          ml: { xs: 6, md: 0 },
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            top: 16,
                            [reverse ? "left" : "right"]: 16,
                            fontSize: 100,
                            opacity: 0.05,
                            color: step.color,
                            "& svg": { fontSize: "inherit" },
                          }}
                        >
                          {step.watermark}
                        </Box>

                        <Typography
                          variant="overline"
                          fontWeight={700}
                          color={step.color}
                          letterSpacing="0.1em"
                          display="block"
                          mb={1}
                        >
                          {step.stage}
                        </Typography>

                        <Typography
                          variant="h5"
                          fontWeight={700}
                          fontFamily="Plus Jakarta Sans, Lato, sans-serif"
                          mb={2}
                        >
                          {step.title}
                        </Typography>

                        <Typography variant="body2" color="#596063" mb={3} sx={{ lineHeight: 1.7 }}>
                          {step.description}
                        </Typography>

                        <Stack spacing={2} mb={3}>
                          {step.details.map(([heading, body]) => (
                            <Stack direction="row" spacing={2} key={heading}>
                              <Box
                                sx={{
                                  width: 32,
                                  height: 32,
                                  borderRadius: 2,
                                  bgcolor: `${step.color}18`,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: step.color,
                                  flexShrink: 0,
                                }}
                              >
                                {step.icon}
                              </Box>

                              <Box>
                                <Typography fontWeight={700}>{heading}</Typography>
                                <Typography variant="body2" color="#596063">
                                  {body}
                                </Typography>
                              </Box>
                            </Stack>
                          ))}
                        </Stack>

                        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
                          {step.tags.map((tag) => (
                            <Chip
                              key={tag}
                              label={tag}
                              size="small"
                              sx={{
                                bgcolor: "#e3e9ec",
                                color: "#2d3337",
                                fontWeight: 600,
                                fontSize: "0.7rem",
                                borderRadius: 999,
                                px: 1,
                              }}
                            />
                          ))}
                        </Stack>
                      </Paper>
                    </Col>
                  </Row>
                );
              })}
            </Stack>
          </Box>
        </Box>

        {/* Featured Projects Grid (Bento Style) */}
        <Box sx={{ mt: 10 }}>
          <Row className="g-4">
            {/* Large Smart Contract Card */}
            <Col lg={8}>
              <Paper
                elevation={0}
                className="experience-bento reveal-on-scroll"
                sx={{
                  p: 5,
                  height: "100%",
                  minHeight: 280,
                  borderRadius: 4,
                  bgcolor: "#6e3bd8",
                  color: "#fdf7ff",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  boxShadow: "0 20px 40px -10px rgba(110,59,216,0.3)",
                }}
              >
                <Box
                  component="img"
                  className="experience-image"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFCeIw0x_uM09BwwBA3uHL3H0bN0zr9uCdWfrIoQQhz6GWXPeQhwDZogS5QE7KA4Ly8Mh3lbV_dLcUKa5AxKGMdbjKyy_uDr7yG5z2aNqrdFF_fBPPjWeeF5NDmQr_7NJp3XLyPf8IF3oyrCH_HO1mjK8Wewv2p0REQjFEYqIRDXCszOniB7wGTb3yLLrvcsgXQaYEtw7hp49NIFnkK6WTZy2VwYzW7tHhQ30dXWAM_30redNeV7D0RpLGJMPlqpNmG1quwnAZfR4"
                  alt="Solidity code"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    mixBlendMode: "overlay",
                    opacity: 0.3,
                  }}
                />
                <Box sx={{ position: "relative", zIndex: 1 }}>
                  <Typography variant="overline" fontWeight={700} sx={{ opacity: 0.8, display: "block", mb: 1 }}>
                    Technical Deep Dive
                  </Typography>
                  <Typography variant="h3" fontWeight={800} fontFamily="Plus Jakarta Sans, Lato, sans-serif" mb={2}>
                    ProofWork & Production-Style Web3
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: "36rem" }}>
                    Exploring licensing, escrow, milestones, verification, indexing, and frontend-to-contract architecture in a larger Web3 product.
                  </Typography>
                </Box>
              </Paper>
            </Col>

            {/* Tested Contract Logic Card */}
            <Col lg={4}>
              <Paper
                elevation={0}
                className="experience-bento reveal-on-scroll"
                sx={{
                  p: 4,
                  height: "100%",
                  minHeight: 280,
                  borderRadius: 4,
                  bgcolor: "#dde3e7",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    bgcolor: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 3,
                    boxShadow: 8,
                    transition: "transform 0.3s",
                    ".MuiPaper-root:hover &": { transform: "scale(1.1)" },
                  }}
                >
                  <Verified sx={{ fontSize: 40, color: "#a53173" }} />
                </Box>
                <Typography variant="h5" fontWeight={700} fontFamily="Plus Jakarta Sans, Lato, sans-serif" gutterBottom>
                  Tested Contract Logic
                </Typography>
                <Typography variant="body2" color="#596063">
                  Writing and expanding contract tests around important invariants, permissions, and marketplace workflows.
                </Typography>
              </Paper>
            </Col>

            {/* Impact Driven Card */}
            <Col md={6} lg={4}>
              <Paper
                elevation={0}
                className="experience-bento reveal-on-scroll"
                sx={{
                  p: 4,
                  height: "100%",
                  minHeight: 280,
                  borderRadius: 4,
                  bgcolor: "#ffffff",
                  border: "1px solid rgba(172, 179, 183, 0.1)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Analytics sx={{ fontSize: 32, color: "#6e3bd8" }} />
                <Box>
                  <Typography variant="h5" fontWeight={700} gutterBottom>
                    Impact Driven
                  </Typography>
                  <Typography variant="body2" color="#596063">
                    Focusing on real-world utility in marketplaces, governance, ownership, verification, and decentralized coordination.
                  </Typography>
                </Box>
              </Paper>
            </Col>

            {/* Academic + Practical Growth Card */}
            <Col md={6} lg={8}>
              <Paper
                elevation={0}
                className="experience-bento reveal-on-scroll"
                sx={{
                  p: 4,
                  height: "100%",
                  minHeight: 280,
                  borderRadius: 4,
                  background: "linear-gradient(135deg, #e3e9ec, #eaeef1)",
                  border: "1px solid rgba(172, 179, 183, 0.1)",
                }}
              >
                <Row className="align-items-center h-100 g-4">
                  <Col md={5}>
                    <Box
                      sx={{
                        aspectRatio: "16/9",
                        borderRadius: 2,
                        overflow: "hidden",
                        boxShadow: 2,
                      }}
                    >
                      <Box
                        component="img"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvTpJCNtFwo69q3ZtlXLVlvI4uEQs5GsVJN4kKDp1O_r8bmzTLpHBBb_kCMhJP_JwIoG5XR2OZDGQtqeGcFnceHudnV7wEK8t0DhHSww4gCPHRKnDppVxhLkWINO3NP_baEoA7dFOu56UzOBjjzw7Ginjj7rV_U055cfQUO6gM9Ynq6a1TYb8Ec5zX5SbpzJNVVFW2AEMJ4_dEcBZ1fQJlHob2NeGXSVVyOpv6azHvmCWqCu6W29OSG9ZOkB8cAVk6zWp-G5kb-Gc"
                        alt="Academic progress visualization"
                        sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </Box>
                  </Col>
                  <Col md={7}>
                    <Typography variant="h5" fontWeight={800} fontFamily="Plus Jakarta Sans, Lato, sans-serif" mb={2}>
                      Academic + Practical Growth
                    </Typography>
                    <Typography variant="body1" sx={{ color: "#596063", lineHeight: 1.6 }}>
                      Continuing to strengthen core computer science through operating systems, networking, security, databases, competitive programming, and hands-on project work.
                    </Typography>
                  </Col>
                </Row>
              </Paper>
            </Col>
          </Row>
        </Box>


      </Container>
    </Box>
  );
};

export default ExperienceSection;
