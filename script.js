        // Tab Switching
        function switchTab(tabId, el) {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');

            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            el.classList.add('active');

            // Dark mode for Walk tab
            if (tabId === 'walk') {
                document.body.classList.add('dark-mode');
                startWalkMode();
            } else {
                document.body.classList.remove('dark-mode');
                stopWalkMode();
            }

            // Map animations
            if (tabId === 'map') startMapAnimations();
        }

        // Home Active/Inactive Toggle
        let isActive = true;
        document.getElementById('toggle-state-btn').addEventListener('click', function () {
            isActive = !isActive;
            const dog = document.querySelector('#home .dog-svg');
            const ring = document.querySelector('.ring-progress');
            const badgeText = document.getElementById('mood-text');
            const badgeEmoji = document.getElementById('mood-emoji');

            if (!isActive) {
                dog.classList.add('sitting');
                ring.style.strokeDashoffset = '800'; // empty
                ring.style.stroke = 'var(--silver)';
                badgeText.innerText = 'Bored';
                badgeEmoji.innerText = '😔';
            } else {
                dog.classList.remove('sitting');
                ring.style.strokeOffset = '200'; // full
                ring.style.stroke = 'var(--sage)';
                // Force reflow for animation
                ring.style.animation = 'none';
                ring.offsetHeight;
                ring.style.animation = 'ringFill 1.5s ease-out forwards';
                badgeText.innerText = 'Excited';
                badgeEmoji.innerText = '✨';
            }
        });

        // Quest Confetti
        function claimQuest(btn) {
            btn.innerText = "Claimed!";
            btn.style.background = "var(--sage)";
            btn.style.color = "#fff";
            btn.style.borderColor = "var(--sage)";
            fireConfetti();
        }

        function fireConfetti() {
            const canvas = document.getElementById('confetti-canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const particles = [];
            const colors = ['#D4AF37', '#F2C4CE', '#B8C9B0', '#FAF7F2'];

            for (let i = 0; i < 100; i++) {
                particles.push({
                    x: canvas.width / 2,
                    y: canvas.height / 2,
                    vx: (Math.random() - 0.5) * 15,
                    vy: (Math.random() - 1) * 15,
                    size: Math.random() * 8 + 4,
                    color: colors[Math.floor(Math.random() * colors.length)]
                });
            }

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                let active = false;
                particles.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.5; // gravity
                    if (p.y < canvas.height) active = true;
                    ctx.fillStyle = p.color;
                    ctx.fillRect(p.x, p.y, p.size, p.size);
                });
                if (active) requestAnimationFrame(render);
                else ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            render();
        }

        // Map Animations
        function startMapAnimations() {
            const avatars = [
                document.getElementById('map-avatar1'),
                document.getElementById('map-avatar2'),
                document.getElementById('map-avatar3')
            ];

            avatars.forEach(av => {
                // Random slow drift
                setInterval(() => {
                    const x = Math.random() * 60 - 30; // -30 to 30px
                    const y = Math.random() * 60 - 30;
                    av.style.transform = `translate(${x}px, ${y}px)`;
                }, 3000);
            });
        }

        // Walk Mode Logic
        let walkInterval;
        let coinInterval;
        let stepCount = 1042;

        function startWalkMode() {
            const stepEl = document.getElementById('step-counter');
            const trailArea = document.getElementById('trail-area');
            const popup = document.getElementById('item-popup');

            // Steps ticking up
            walkInterval = setInterval(() => {
                stepCount++;
                stepEl.innerText = stepCount.toLocaleString();

                // Random item popup every ~30 steps (sped up for demo)
                if (Math.random() < 0.05) {
                    popup.classList.add('show');
                    setTimeout(() => popup.classList.remove('show'), 2000);
                }
            }, 800);

            // Raining coins (floating up)
            coinInterval = setInterval(() => {
                const coin = document.createElement('div');
                coin.innerText = '🪙';
                coin.className = 'floating-coin';
                coin.style.left = (Math.random() * 80 + 10) + '%';
                coin.style.bottom = '20%';
                trailArea.appendChild(coin);

                // Remove after animation
                setTimeout(() => coin.remove(), 3000);
            }, 1500);
        }

        function stopWalkMode() {
            clearInterval(walkInterval);
            clearInterval(coinInterval);
        }
