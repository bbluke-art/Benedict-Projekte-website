class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    font-family: inherit;
                }

                footer {
                    background: #0f4f4f;
                    color: #ffffff;
                    padding: 3rem 1rem 2rem;
                }

                h3, h4 {
                    margin: 0 0 1rem 0;
                    font-weight: 700;
                }

                h3 i {
                    color: #D4AF37;
                }

                p {
                    margin: 0;
                    color: #cfeeee;
                }

                .footer-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2.5rem;
                }

                @media (min-width: 768px) {
                    .footer-grid {
                        grid-template-columns: 1fr 1fr 1fr;
                    }
                }

                /* Quick Links */
                .footer-links {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: .4rem;
                }

                .footer-links a {
                    color: #cfeeee;
                    text-decoration: none;
                    transition: color 0.3s ease, transform 0.2s ease;
                    font-size: 0.95rem;
                }

                .footer-links a:hover {
                    color: #D4AF37;
                    transform: translateX(3px);
                }

                /* Social Icons */
                .social-icon {
                    color: #cfeeee;
                    transition: transform 0.3s ease, color 0.3s ease, opacity 0.3s ease;
                    opacity: 0.85;
                }

                .social-icon:hover {
                    transform: translateY(-3px);
                    color: #D4AF37;
                    opacity: 1;
                }

                .social-row {
                    display: flex;
                    gap: 1rem;
                    margin-bottom: 1rem;
                }

                /* Bottom Line */
                .bottom {
                    text-align: center;
                    margin-top: 2rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #1c6d6d;
                    color: #b4e0e0;
                    font-size: 0.9rem;
                }
            </style>

            <footer>
                <div class="footer-grid">

                    <!-- Left Column -->
                    <div>
                        <h3 class="flex items-center">
                            <i data-feather="compass"></i>
                            <span style="margin-left: 8px;">Thai Ventures</span>
                        </h3>
                        <p>
                            Empowering communities through education, sports and development projects 
                            across Thailand — creating lasting impact where it matters most.
                        </p>
                    </div>

                    <!-- Center Column: Quick Links -->
                    <div>
                        <h4>Quick Links</h4>
                        <div class="footer-links">
                            <a href="index.html">Home</a>
                            <a href="#projects">Projects</a>
                            <a href="official-projects.html">Official Projects</a>
                            <a href="private-projects.html">Private Projects</a>
                            <a href="it-courses.html">IT Courses</a>
                            <a href="royal-rangers.html">Royal Rangers</a>
                            <a href="english-tuition.html">English Tuition</a>
                            <a href="football-training.html">Football Training</a>
                            <a href="holidays.html">Holidays</a>
                            <a href="bamboo-crafting.html">Bamboo Crafting</a>
                            <a href="triathlon-training.html">Triathlon</a>
                            <a href="coding-projects.html">Coding</a>
                            <a href="personal-blog.html">Blog</a>
                            <a href="language-app.html">Language App</a>
                        </div>
                    </div>

                    <!-- Right Column -->
                    <div>
                        <h4>Connect</h4>
                        <div class="social-row">
                            <a href="#" class="social-icon"><i data-feather="facebook"></i></a>
                            <a href="#" class="social-icon"><i data-feather="twitter"></i></a>
                            <a href="#" class="social-icon"><i data-feather="instagram"></i></a>
                            <a href="#" class="social-icon"><i data-feather="linkedin"></i></a>
                            <a href="#" class="social-icon"><i data-feather="mail"></i></a>
                        </div>
                        <p>contact@thaiventures.com</p>
                    </div>

                </div>

                <div class="bottom">
                    © ${new Date().getFullYear()} Thai Ventures — All rights reserved.
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);
