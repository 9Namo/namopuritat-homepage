document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP plugins
    gsap.registerPlugin(TextPlugin);

    /* -------------------------------------
       State & Translations
       ------------------------------------- */
    const translations = {
        TH: {
            title: "ภูริทัต คำพมัย",
            subhead: "กำลังสร้างบางอย่างที่ใหญ่กว่านี้",
            langLabel: "ภาษา",
            themeLabel: "ธีม"
        },
        EN: {
            title: "Puritat Kampamai",
            subhead: "Building something bigger",
            langLabel: "Language",
            themeLabel: "Theme"
        }
    };

    /* -------------------------------------
       Progress Bar
       ------------------------------------- */
    const progressBar = document.getElementById("progress-bar");
    
    /* -------------------------------------
       Pre-loader Sequence
       ------------------------------------- */
    const tl = gsap.timeline();
    
    // Simulate loading progress
    gsap.to(progressBar, { width: "100%", duration: 3.5, ease: "power2.inOut" });

    tl.to("#typewriter", {
        duration: 1.5,
        text: "run startup_sequence...",
        ease: "none",
        delay: 0.5
    })
    .to("#typewriter", {
        duration: 1,
        text: "<span style='color: var(--accent-primary);'>Namopuritat</span>",
        ease: "none",
        delay: 0.5
    })
    .call(() => {
        // Show glitch face
        const face = document.getElementById("glitch-face");
        face.classList.remove("hidden");
        
        // Flicker effect
        gsap.to(face, {
            opacity: 0,
            duration: 0.1,
            repeat: 10,
            yoyo: true,
            onComplete: () => {
                face.classList.add("hidden");
            }
        });
    }, null, "+=0.5")
    .to("#preloader", {
        duration: 1,
        opacity: 0,
        filter: "blur(10px)",
        ease: "power2.inOut",
        delay: 1.2,
        onComplete: () => {
            document.getElementById("preloader").classList.add("hidden");
            // Reset progress bar to use for something else later if needed
            gsap.to(progressBar, { width: "0%", duration: 0.5 });
        }
    })
    .to("#main-layout", {
        duration: 1,
        opacity: 1,
        ease: "power2.out",
        onStart: () => {
            document.getElementById("main-layout").classList.remove("hidden");
        }
    }, "-=0.5")
    .from(".glass-panel", {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out(1.7)"
    }, "-=0.5");


    /* -------------------------------------
       Theme & Language Switchers
       ------------------------------------- */
    const themeToggle = document.getElementById("theme-toggle");
    const langToggle = document.getElementById("lang-toggle");
    const htmlEl = document.documentElement;

    // Theme Switch
    themeToggle.addEventListener("change", (e) => {
        if (e.target.checked) {
            htmlEl.setAttribute("data-theme", "light");
        } else {
            htmlEl.setAttribute("data-theme", "dark");
        }
    });

    // Language Switch
    langToggle.addEventListener("change", (e) => {
        const lang = e.target.checked ? "EN" : "TH";
        const t = translations[lang];
        
        // Use GSAP to crossfade text
        gsap.to(["#primary-title", "#sub-headline", "#lang-label", "#theme-label"], {
            opacity: 0,
            duration: 0.2,
            onComplete: () => {
                document.getElementById("primary-title").innerHTML = t.title;
                document.getElementById("sub-headline").innerHTML = t.subhead;
                document.getElementById("lang-label").innerText = t.langLabel;
                document.getElementById("theme-label").innerText = t.themeLabel;
                
                gsap.to(["#primary-title", "#sub-headline", "#lang-label", "#theme-label"], {
                    opacity: 1,
                    duration: 0.2
                });
            }
        });
    });

    /* -------------------------------------
       Parallax Tilt Effect
       ------------------------------------- */
    const tiltElements = document.querySelectorAll('.parallax-tilt');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const tiltX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
            const tiltY = ((x - centerX) / centerX) * 10;
            
            gsap.to(el, {
                rotateX: tiltX,
                rotateY: tiltY,
                transformPerspective: 1000,
                ease: "power2.out",
                duration: 0.5
            });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                rotateX: 0,
                rotateY: 0,
                ease: "power2.out",
                duration: 0.5
            });
        });
    });

    /* -------------------------------------
       Interactive Background Particles (tsParticles)
       ------------------------------------- */
    tsParticles.load("tsparticles", {
        fpsLimit: 60,
        interactivity: {
            events: {
                onHover: {
                    enable: true,
                    mode: ["grab", "bubble"],
                },
                resize: true,
            },
            modes: {
                bubble: {
                    distance: 250,
                    size: 8,
                    duration: 2,
                    opacity: 1,
                    mix: false
                },
                grab: {
                    distance: 200,
                    links: {
                        opacity: 0.8,
                        color: "#ff00cc"
                    }
                }
            },
        },
        particles: {
            color: {
                value: ["#00ffcc", "#39ff14", "#ffffff"],
            },
            links: {
                color: "#00ffcc",
                distance: 180,
                enable: true,
                opacity: 0.15,
                width: 1,
            },
            move: {
                direction: "none",
                enable: true,
                outModes: {
                    default: "out",
                },
                random: true,
                speed: 0.4,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 120,
            },
            opacity: {
                value: { min: 0.1, max: 0.6 },
                animation: {
                    enable: true,
                    speed: 1,
                    sync: false,
                }
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 3 },
                animation: {
                    enable: true,
                    speed: 2,
                    sync: false
                }
            },
        },
        detectRetina: true,
    }).then(container => {
        // Tie progress bar to mouse X position after load
        document.addEventListener('mousemove', (e) => {
            if(document.getElementById("preloader").classList.contains("hidden")) {
                const width = (e.clientX / window.innerWidth) * 100;
                gsap.to(progressBar, { width: `${width}%`, duration: 0.1 });
            }
        });
    });
});
