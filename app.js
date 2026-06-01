/* ==========================================================================
   THEME MANAGEMENT & LOCAL STORAGE
   ========================================================================== */
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

// Initialize theme from storage or system preference
const savedTheme = localStorage.getItem('portfolio-theme');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    htmlEl.setAttribute('data-theme', savedTheme);
} else {
    htmlEl.setAttribute('data-theme', systemDark ? 'dark' : 'light');
}

// Toggle Theme click handler
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlEl.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlEl.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    
    // Update charts dynamically with the new theme colors
    updateChartThemeColors(newTheme);
});

/* ==========================================================================
   MOBILE NAVIGATION MENU TOGGLER
   ========================================================================== */
const mobileNavToggle = document.getElementById('mobile-nav-toggle');
const navMenu = document.getElementById('nav-menu');

mobileNavToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    mobileNavToggle.classList.toggle('active');
});

// Close menu when clicking outside or on a link
document.addEventListener('click', (e) => {
    if (!mobileNavToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        mobileNavToggle.classList.remove('active');
    }
});

navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileNavToggle.classList.remove('active');
    });
});

/* ==========================================================================
   DYNAMIC SCROLL-PROGRESS INDICATOR & SCROLL SPY
   ========================================================================== */
const scrollProgressBar = document.getElementById('scroll-progress');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // 1. Scroll Progress Bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgressBar.style.width = scrollPercent + '%';

    // 2. Scroll Spy (Active nav indicators)
    let currentActiveId = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;
        if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
            currentActiveId = section.getAttribute('id');
        }
    });

    if (currentActiveId) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentActiveId}`) {
                link.classList.add('active');
            }
        });
    }
});

/* ==========================================================================
   DYNAMIC HERO TYPEWRITER EFFECT
   ========================================================================== */
const typewriterEl = document.getElementById('typewriter');
const typewriterWords = [
    "Data Science Major 📊",
    "Frontend Web Developer 💻",
    "Analytical Thinker 🧠",
    "Gold Medalist Graduate 🥇",
    "Problem Solver 🛠️"
];

let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typeSpeed = 100;

function handleTypewriter() {
    const currentWord = typewriterWords[wordIdx];
    
    if (isDeleting) {
        // Deleting characters
        typewriterEl.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
        typeSpeed = 40; // delete faster
    } else {
        // Typing characters
        typewriterEl.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
        typeSpeed = 100; // standard typing
    }

    if (!isDeleting && charIdx === currentWord.length) {
        // Pausing at end of full typed word
        typeSpeed = 1800; // wait before deleting
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        // Word cleared, move to next
        isDeleting = false;
        wordIdx = (wordIdx + 1) % typewriterWords.length;
        typeSpeed = 400; // slight pause before next word starts typing
    }

    setTimeout(handleTypewriter, typeSpeed);
}

// Start Typewriter
if (typewriterEl) {
    handleTypewriter();
}

/* ==========================================================================
   CHART.JS DYNAMIC COLOR CONSTANTS BASED ON CURRENT THEME
   ========================================================================== */
function getThemeChartColors(theme) {
    const isDark = theme === 'dark';
    return {
        textColor: isDark ? '#f8fafc' : '#0f172a',
        gridColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
        primaryColor: '#6366f1',
        primaryGlow: 'rgba(99, 102, 241, 0.2)',
        accentColor: '#ec4899',
        accentGlow: 'rgba(236, 72, 153, 0.2)',
        successColor: '#10b981',
        successGlow: 'rgba(16, 185, 129, 0.2)'
    };
}

let activeTheme = htmlEl.getAttribute('data-theme') || 'dark';
let colors = getThemeChartColors(activeTheme);

// Keep global references to charts to destroy/update them easily
let academicChart, skillsChart, languageChart;

/* ==========================================================================
   CHART 1: ACADEMIC TRAJECTORY (BAR & LINE HYBRID)
   ========================================================================== */
function renderAcademicChart() {
    const ctx = document.getElementById('academicTrajectoryChart');
    if (!ctx) return;

    academicChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['SSC (Srikakulam)', 'Intermediate (Sri Chaitanya)', 'B.Tech CSE (DS) Topper'],
            datasets: [
                {
                    label: 'Academic Percentage Score',
                    data: [100, 98.3, 92.8], // Normalizing 9.28 CGPA to 92.8% for visual harmony
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.35)', 
                        'rgba(99, 102, 241, 0.65)', 
                        'rgba(236, 72, 153, 0.65)'
                    ],
                    borderColor: [
                        colors.primaryColor,
                        colors.primaryColor,
                        colors.accentColor
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    yAxisID: 'y'
                },
                {
                    label: 'Trend Progression',
                    data: [100, 98.3, 92.8],
                    type: 'line',
                    borderColor: '#10b981',
                    borderWidth: 3,
                    fill: false,
                    tension: 0.2,
                    pointBackgroundColor: '#10b981',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6,
                    yAxisID: 'y'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // We use custom legends or clean descriptors
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) label += ': ';
                            if (context.dataIndex === 2) {
                                label += '9.28 CGPA (Normalized 92.8%)';
                            } else {
                                label += context.raw + '%';
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    min: 70,
                    max: 105,
                    grid: {
                        color: colors.gridColor
                    },
                    ticks: {
                        color: colors.textColor,
                        font: { family: 'Inter', size: 10 }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: colors.textColor,
                        font: { family: 'Outfit', size: 10, weight: 600 }
                    }
                }
            }
        }
    });
}

/* ==========================================================================
   CHART 2: CORE SKILL matrix (DYNAMIC DATA CONFIG)
   ========================================================================== */
// Hardcoded skill dataset groupings for interactive filtration
const skillDatasets = {
    all: {
        labels: ['Python', 'MySQL', 'C & C++', 'HTML/CSS', 'JavaScript', 'Java', 'PHP', 'DSA'],
        values: [90, 85, 85, 92, 88, 80, 75, 82]
    },
    programming: {
        labels: ['Python', 'C & C++', 'Java', 'DSA'],
        values: [90, 85, 80, 82]
    },
    web: {
        labels: ['HTML/CSS', 'JavaScript', 'PHP', 'MySQL'],
        values: [92, 88, 75, 85]
    }
};

function renderSkillsChart() {
    const ctx = document.getElementById('skillsRadarChart');
    if (!ctx) return;

    skillsChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: skillDatasets.all.labels,
            datasets: [{
                label: 'Expertise Level (%)',
                data: skillDatasets.all.values,
                backgroundColor: colors.primaryGlow,
                borderColor: colors.primaryColor,
                borderWidth: 2,
                pointBackgroundColor: colors.primaryColor,
                pointBorderColor: '#ffffff',
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: colors.gridColor
                    },
                    grid: {
                        color: colors.gridColor
                    },
                    pointLabels: {
                        color: colors.textColor,
                        font: { family: 'Outfit', size: 11, weight: 500 }
                    },
                    ticks: {
                        display: false,
                        stepSize: 20
                    },
                    min: 0,
                    max: 100
                }
            }
        }
    });
}

// Handler for the Skill buttons
window.updateSkillChart = function(category) {
    // 1. Manage active button states
    document.querySelectorAll('.skill-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // 2. Fetch specific dataset
    const data = skillDatasets[category];

    // 3. Update chart values dynamically
    skillsChart.data.labels = data.labels;
    skillsChart.data.datasets[0].data = data.values;
    skillsChart.update();
};

/* ==========================================================================
   CHART 3: MULTILINGUAL PROFICIENCY GROUPED BARS
   ========================================================================== */
function renderLanguageChart() {
    const ctx = document.getElementById('languageMatrixChart');
    if (!ctx) return;

    languageChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['English', 'Telugu (Native)', 'Hindi'],
            datasets: [
                {
                    label: 'Speak Fluency',
                    data: [95, 100, 20], // Hindi Speak is empty/no in resume, represented logically
                    backgroundColor: colors.primaryColor,
                    borderRadius: 4
                },
                {
                    label: 'Read Fluency',
                    data: [98, 100, 85],
                    backgroundColor: colors.accentColor,
                    borderRadius: 4
                },
                {
                    label: 'Write Fluency',
                    data: [98, 100, 85],
                    backgroundColor: '#10b981',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    max: 100,
                    grid: {
                        color: colors.gridColor
                    },
                    ticks: {
                        color: colors.textColor,
                        font: { family: 'Inter', size: 10 }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: colors.textColor,
                        font: { family: 'Outfit', size: 11, weight: 600 }
                    }
                }
            }
        }
    });
}

/* Theme color sync across Charts */
function updateChartThemeColors(newTheme) {
    colors = getThemeChartColors(newTheme);
    
    // Update Academic Chart
    if (academicChart) {
        academicChart.options.scales.y.grid.color = colors.gridColor;
        academicChart.options.scales.y.ticks.color = colors.textColor;
        academicChart.options.scales.x.ticks.color = colors.textColor;
        academicChart.update();
    }
    
    // Update Skills Chart
    if (skillsChart) {
        skillsChart.options.scales.r.angleLines.color = colors.gridColor;
        skillsChart.options.scales.r.grid.color = colors.gridColor;
        skillsChart.options.scales.r.pointLabels.color = colors.textColor;
        skillsChart.update();
    }
    
    // Update Languages Chart
    if (languageChart) {
        languageChart.options.scales.y.grid.color = colors.gridColor;
        languageChart.options.scales.y.ticks.color = colors.textColor;
        languageChart.options.scales.x.ticks.color = colors.textColor;
        languageChart.update();
    }
}

// Initialise all visual stats
renderAcademicChart();
renderSkillsChart();
renderLanguageChart();

/* ==========================================================================
   PROJECT 1: INTERACTIVE GYM MANAGEMENT SIMULATOR
   ========================================================================== */
const gymScreen = document.getElementById('gym-sim-screen');

window.runGymSimulation = function(tab) {
    if (!gymScreen) return;

    let innerContent = '';
    
    if (tab === 'dashboard') {
        innerContent = `
            <div class="gym-dashboard-output">
                <h5>Member Dashboard 👤 <span>Active ID: G-8179</span></h5>
                <div class="gym-metrics-grid">
                    <div class="gym-metric-card">
                        <span class="gym-val">24</span>
                        <span class="gym-lbl">Total Workouts</span>
                    </div>
                    <div class="gym-metric-card">
                        <span class="gym-val">92%</span>
                        <span class="gym-lbl">Attendance Rate</span>
                    </div>
                    <div class="gym-metric-card">
                        <span class="gym-val">8.4k</span>
                        <span class="gym-lbl">Kcal Burned</span>
                    </div>
                </div>
                <div class="gym-updates">
                    <strong>🔔 Notification:</strong> Your workout plan has been updated by coach! Complete Chest/Biceps splits today.
                </div>
                <button class="gym-reset-btn" onclick="resetGymSimulation()">← Back to options</button>
            </div>
        `;
    } else if (tab === 'attendance') {
        innerContent = `
            <div class="gym-dashboard-output">
                <h5>Attendance Visual Tracker 🗓️ <span>Checked In</span></h5>
                <div style="font-size: 0.75rem; margin-bottom: 12px; display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center;">
                    <div style="color: #94a3b8; font-weight: bold;">M</div>
                    <div style="color: #94a3b8; font-weight: bold;">T</div>
                    <div style="color: #94a3b8; font-weight: bold;">W</div>
                    <div style="color: #94a3b8; font-weight: bold;">T</div>
                    <div style="color: #94a3b8; font-weight: bold;">F</div>
                    <div style="color: #94a3b8; font-weight: bold;">S</div>
                    <div style="color: #94a3b8; font-weight: bold;">S</div>
                    
                    <div style="background: #10b981; color: white; padding: 4px; border-radius: 2px;">✓</div>
                    <div style="background: #10b981; color: white; padding: 4px; border-radius: 2px;">✓</div>
                    <div style="background: #ef4444; color: white; padding: 4px; border-radius: 2px;">✗</div>
                    <div style="background: #10b981; color: white; padding: 4px; border-radius: 2px;">✓</div>
                    <div style="background: #10b981; color: white; padding: 4px; border-radius: 2px;">✓</div>
                    <div style="background: #10b981; color: white; padding: 4px; border-radius: 2px;">✓</div>
                    <div style="background: #e2e8f0; color: #0f172a; padding: 4px; border-radius: 2px; font-weight: bold;">P</div>
                </div>
                <div class="gym-updates">
                    <strong>Status:</strong> Checked-in today at <strong>09:12 AM</strong>. Streak active: <strong>3 Days</strong>.
                </div>
                <button class="gym-reset-btn" onclick="resetGymSimulation()">← Back to options</button>
            </div>
        `;
    } else if (tab === 'workout') {
        innerContent = `
            <div class="gym-dashboard-output">
                <h5>Active Workout Plan 🏋️ <span>Inter/Advanced</span></h5>
                <div style="font-size: 0.75rem; display: flex; flex-direction: column; gap: 8px; margin-bottom: 12px;">
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                            <span>Bench Press (4 Sets x 10 Reps)</span>
                            <span style="color: var(--color-primary-light);">80% Done</span>
                        </div>
                        <div style="width: 100%; height: 6px; background: #334155; border-radius: 3px; overflow: hidden;">
                            <div style="width: 80%; height: 100%; background: var(--color-primary);"></div>
                        </div>
                    </div>
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                            <span>Incline Dumbbell Fly (3 Sets x 12 Reps)</span>
                            <span style="color: var(--color-accent);">100% Done</span>
                        </div>
                        <div style="width: 100%; height: 6px; background: #334155; border-radius: 3px; overflow: hidden;">
                            <div style="width: 100%; height: 100%; background: var(--color-accent);"></div>
                        </div>
                    </div>
                </div>
                <button class="gym-reset-btn" onclick="resetGymSimulation()">← Back to options</button>
            </div>
        `;
    }
    
    gymScreen.innerHTML = innerContent;
};

window.resetGymSimulation = function() {
    if (!gymScreen) return;
    gymScreen.innerHTML = `
        <div class="sim-welcome">
            <h5>Welcome to GymFit Manager</h5>
            <p>Click a simulated action to see responsive rendering logic:</p>
            <div class="sim-buttons">
                <button class="sim-btn" onclick="runGymSimulation('dashboard')">Member Dashboard</button>
                <button class="sim-btn" onclick="runGymSimulation('attendance')">Check Attendance</button>
                <button class="sim-btn" onclick="runGymSimulation('workout')">Track Workout</button>
            </div>
        </div>
    `;
};

/* ==========================================================================
   PROJECT 2: DYNAMIC DATA SCIENCE SANDBOX (NORMAL BELL CURVE)
   ========================================================================== */
const inputN = document.getElementById('param-n');
const inputMean = document.getElementById('param-mean');
const textN = document.getElementById('n-val');
const textMean = document.getElementById('mean-val');
const resultSE = document.getElementById('res-se');
const resultCI = document.getElementById('res-ci');
const curvePath = document.getElementById('curve-path');
const meanLine = document.getElementById('mean-line');

function computeAndPlotStatistics() {
    if (!inputN || !inputMean) return;

    const N = parseInt(inputN.value);
    const Mean = parseInt(inputMean.value);
    
    // Update metric textual labels
    textN.textContent = N;
    textMean.textContent = Mean;

    // Data science calculations
    const popStdDev = 10; // Fixed population standard deviation
    const standardError = popStdDev / Math.sqrt(N);
    const marginOfError = 1.96 * standardError;
    const confidenceIntervalLower = Mean - marginOfError;
    const confidenceIntervalUpper = Mean + marginOfError;

    // Display statistical summaries
    resultSE.textContent = standardError.toFixed(2);
    resultCI.textContent = `[${confidenceIntervalLower.toFixed(1)}, ${confidenceIntervalUpper.toFixed(1)}]`;

    // Draw the normal curve inside SVG (300px width, 100px height)
    // Mean maps to the center horizontal pixel coordinate
    // The standard deviation represents horizontal stretch
    // Range is X from 0 to 300
    // Center at pixel X = 150
    // As mean slider shifts, we shift center dynamically
    const centerOffset = (Mean - 75) * 2; // mean range is 30 to 120, offset fits SVG limits
    const curveCenter = 150 + centerOffset;
    
    // Scale standard deviation visually to reflect N (Larger N -> narrower curve)
    const visualSigma = 35 / Math.sqrt(N / 150); 
    
    let pathD = `M 0 95 `;
    
    for (let x = 0; x <= 300; x += 2) {
        // Normal PDF equation: y = amplitude * exp( -0.5 * ((x - mean)/sigma)^2 )
        const amplitude = 85; 
        const exponent = -0.5 * Math.pow((x - curveCenter) / visualSigma, 2);
        const y = 95 - amplitude * Math.exp(exponent);
        pathD += `L ${x} ${Math.max(10, Math.min(95, y))} `;
    }
    
    pathD += `L 300 95 Z`;
    curvePath.setAttribute('d', pathD);

    // Reposition mean indicator line
    meanLine.setAttribute('x1', curveCenter);
    meanLine.setAttribute('x2', curveCenter);
}

// Attach sandbox input listeners
if (inputN && inputMean) {
    inputN.addEventListener('input', computeAndPlotStatistics);
    inputMean.addEventListener('input', computeAndPlotStatistics);
    // Initial draw
    computeAndPlotStatistics();
}

/* ==========================================================================
   DEVELOPER CLI CONSOLE TERMINAL
   ========================================================================== */
const cliInput = document.getElementById('cli-input');
const cliOutputContainer = document.getElementById('cli-output-container');

const termHelp = `
Available commands:
  <span class="cli-pink">about</span>     - Career objective & background
  <span class="cli-pink">skills</span>    - Technical skills matrix table
  <span class="cli-pink">timeline</span>  - Journey summary points
  <span class="cli-pink">projects</span>  - Details on Gym Manager & DS Sandbox
  <span class="cli-pink">contact</span>   - Contact channels (Email/Phone/LinkedIn)
  <span class="cli-pink">theme</span>     - Toggle system visual theme
  <span class="cli-pink">clear</span>     - Empties the console interface
`;

const termAbout = `
<span class="cli-cyan">SALINTI UDAYA SAI</span>
-----------------
B.Tech CSE (Data Science) undergraduate at Aditya Institute of Technology and Management, Tekkali.
Acquired Gold Medal for academic performance. Specialized in programming modeling (Python, C, DSA)
paired with frontend web design systems.
`;

const termSkills = `
+--------------------+-------------------------------------------+
| CATEGORY           | STACK INVENTORY                           |
+--------------------+-------------------------------------------+
| Programming        | C, Python, Java, Basics of C++ using DSA  |
| Web & Scripting    | HTML5, CSS3, JavaScript, PHP              |
| Databases          | MySQL, XAMPP                              |
| Operating Systems  | Windows OS                                |
+--------------------+-------------------------------------------+
`;

const termTimeline = `
<span class="cli-yellow">► Journey milestones:</span>
• <strong>SSC Secondary:</strong> 100% GPA Visakha High School (2021)
• <strong>Intermediate:</strong> 98.3% Sri Chaitanya Junior College (2023)
• <strong>AICTE/IBM Internship:</strong> 6 Weeks Front End Development Intern (Aug-Sep 2023)
• <strong>AITAM B.Tech CSE (DS):</strong> Topper with active 9.28 CGPA + Topper Gold Medal (Current)
`;

const termProjects = `
• <strong>Gym Management System:</strong>
  Built with HTML, CSS, and JS. Offers membership tracking, dashboards, profile management, and attendance trackers.
• <strong>Data Science Statistical Sandbox:</strong>
  Simulates Population metrics, Standard Error distributions, Confidence Intervals, and custom SVG Bell Curve plots.
`;

const termContact = `
<span class="cli-green">Contact Hub:</span>
• <strong>Email:</strong> udayasaisalinti@gmail.com
• <strong>Contact:</strong> +91-832822659
• <strong>LinkedIn:</strong> https://www.linkedin.com/in/udaya-sai-salinti-831a61324
• <strong>Location:</strong> Peddapadu, Srikakulam, Andhra Pradesh.
`;

if (cliInput) {
    cliInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = cliInput.value.trim().toLowerCase();
            
            // Print command line
            const userLine = document.createElement('div');
            userLine.className = 'cli-line';
            userLine.innerHTML = `<span class="cli-prompt">uday@portfolio:~$</span> ${cliInput.value}`;
            cliOutputContainer.appendChild(userLine);
            
            // Handle output
            const responseLine = document.createElement('div');
            responseLine.className = 'cli-line';
            
            switch (command) {
                case 'help':
                    responseLine.innerHTML = termHelp;
                    break;
                case 'about':
                    responseLine.innerHTML = termAbout;
                    break;
                case 'skills':
                    responseLine.innerHTML = termSkills;
                    break;
                case 'timeline':
                    responseLine.innerHTML = termTimeline;
                    break;
                case 'projects':
                    responseLine.innerHTML = termProjects;
                    break;
                case 'contact':
                    responseLine.innerHTML = termContact;
                    break;
                case 'clear':
                    cliOutputContainer.innerHTML = '';
                    break;
                case 'theme':
                    const currentTheme = htmlEl.getAttribute('data-theme');
                    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                    htmlEl.setAttribute('data-theme', newTheme);
                    localStorage.setItem('portfolio-theme', newTheme);
                    updateChartThemeColors(newTheme);
                    responseLine.innerHTML = `Theme toggled to <span class="cli-green">${newTheme.toUpperCase()}</span> successfully.`;
                    break;
                case '':
                    break;
                default:
                    responseLine.innerHTML = `<span class="cli-yellow">bash: command not found: ${command}. Type 'help' to review supported terminal calls.</span>`;
            }
            
            if (command !== 'clear' && command !== '') {
                cliOutputContainer.appendChild(responseLine);
                // Add empty spacer
                cliOutputContainer.appendChild(document.createElement('br'));
            }
            
            // Clear input and auto scroll
            cliInput.value = '';
            cliOutputContainer.scrollTop = cliOutputContainer.scrollHeight;
        }
    });

    // Make terminal clickable to focus input
    document.querySelector('.cli-body').addEventListener('click', () => {
        cliInput.focus();
    });
}

/* ==========================================================================
   CONTACT FORM HANDLER & SIMULATION ANIMATION
   ========================================================================== */
const contactForm = document.getElementById('portfolio-contact-form');
const formFeedbackMsg = document.getElementById('form-feedback');
const formSubmitBtn = document.getElementById('form-submit-btn');

window.handleFormSubmission = function(e) {
    e.preventDefault();
    
    if (!contactForm || !formFeedbackMsg || !formSubmitBtn) return;

    // Show sending loading state
    formSubmitBtn.disabled = true;
    formSubmitBtn.innerHTML = `Sending... <span style="display:inline-block; animation: blink 1s infinite;">●</span>`;
    
    // Simulate ajax call
    setTimeout(() => {
        formFeedbackMsg.classList.remove('hidden', 'error', 'success');
        formFeedbackMsg.className = 'form-feedback-msg success';
        formFeedbackMsg.textContent = '🚀 Dynamic submission received successfully! Thank you for connecting with Udaya Sai.';
        
        // Reset form
        contactForm.reset();
        
        // Reset submit button state
        formSubmitBtn.disabled = false;
        formSubmitBtn.innerHTML = `
            Send Dynamic Message
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="btn-icon">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
        `;

        // Hide notification after 6 seconds
        setTimeout(() => {
            formFeedbackMsg.classList.add('hidden');
        }, 6000);
        
    }, 1500);
};
