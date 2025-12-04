class MegaNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    --bg: rgba(255,255,255,0.85);
                }

                nav {
                    backdrop-filter: blur(14px);
                    -webkit-backdrop-filter: blur(14px);
                    transition: background-color 0.3s ease, box-shadow 0.3s ease;
                }

                nav.scrolled {
                    background-color: var(--bg);
                    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
                }

                .mega-menu {
                    display: none;
                    position: absolute;
                    left: 50%;
                    transform: translateX(-50%);
                    top: 70px;
                    width: 80%;
                    background: white;
                    padding: 20px;
                    border-radius: 16px;
                    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                    animation: fade 0.2s ease-out;
                }

                @keyframes fade {
                    from { opacity: 0; transform: translate(-50%, -10px); }
                    to { opacity: 1; transform: translate(-50%, 0); }
                }

                .mega-open {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 30px;
                }

                h4 {
                    font-size: 1.1rem;
                    margin-bottom: 4px;
                    color: #0d9488;
                }

                .mega-link {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 4px 0;
                    color: #222;
                }

                .mega-link:hover {
                    color: #0d9488;
                }

                /* Mobile menu */
                .mobile-section {
                    margin-bottom: 20px;
                }
            </style>

            <nav class="fixed top-0 left-0 w-full z-50 px-6 py-4">
                <div class="max-w-6xl mx-auto flex justify-between items-center">
                    <a href="index.html" class="text-2xl font-bold flex items-center">
                        <i data-feather="layout"></i>&nbsp; Thai Ventures
                    </a>

                    <div class="hidden md:flex space-x-8 items-center">
                        <div id="mega-trigger" class="cursor-pointer flex items-center">
                            Explore <i data-feather="chevron-down"></i>
                        </div>
                    </div>

                    <button class="md:hidden" id="mobile-btn">
                        <i data-feather="menu"></i>
                    </button>
                </div>

                <!-- Mega Menu -->
                <div id="mega-menu" class="mega-menu">
                    <div class="mega-open">

                        <div>
                            <h4>Projects</h4>
                            <a class="mega-link" href="official-projects.html"><i data-feather="briefcase"></i>Official Projects</a>
                            <a class="mega-link" href="private-projects.html"><i data-feather="user"></i>Private Projects</a>
                            <a class="mega-link" href="coding-projects.html"><i data-feather="code"></i> Coding</a>
                        </div>

                        <div>
                            <h4>Training</h4>
                            <a class="mega-link" href="football-training.html"><i data-feather="activity"></i>Football Training</a>
                            <a class="mega-link" href="triathlon-training.html"><i data-feather="wind"></i>Triathlon</a>
                            <a class="mega-link" href="royal-rangers.html"><i data-feather="users"></i>Rangers</a>
                        </div>

                        <div>
                            <h4>Services</h4>
                            <a class="mega-link" href="english-tuition.html"><i data-feather="book"></i>English Tuition</a>
                            <a class="mega-link" href="it-courses.html"><i data-feather="cpu"></i>IT Courses</a>
                            <a class="mega-link" href="bamboo-crafting.html"><i data-feather="package"></i>Bamboo Crafting</a>
                        </div>

                    </div>
                </div>

                <!-- MOBILE MENU -->
                <div id="mobile-menu" class="md:hidden hidden mt-4 bg-white shadow-xl p-4 rounded-xl">

                    <div class="mobile-section">
                        <h4>Projects</h4>
                        <a class="mega-link" href="official-projects.html">Official</a>
                        <a class="mega-link" href="private-projects.html">Private</a>
                        <a class="mega-link" href="coding-projects.html">Coding</a>
                    </div>

                    <div class="mobile-section">
                        <h4>Training</h4>
                        <a class="mega-link" href="football-training.html">Football</a>
                        <a class="mega-link" href="triathlon-training.html">Triathlon</a>
                        <a class="mega-link" href="royal-rangers.html">Rangers</a>
                    </div>

                    <div class="mobile-section">
                        <h4>Services</h4>
                        <a class="mega-link" href="english-tuition.html">English</a>
                        <a class="mega-link" href="it-courses.html">IT Courses</a>
                        <a class="mega-link" href="bamboo-crafting.html">Bamboo Crafting</a>
                    </div>
                </div>

            </nav>

            <script>
                const megaTrigger = this.shadowRoot.getElementById("mega-trigger");
                const megaMenu = this.shadowRoot.getElementById("mega-menu");
                const mobileBtn = this.shadowRoot.getElementById("mobile-btn");
                const mobileMenu = this.shadowRoot.getElementById("mobile-menu");
                const nav = this.shadowRoot.querySelector("nav");

                let megaOpen = false;

                megaTrigger.addEventListener("click", () => {
                    megaOpen = !megaOpen;
                    megaMenu.style.display = megaOpen ? "block" : "none";
                    feather.replace();
                });

                window.addEventListener("scroll", () => {
                    if (window.scrollY > 30) nav.classList.add("scrolled");
                    else nav.classList.remove("scrolled");
                });

                mobileBtn.addEventListener("click", () => {
                    mobileMenu.classList.toggle("hidden");
                    feather.replace();
                });

                document.addEventListener("click", (e) => {
                    if (!this.shadowRoot.contains(e.target)) {
                        megaMenu.style.display = "none";
                        megaOpen = false;
                    }
                });

                requestAnimationFrame(() => feather.replace());
            </script>
        `;
    }
}

customElements.define("mega-navbar", MegaNavbar);
