// ============================================
// ServerFlow - Interactive Web Server Explainer
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTypewriter();
    initNavigation();
    initRequestResponseDemo();
    initNginxStats();
    initPerformanceChart();
    initCodeTabs();
    initEventLoopDemo();
    initLiveEventSimulation();
    initLoadBalancerDemo();
    initSelfHealingDemo();
    initAutoScalingDemo();
    initScrollAnimations();
});

// ============================================
// Particle Background Animation
// ============================================
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;

        // Random colors
        const colors = ['#00ff88', '#00d4ff', '#a855f7', '#ff6b35'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(particle);
    }
}

// ============================================
// Typewriter Effect
// ============================================
function initTypewriter() {
    const element = document.getElementById('typewriter');
    if (!element) return;

    const words = ['Web Servers', 'NGINX', 'Event Loops', 'Kubernetes'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            element.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            element.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Active state on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// Request-Response Demo
// ============================================
function initRequestResponseDemo() {
    const startBtn = document.getElementById('startDemo');
    const requestPacket = document.getElementById('requestPacket');
    const responsePacket = document.getElementById('responsePacket');
    const serverStatus = document.getElementById('serverStatus');
    const browserDisplay = document.getElementById('browserDisplay');
    const urlText = document.getElementById('urlText');

    if (!startBtn) return;

    let isAnimating = false;

    startBtn.addEventListener('click', () => {
        if (isAnimating) return;
        isAnimating = true;

        // Reset
        requestPacket.classList.remove('active', 'animate');
        responsePacket.classList.remove('active', 'animate');
        browserDisplay.innerHTML = `
            <div class="loading-placeholder">
                <div class="skeleton"></div>
                <div class="skeleton short"></div>
                <div class="skeleton"></div>
            </div>
        `;

        // Step 1: Show request packet
        setTimeout(() => {
            requestPacket.classList.add('active');
            serverStatus.textContent = 'Receiving request...';
            serverStatus.style.color = '#00d4ff';
        }, 100);

        // Step 2: Animate request moving
        setTimeout(() => {
            requestPacket.classList.add('animate');
        }, 500);

        // Step 3: Server processing
        setTimeout(() => {
            requestPacket.classList.remove('active', 'animate');
            serverStatus.textContent = 'Processing request...';
            serverStatus.style.color = '#ffd93d';

            // Highlight file
            const files = document.querySelectorAll('.file');
            files[0].style.background = 'rgba(0, 255, 136, 0.2)';
            files[0].style.borderLeft = '3px solid #00ff88';
        }, 1500);

        // Step 4: Server found file
        setTimeout(() => {
            serverStatus.textContent = 'Found index.html! Sending response...';
            serverStatus.style.color = '#00ff88';
        }, 2500);

        // Step 5: Show response packet
        setTimeout(() => {
            responsePacket.classList.add('active');
        }, 3000);

        // Step 6: Animate response moving
        setTimeout(() => {
            responsePacket.classList.add('animate');
        }, 3500);

        // Step 7: Browser receives response
        setTimeout(() => {
            responsePacket.classList.remove('active', 'animate');
            browserDisplay.innerHTML = `
                <div style="text-align: center; padding: 20px;">
                    <h3 style="color: #00ff88; margin-bottom: 10px;">Welcome!</h3>
                    <p style="color: #a0a0b0; font-size: 0.9rem;">Page loaded successfully</p>
                    <div style="margin-top: 15px; padding: 10px; background: rgba(0,255,136,0.1); border-radius: 8px;">
                        <span style="color: #00ff88;">✓</span> 200 OK
                    </div>
                </div>
            `;

            serverStatus.textContent = 'Response sent! ✓';

            // Reset file highlight
            const files = document.querySelectorAll('.file');
            files[0].style.background = '';
            files[0].style.borderLeft = '';

            isAnimating = false;
        }, 4500);
    });
}

// ============================================
// NGINX Stats Counter Animation
// ============================================
function initNginxStats() {
    const statValues = document.querySelectorAll('.stat-value[data-count]');

    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-count'));
                animateCount(target, 0, countTo, 2000);
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    statValues.forEach(stat => observer.observe(stat));
}

function animateCount(element, start, end, duration) {
    let startTime = null;

    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

// ============================================
// Performance Chart Animation
// ============================================
function initPerformanceChart() {
    const bars = document.querySelectorAll('.bar-fill');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
}

// ============================================
// Code Tabs
// ============================================
function initCodeTabs() {
    const tabs = document.querySelectorAll('.code-tab');
    const panels = document.querySelectorAll('.code-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Update tabs
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Update panels
            panels.forEach(panel => {
                panel.classList.remove('active');
                if (panel.id === `${targetTab}-panel`) {
                    panel.classList.add('active');
                }
            });
        });
    });
}

// ============================================
// Event Loop Demo
// ============================================
function initEventLoopDemo() {
    const runBtn = document.getElementById('runEventLoop');
    const queueItems = document.querySelectorAll('.queue-item');
    const handlers = document.querySelectorAll('.handler');
    const currentEvent = document.getElementById('currentEvent');

    if (!runBtn) return;

    let isRunning = false;

    runBtn.addEventListener('click', () => {
        if (isRunning) return;
        isRunning = true;

        // Reset all
        queueItems.forEach(item => {
            item.classList.remove('processing', 'done');
        });
        handlers.forEach(handler => {
            handler.classList.remove('active');
        });

        // Process each event
        let delay = 0;
        queueItems.forEach((item, index) => {
            const eventType = item.getAttribute('data-type');

            // Start processing
            setTimeout(() => {
                item.classList.add('processing');
                currentEvent.textContent = `Processing: ${item.textContent}`;
                currentEvent.style.color = '#00ff88';

                // Highlight handler
                handlers.forEach(handler => {
                    if (handler.getAttribute('data-handler') === eventType) {
                        handler.classList.add('active');
                    }
                });
            }, delay);

            // Finish processing
            setTimeout(() => {
                item.classList.remove('processing');
                item.classList.add('done');

                // Remove handler highlight
                handlers.forEach(handler => {
                    handler.classList.remove('active');
                });

                if (index === queueItems.length - 1) {
                    currentEvent.textContent = 'All events processed!';
                    currentEvent.style.color = '#00d4ff';
                    isRunning = false;
                }
            }, delay + 1000);

            delay += 1500;
        });
    });
}

// ============================================
// Self-Healing Demo
// ============================================
function initSelfHealingDemo() {
    const crashBtn = document.getElementById('crashPod');
    const resetBtn = document.getElementById('resetPods');
    const podsGrid = document.getElementById('podsGrid');
    const replicaCount = document.getElementById('replicaCount');
    const controllerLog = document.getElementById('controllerLog');

    if (!crashBtn) return;

    let logTime = 0;

    function addLog(message) {
        const timeStr = String(logTime).padStart(2, '0') + ':' + String(Math.floor(Math.random() * 60)).padStart(2, '0');
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.innerHTML = `
            <span class="log-time">${timeStr}</span>
            <span class="log-message">${message}</span>
        `;
        controllerLog.appendChild(entry);
        controllerLog.scrollTop = controllerLog.scrollHeight;
        logTime++;
    }

    crashBtn.addEventListener('click', () => {
        const runningPods = podsGrid.querySelectorAll('.pod-box.running');
        if (runningPods.length === 0) return;

        // Randomly crash a pod
        const randomIndex = Math.floor(Math.random() * runningPods.length);
        const podToCrash = runningPods[randomIndex];
        const podNumber = podToCrash.getAttribute('data-pod');

        // Crash the pod
        podToCrash.classList.remove('running');
        podToCrash.classList.add('crashed');
        podToCrash.querySelector('.pod-status').textContent = 'Crashed';
        podToCrash.querySelector('.pod-visual').textContent = '💥';

        replicaCount.textContent = runningPods.length - 1;
        addLog(`⚠️ Pod ${podNumber} crashed! Detected failure.`);

        // Controller detects and heals
        setTimeout(() => {
            addLog(`🔍 Controller: Only ${runningPods.length - 1} pods running, desired: 5`);
        }, 1000);

        setTimeout(() => {
            addLog(`🔧 Creating new pod to replace Pod ${podNumber}...`);
        }, 2000);

        setTimeout(() => {
            podToCrash.classList.remove('crashed');
            podToCrash.classList.add('creating');
            podToCrash.querySelector('.pod-visual').textContent = '📦';
            podToCrash.querySelector('.pod-status').textContent = 'Creating';
        }, 2500);

        setTimeout(() => {
            podToCrash.classList.remove('creating');
            podToCrash.classList.add('running');
            podToCrash.querySelector('.pod-status').textContent = 'Running';
            replicaCount.textContent = '5';
            addLog(`✅ Pod ${podNumber} recreated successfully! Cluster healthy.`);
        }, 4000);
    });

    resetBtn.addEventListener('click', () => {
        const allPods = podsGrid.querySelectorAll('.pod-box');
        allPods.forEach(pod => {
            pod.classList.remove('crashed', 'creating');
            pod.classList.add('running');
            pod.querySelector('.pod-status').textContent = 'Running';
            pod.querySelector('.pod-visual').textContent = '📦';
        });
        replicaCount.textContent = '5';
        controllerLog.innerHTML = `
            <div class="log-entry">
                <span class="log-time">00:00</span>
                <span class="log-message">All pods running. Cluster healthy. ✅</span>
            </div>
        `;
        logTime = 0;
    });
}

// ============================================
// Auto-Scaling Demo
// ============================================
function initAutoScalingDemo() {
    const slider = document.getElementById('trafficSlider');
    const trafficMeter = document.getElementById('trafficMeter');
    const trafficValue = document.getElementById('trafficValue');
    const scalingPods = document.getElementById('scalingPods');
    const activePodCount = document.getElementById('activePodCount');
    const cpuUsage = document.getElementById('cpuUsage');
    const hpaAction = document.getElementById('hpaAction');

    if (!slider) return;

    function updateScaling(value) {
        // Calculate traffic (100-10000 req/s)
        const traffic = Math.floor(100 + (value / 100) * 9900);
        trafficValue.textContent = traffic.toLocaleString();

        // Update meter
        trafficMeter.style.width = `${value}%`;

        // Calculate CPU based on traffic
        const cpu = Math.min(95, Math.floor(20 + (value / 100) * 80));
        cpuUsage.textContent = `${cpu}%`;

        // Calculate needed pods (3-10 based on traffic)
        const neededPods = Math.min(10, Math.max(3, Math.ceil(value / 10)));
        activePodCount.textContent = neededPods;

        // Update pod visuals
        const pods = scalingPods.querySelectorAll('.scale-pod');
        pods.forEach((pod, index) => {
            if (index < neededPods) {
                pod.classList.add('active');
            } else {
                pod.classList.remove('active');
            }
        });

        // Update HPA status
        if (cpu > 70) {
            hpaAction.textContent = 'Scaling Up ↑';
            hpaAction.className = 'scaling-up';
        } else if (cpu < 40 && neededPods > 3) {
            hpaAction.textContent = 'Scaling Down ↓';
            hpaAction.className = 'scaling-down';
        } else {
            hpaAction.textContent = 'Stable';
            hpaAction.className = 'stable';
        }

        // Update traffic meter color
        if (value < 33) {
            trafficMeter.style.background = 'linear-gradient(90deg, #00ff88, #00ff88)';
        } else if (value < 66) {
            trafficMeter.style.background = 'linear-gradient(90deg, #00ff88, #ffd93d)';
        } else {
            trafficMeter.style.background = 'linear-gradient(90deg, #00ff88, #ffd93d, #ff4757)';
        }
    }

    slider.addEventListener('input', (e) => {
        updateScaling(parseInt(e.target.value));
    });

    // Initialize
    updateScaling(20);
}

// ============================================
// Scroll Animations
// ============================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.explanation-card, .method-card, .company-card, .k8s-company, .summary-item'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// Load Balancer Demo
// ============================================
function initLoadBalancerDemo() {
    const startBtn = document.getElementById('startLB');
    const burstBtn = document.getElementById('sendBurstLB');
    const resetBtn = document.getElementById('resetLB');
    const algorithmSelect = document.getElementById('lbAlgorithm');
    const totalRequestsEl = document.getElementById('totalRequests');
    const lbIcon = document.querySelector('.lb-icon');
    const algorithmCards = document.querySelectorAll('.algorithm-card');

    if (!startBtn) return;

    let servers = [
        { id: 1, connections: 0, weight: 3, requests: [] },
        { id: 2, connections: 0, weight: 2, requests: [] },
        { id: 3, connections: 0, weight: 1, requests: [] }
    ];

    let totalRequests = 0;
    let roundRobinIndex = 0;
    let weightedIndex = 0;
    let weightedCounter = 0;
    let lbInterval = null;
    let ipMap = {};

    function updateAlgorithmCards(algorithm) {
        algorithmCards.forEach(card => {
            card.classList.remove('active');
            if (card.getAttribute('data-algo') === algorithm) {
                card.classList.add('active');
            }
        });
    }

    function selectServer(algorithm) {
        switch (algorithm) {
            case 'round-robin':
                const server = servers[roundRobinIndex];
                roundRobinIndex = (roundRobinIndex + 1) % servers.length;
                return server;

            case 'least-connections':
                return servers.reduce((min, s) => s.connections < min.connections ? s : min);

            case 'ip-hash':
                const ip = `192.168.1.${Math.floor(Math.random() * 255)}`;
                if (!ipMap[ip]) {
                    ipMap[ip] = servers[Math.floor(Math.random() * servers.length)];
                }
                return ipMap[ip];

            case 'weighted':
                const totalWeight = servers.reduce((sum, s) => sum + s.weight, 0);
                weightedCounter++;
                let cumulative = 0;
                for (const s of servers) {
                    cumulative += s.weight;
                    if ((weightedCounter % totalWeight) < cumulative) {
                        return s;
                    }
                }
                return servers[0];

            default:
                return servers[0];
        }
    }

    function sendRequest() {
        const algorithm = algorithmSelect.value;
        const selectedServer = selectServer(algorithm);

        // Animate user icon
        const userIcons = document.querySelectorAll('.user-icon');
        const randomUser = userIcons[Math.floor(Math.random() * userIcons.length)];
        randomUser.classList.add('sending');
        setTimeout(() => randomUser.classList.remove('sending'), 500);

        // Animate load balancer
        lbIcon.classList.add('active');
        setTimeout(() => lbIcon.classList.remove('active'), 300);

        // Update server
        selectedServer.connections++;
        totalRequests++;
        totalRequestsEl.textContent = totalRequests;

        // Add request dot
        const requestId = Date.now();
        selectedServer.requests.push(requestId);

        // Update UI
        updateServerUI(selectedServer);

        // Animate server receiving
        const serverEl = document.querySelector(`[data-server="${selectedServer.id}"]`);
        serverEl.classList.add('receiving');
        setTimeout(() => serverEl.classList.remove('receiving'), 300);

        // Remove request after random time (simulating processing)
        const processingTime = 1000 + Math.random() * 2000;
        setTimeout(() => {
            selectedServer.connections = Math.max(0, selectedServer.connections - 1);
            selectedServer.requests = selectedServer.requests.filter(r => r !== requestId);
            updateServerUI(selectedServer);
        }, processingTime);
    }

    function updateServerUI(server) {
        const connEl = document.getElementById(`server${server.id}Conn`);
        const loadEl = document.getElementById(`server${server.id}Load`);
        const requestsEl = document.getElementById(`server${server.id}Requests`);

        connEl.textContent = server.connections;

        const loadPercentage = Math.min(100, server.connections * 10);
        loadEl.style.width = `${loadPercentage}%`;

        // Change color based on load
        if (loadPercentage > 80) {
            loadEl.style.background = 'linear-gradient(90deg, #ff4757, #ff6b6b)';
        } else if (loadPercentage > 50) {
            loadEl.style.background = 'linear-gradient(90deg, #ffd93d, #ffab00)';
        } else {
            loadEl.style.background = 'var(--gradient-primary)';
        }

        // Update request dots
        requestsEl.innerHTML = server.requests.slice(0, 10).map(() =>
            '<div class="request-dot">●</div>'
        ).join('');
    }

    function resetServers() {
        servers.forEach(server => {
            server.connections = 0;
            server.requests = [];
            updateServerUI(server);
        });
        totalRequests = 0;
        totalRequestsEl.textContent = '0';
        roundRobinIndex = 0;
        weightedCounter = 0;
        ipMap = {};
    }

    algorithmSelect.addEventListener('change', () => {
        updateAlgorithmCards(algorithmSelect.value);
    });

    startBtn.addEventListener('click', () => {
        if (lbInterval) {
            clearInterval(lbInterval);
            lbInterval = null;
            startBtn.querySelector('span').textContent = '▶️ Start Load Balancer Demo';
            return;
        }

        startBtn.querySelector('span').textContent = '⏸️ Stop Demo';
        updateAlgorithmCards(algorithmSelect.value);

        lbInterval = setInterval(() => {
            sendRequest();
        }, 300);
    });

    burstBtn.addEventListener('click', () => {
        // Send 10 requests rapidly
        for (let i = 0; i < 10; i++) {
            setTimeout(() => sendRequest(), i * 50);
        }
    });

    resetBtn.addEventListener('click', () => {
        if (lbInterval) {
            clearInterval(lbInterval);
            lbInterval = null;
            startBtn.querySelector('span').textContent = '▶️ Start Load Balancer Demo';
        }
        resetServers();
        algorithmCards.forEach(card => card.classList.remove('active'));
    });

    // Initialize algorithm card highlight
    updateAlgorithmCards(algorithmSelect.value);
}

// ============================================
// Live Event Queue Simulation
// ============================================
function initLiveEventSimulation() {
    const startBtn = document.getElementById('startSimulation');
    const addEventBtn = document.getElementById('addRandomEvent');
    const resetBtn = document.getElementById('resetSimulation');
    const eventStream = document.getElementById('eventStream');
    const queueVisual = document.getElementById('queueVisual');
    const processorVisual = document.getElementById('processorVisual');
    const completedList = document.getElementById('completedList');
    const eventsProcessedEl = document.getElementById('eventsProcessed');
    const avgProcessingTimeEl = document.getElementById('avgProcessingTime');
    const queueLengthEl = document.getElementById('queueLength');

    if (!startBtn) return;

    const eventTypes = [
        { type: 'connection', icon: '🔌', name: 'New Connection', time: 50 },
        { type: 'data', icon: '📨', name: 'HTTP Request', time: 100 },
        { type: 'file', icon: '📄', name: 'File Read', time: 150 },
        { type: 'database', icon: '🗄️', name: 'DB Query', time: 200 },
        { type: 'timer', icon: '⏰', name: 'Timer Callback', time: 80 },
        { type: 'error', icon: '❌', name: 'Error Event', time: 30 }
    ];

    let queue = [];
    let isProcessing = false;
    let eventsProcessed = 0;
    let totalProcessingTime = 0;
    let simulationInterval = null;

    function addEvent(eventData = null) {
        const event = eventData || eventTypes[Math.floor(Math.random() * eventTypes.length)];
        const eventId = Date.now() + Math.random();

        // Add to stream
        const streamItem = document.createElement('div');
        streamItem.className = `event-item ${event.type}`;
        streamItem.innerHTML = `
            <span class="event-icon">${event.icon}</span>
            <span class="event-name">${event.name}</span>
            <span class="event-time">${event.time}ms</span>
        `;
        eventStream.insertBefore(streamItem, eventStream.firstChild);

        // Add to queue
        queue.push({ ...event, id: eventId });
        updateQueueVisual();

        // Keep stream manageable
        if (eventStream.children.length > 10) {
            eventStream.removeChild(eventStream.lastChild);
        }
    }

    function updateQueueVisual() {
        if (queue.length === 0) {
            queueVisual.innerHTML = '<div class="queue-empty">Queue Empty</div>';
        } else {
            queueVisual.innerHTML = queue.map(e => `
                <div class="event-item ${e.type}">
                    <span class="event-icon">${e.icon}</span>
                    <span class="event-name">${e.name}</span>
                </div>
            `).join('');
        }
        queueLengthEl.textContent = queue.length;
    }

    function processNextEvent() {
        if (queue.length === 0 || isProcessing) {
            processorVisual.innerHTML = '<div class="processor-idle">Waiting...</div>';
            return;
        }

        isProcessing = true;
        const event = queue.shift();
        updateQueueVisual();

        // Show processing
        processorVisual.innerHTML = `
            <div class="processing-event">
                <div class="process-icon">${event.icon}</div>
                <div class="process-name">${event.name}</div>
                <div class="process-progress">
                    <div class="process-progress-fill" style="animation-duration: ${event.time}ms"></div>
                </div>
            </div>
        `;

        // Complete after processing time
        setTimeout(() => {
            // Add to completed
            const completedItem = document.createElement('div');
            completedItem.className = 'completed-item';
            completedItem.innerHTML = `
                <span class="check-icon">✓</span>
                <span>${event.name}</span>
            `;
            completedList.insertBefore(completedItem, completedList.firstChild);

            // Keep list manageable
            if (completedList.children.length > 8) {
                completedList.removeChild(completedList.lastChild);
            }

            // Update stats
            eventsProcessed++;
            totalProcessingTime += event.time;
            eventsProcessedEl.textContent = eventsProcessed;
            avgProcessingTimeEl.textContent = Math.round(totalProcessingTime / eventsProcessed) + 'ms';

            isProcessing = false;
            processNextEvent();
        }, event.time);
    }

    startBtn.addEventListener('click', () => {
        if (simulationInterval) {
            clearInterval(simulationInterval);
            simulationInterval = null;
            startBtn.querySelector('span').textContent = '▶️ Start Simulation';
            return;
        }

        startBtn.querySelector('span').textContent = '⏸️ Pause Simulation';

        // Add initial events
        for (let i = 0; i < 3; i++) {
            setTimeout(() => addEvent(), i * 200);
        }

        // Continuously add events
        simulationInterval = setInterval(() => {
            if (Math.random() > 0.3) {
                addEvent();
            }
            processNextEvent();
        }, 500);
    });

    addEventBtn.addEventListener('click', () => {
        addEvent();
        processNextEvent();
    });

    resetBtn.addEventListener('click', () => {
        if (simulationInterval) {
            clearInterval(simulationInterval);
            simulationInterval = null;
        }
        queue = [];
        isProcessing = false;
        eventsProcessed = 0;
        totalProcessingTime = 0;

        eventStream.innerHTML = '';
        queueVisual.innerHTML = '<div class="queue-empty">Queue Empty</div>';
        processorVisual.innerHTML = '<div class="processor-idle">Waiting...</div>';
        completedList.innerHTML = '';
        eventsProcessedEl.textContent = '0';
        avgProcessingTimeEl.textContent = '0ms';
        queueLengthEl.textContent = '0';
        startBtn.querySelector('span').textContent = '▶️ Start Simulation';
    });
}

// ============================================
// Utility: Debounce
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// Smooth scroll for all anchor links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// Keyboard Navigation
// ============================================
document.addEventListener('keydown', (e) => {
    const sections = ['hero', 'webserver', 'nginx', 'eventloop', 'kubernetes', 'summary'];
    let currentIndex = 0;

    // Find current section
    sections.forEach((section, index) => {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= 100) {
            currentIndex = index;
        }
    });

    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const nextIndex = Math.min(currentIndex + 1, sections.length - 1);
        document.getElementById(sections[nextIndex])?.scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const prevIndex = Math.max(currentIndex - 1, 0);
        document.getElementById(sections[prevIndex])?.scrollIntoView({ behavior: 'smooth' });
    }
});

console.log('🚀 ServerFlow loaded successfully!');
