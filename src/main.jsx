import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Hero } from "./components/Hero.jsx";
import { WhatIDo } from "./components/WhatIDo.jsx";
import { ProofOfWork } from "./components/ProofOfWork.jsx";
import { Lightbox } from "./components/Lightbox.jsx";
import { Footer } from "./components/Footer.jsx";
import { VIDEO_CONFIG } from "./config/siteConfig.js";
import { bindKeyboardShortcuts, openVideo } from "./controllers/mediaController.js";
import { portfolioState, usePortfolioState } from "./state/portfolioState.js";
import "./style.css";
function App(){const {mobileNavOpen}=usePortfolioState();useEffect(()=>bindKeyboardShortcuts(),[]);return <><header className="site-header"><a className="wordmark" href="#top">NATHER<span>®</span></a><nav className={mobileNavOpen?"mobile-open":""}><a href="#about" onClick={()=>portfolioState.set({mobileNavOpen:false})}>What I do</a><a href="#work" onClick={()=>portfolioState.set({mobileNavOpen:false})}>Selected work</a><button onClick={()=>portfolioState.set({inquiryOpen:true,mobileNavOpen:false})}>Get in touch ↗</button></nav><button className="menu-button" onClick={()=>portfolioState.set({mobileNavOpen:!portfolioState.get().mobileNavOpen})}>{mobileNavOpen?"Close":"Menu"}</button></header><Hero onShowreel={()=>openVideo(VIDEO_CONFIG[0])}/><main><WhatIDo/><ProofOfWork/></main><Footer/><Lightbox/></>}
createRoot(document.getElementById("root")).render(<App/>);
