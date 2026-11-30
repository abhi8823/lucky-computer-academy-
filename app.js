/* ==========================================================================
   Lucky Computer Academy - App Logic & Interactive Features
   ========================================================================== */

// --- GLOBAL VARIABLES & STATE ---
let currentSection = 'home';
let statsAnimated = false;

// Courses Database
let courses = [];

// Courses Database Defaults
const defaultCourses = [
    {
        title: "Tally Prime",
        tag: "Accounting & GST",
        icon: "fa-file-invoice-dollar",
        desc: "Learn advanced business accounting, taxation (GST, TDS), inventory management, and invoice generation in Tally Prime.",
        duration: "3 Months",
        fees: "₹3,500 (Full Course)",
        syllabus: [
            "Introduction to Accounting Principles",
            "Company Creation and Ledger Configuration",
            "Voucher Entries & Double Entry System",
            "GST Invoicing, SGST, CGST, IGST Calculation",
            "TDS, TCS & Payroll Management",
            "Inventory & Stock Group Control",
            "Trial Balance, P&L Account & Balance Sheets",
            "GST Portal Filings & Reconciliation Mock Exercises"
        ]
    },
    {
        title: "CPCT Preparation",
        tag: "M.P. Govt. Job Special",
        icon: "fa-certificate",
        desc: "Specialized training for Computer Proficiency Certification Test. Pass your Hindi/English typing and computer theory exams.",
        duration: "3 Months",
        fees: "₹3,000 (Full Course)",
        syllabus: [
            "Computer Hardware & Software Basics",
            "Windows Operating System & File Management",
            "MS Word, Excel, PowerPoint Deep Dive",
            "Internet, Emails & Web Browsing Security",
            "English Speed Typing Drill (30+ WPM Target)",
            "Hindi Remington GAIL & Inscript Layout Training",
            "Daily Theory Mock Tests & Answer Discussions",
            "Previous Years CPCT Question Papers Solutions"
        ]
    },
    {
        title: "CCC (NIELIT)",
        tag: "National Certification",
        icon: "fa-desktop",
        desc: "Government certified Course on Computer Concepts. Essential qualification for center/state government jobs.",
        duration: "3 Months",
        fees: "₹2,500 (Excluding Exam)",
        syllabus: [
            "Introduction to Computers & GUI Operating Systems",
            "Word Processing (MS Word / LibreOffice Writer)",
            "Spreadsheets (MS Excel / LibreOffice Calc)",
            "Presentation tools (MS PowerPoint / LibreOffice Impress)",
            "Computer Communication, LAN & Internet Web Search",
            "E-mail, Social Networking & E-Governance Services",
            "Digital Financial Tools & Applications (UPI, Netbanking)",
            "Overview of Future Skills & Cyber Security Basics"
        ]
    },
    {
        title: "BCC (NIELIT)",
        tag: "Basic Computer Course",
        icon: "fa-keyboard",
        desc: "Ideal course for beginners to learn operating computers, typing documents, and safely browsing the internet.",
        duration: "2 Months",
        fees: "₹1,800",
        syllabus: [
            "Starting with Computers & OS Operations",
            "Creating files, folders, and organizing directory",
            "Wordpad, Notepad, and MS Paint tools",
            "Basic text typing & formatting standard letters",
            "Browsing websites and searching information",
            "Creating and managing personal E-mail ID",
            "Print commands and scanner configurations",
            "Understanding computer safety rules"
        ]
    },
    {
        title: "Designing Course",
        tag: "Creative Graphic Art",
        icon: "fa-paint-brush",
        desc: "Learn creative poster making, card designing, flex printing setup, and photo editing tools.",
        duration: "3 Months",
        fees: "₹4,000",
        syllabus: [
            "CorelDraw Vector Layouts & Branding Arts",
            "Creating Flex Banners, Pamplets & Visiting Cards",
            "Photoshop Image Editing & Background Cleanups",
            "Layer Styling, Color Correction & Filter Effects",
            "PageMaker Book Layouts & Publishing Work",
            "Hindi/English Typing integration in designs",
            "Importing/Exporting formats & Printing knowledge",
            "Freelancing graphics portfolio setup"
        ]
    },
    {
        title: "MS Office Suite",
        tag: "Office Automation",
        icon: "fa-file-excel",
        desc: "Become proficient in handling corporate worksheets, business documentation, and presentations.",
        duration: "2 Months",
        fees: "₹2,000",
        syllabus: [
            "MS Word: Drafting Letters, Mail Merge, Page Layouts",
            "MS Excel: Pivot Tables, VLOOKUP, HLOOKUP, Logical Formulas",
            "Data Entry optimization & Formatting Styles",
            "MS PowerPoint: Pitch Decks, Slide Transitions & Themes",
            "MS Outlook: Email signatures, calendar schedule, out-of-office",
            "PDF conversions, protecting documents with passwords",
            "Google Sheets & Google Docs collaborative work"
        ]
    },
    {
        title: "Online Portal Work",
        tag: "Cyber Cafe Operations",
        icon: "fa-globe",
        desc: "Learn to fill online exam forms, apply for PAN/Aadhar corrections, and run online digital kiosk centers.",
        duration: "1.5 Months",
        fees: "₹1,500",
        syllabus: [
            "Understanding MP Online & CSC portals",
            "Online Exam Form fillings (PEB, SSC, PSC etc.)",
            "PAN Card Application & Corrections online",
            "E-Shram, Voter ID & Ration Card applications",
            "Ticket bookings (Railway, Flight, Bus portals)",
            "Using digital payment gateways safely",
            "Scanning documents with exact KB resolutions",
            "Cyber cafe setup and management tips"
        ]
    },
    {
        title: "Speed Typing Drills",
        tag: "Exam Typing Prep",
        icon: "fa-i-cursor",
        desc: "Focus solely on typing speeds. Double your typing speed under strict supervision and speed guidelines.",
        duration: "1 to 2 Months",
        fees: "₹1,000 / Month",
        syllabus: [
            "Correct sitting posture and hand placements",
            "Keyboard layouts and blind-touch muscle memory",
            "English speed building & paragraph practices",
            "Hindi Remington Gail Layout special drills",
            "Typing software practices with live errors tracking",
            "Beating exam anxiety with timer practice tests",
            "Tips to increase speed from 20 WPM to 40+ WPM"
        ]
    }
];

function loadCoursesData() {
    const stored = localStorage.getItem('lca_courses');
    if (stored) {
        courses = JSON.parse(stored);
    } else {
        courses = JSON.parse(JSON.stringify(defaultCourses)); // Deep copy
        localStorage.setItem('lca_courses', JSON.stringify(courses));
    }
}

function populateCourseDropdown() {
    const select = document.getElementById('courseSelect');
    if (!select) return;
    
    const currentVal = select.value;
    select.innerHTML = '<option value="" disabled selected>-- Select Course --</option>';
    
    courses.forEach(course => {
        const opt = document.createElement('option');
        opt.value = course.title;
        opt.textContent = `${course.title} (${course.duration} | ${course.fees})`;
        select.appendChild(opt);
    });
    
    if (currentVal) select.value = currentVal;
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initApp();

    // Bind topper photo file change compressor
    const fileInput = document.getElementById('topperPhotoFile');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                compressAndSaveImage(file, function(base64Str) {
                    document.getElementById('topperPhotoBase64').value = base64Str;
                });
            }
        });
    }
});

function initApp() {
    // Load local storage course settings
    loadCoursesData();

    // 1. Render Course Cards
    renderCourseCards();

    // 2. Populate Course Select
    populateCourseDropdown();
    
    // 2.5 Populate Fee Calculator Course Dropdown
    populateCalcDropdown();
    
    // 3. Set Default Joining Date in Form (Today)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('regDate').value = today;

    // 4. Typing text effect in Hero
    initHeroTyping();

    // 5. Set scroll check for stat animation
    window.addEventListener('scroll', checkStatsScroll);
    
    // 6. Initialize typing tutor default
    initTypingTutor();

    // 7. Load and Render Student Typing History
    renderTypingHistory();

    // 8. Render Dynamic Toppers Gallery on Home Page
    renderToppersGallery();
}

// --- DYNAMIC NAV / SPA ROUTING ---
function navigateTo(sectionId) {
    // Hide active section
    document.querySelectorAll('.app-section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
    }

    // Set nav link active
    const activeLink = Array.from(document.querySelectorAll('.nav-link')).find(link => link.getAttribute('href') === `#${sectionId}`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    // Close mobile menu if open
    const mainNav = document.getElementById('mainNav');
    mainNav.classList.remove('mobile-active');

    // Custom actions per section
    if (sectionId === 'admin') {
        checkAdminLoginState();
    }
    
    window.scrollTo(0, 0);
}

function toggleMobileMenu() {
    const mainNav = document.getElementById('mainNav');
    mainNav.classList.toggle('mobile-active');
}

// --- HERO ANIMATIONS ---
function initHeroTyping() {
    const phrases = ["Tally Prime", "CPCT Prep", "CCC Certification", "Remington Typing", "Graphic Design", "Office Automation"];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    const typingSpan = document.getElementById('typing-text');

    function type() {
        const currentPhrase = phrases[phraseIdx];
        if (isDeleting) {
            typingSpan.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingSpan.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
        }

        let typingSpeed = isDeleting ? 50 : 120;

        if (!isDeleting && charIdx === currentPhrase.length) {
            typingSpeed = 2000; // Pause at end of phrase
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing next
        }

        setTimeout(type, typingSpeed);
    }
    type();
}

function checkStatsScroll() {
    if (statsAnimated || currentSection !== 'home') return;

    const statsSec = document.querySelector('.stats-section');
    if (!statsSec) return;

    const rect = statsSec.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;

    if (isVisible) {
        animateStats();
        statsAnimated = true;
    }
}

function animateStats() {
    document.querySelectorAll('.stat-number').forEach(numElement => {
        const targetVal = parseInt(numElement.getAttribute('data-target'));
        let currentVal = 0;
        const duration = 1500; // ms
        const increment = Math.ceil(targetVal / (duration / 30));
        
        const counterTimer = setInterval(() => {
            currentVal += increment;
            if (currentVal >= targetVal) {
                numElement.textContent = targetVal + (numElement.getAttribute('data-target') === '98' ? '%' : '+');
                clearInterval(counterTimer);
            } else {
                numElement.textContent = currentVal;
            }
        }, 30);
    });
}

// --- COURSES GENERATION & MODALS ---
function renderCourseCards() {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    courses.forEach((course, index) => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-card-header">
                <i class="fas ${course.icon}"></i>
                <span class="course-badge">${course.tag}</span>
            </div>
            <div class="course-card-body">
                <h3>${course.title}</h3>
                <p>${course.desc}</p>
                <div class="course-meta">
                    <span><i class="far fa-clock"></i> ${course.duration}</span>
                    <span><i class="fas fa-tags"></i> ${course.fees}</span>
                </div>
            </div>
            <div class="course-card-footer">
                <button class="btn btn-secondary btn-sm" onclick="openSyllabusModal(${index})">
                    <i class="fas fa-list-ul"></i> View Details & Syllabus
                </button>
            </div>
        `;
        coursesGrid.appendChild(card);
    });
}

function openSyllabusModal(index) {
    const course = courses[index];
    const modal = document.getElementById('syllabusModal');
    const modalTitle = document.getElementById('modalCourseTitle');
    const modalBody = document.getElementById('modalCourseBody');

    modalTitle.textContent = `${course.title} - Detailed Syllabus`;
    
    let syllabusHTML = `
        <div style="margin-bottom: 15px;">
            <p><strong>Duration:</strong> ${course.duration}</p>
            <p><strong>Course Fee:</strong> ${course.fees}</p>
            <p style="margin-top: 10px; color: var(--text-muted);">${course.desc}</p>
        </div>
        <h4>Syllabus Chapters:</h4>
        <ul class="syllabus-list">
    `;

    course.syllabus.forEach(item => {
        syllabusHTML += `<li>${item}</li>`;
    });

    syllabusHTML += `</ul>`;

    modalBody.innerHTML = syllabusHTML;
    modal.classList.add('active');
}

function closeSyllabusModal() {
    document.getElementById('syllabusModal').classList.remove('active');
}

// --- ADMISSION PORTAL & LocalStorage STORAGE ---
function calculateAge() {
    const dobValue = document.getElementById('dob').value;
    if (!dobValue) return;

    const dobDate = new Date(dobValue);
    const today = new Date();
    
    let age = today.getFullYear() - dobDate.getFullYear();
    const monthDiff = today.getMonth() - dobDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
        age--;
    }

    document.getElementById('studentAge').value = age >= 0 ? age : 0;
}

function handleRegistrationSubmit(event) {
    event.preventDefault();

    // 0. Parse tuition fee dynamically
    const selectedCourseObj = courses.find(c => c.title === document.getElementById('courseSelect').value);
    let parsedCourseFee = 3000;
    if (selectedCourseObj) {
        parsedCourseFee = parseInt(selectedCourseObj.fees.replace(/[^\d]/g, '')) || 3000;
    }

    // 1. Gather form fields
    const registrationData = {
        id: 'LCA-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000),
        regDate: document.getElementById('regDate').value,
        course: document.getElementById('courseSelect').value,
        diploma: document.querySelector('input[name="diplomaOpt"]:checked').value,
        studentName: document.getElementById('studentName').value.trim(),
        fatherName: document.getElementById('fatherName').value.trim(),
        motherName: document.getElementById('motherName').value.trim(),
        dob: document.getElementById('dob').value,
        gender: document.getElementById('genderSelect').value,
        age: document.getElementById('studentAge').value,
        aadhar: document.getElementById('aadharNum').value,
        religion: document.getElementById('religionSelect').value,
        address: document.getElementById('addressText').value.trim(),
        city: document.getElementById('cityText').value.trim(),
        distt: document.getElementById('disttText').value.trim(),
        pincode: document.getElementById('pincodeVal').value,
        phone: document.getElementById('phoneNum').value,
        parentPhone: document.getElementById('parentPhone').value,
        email: document.getElementById('emailAddr').value.trim(),
        classDegree: document.getElementById('classDegree').value.trim(),
        schoolCollege: document.getElementById('schoolCollege').value.trim(),
        passingClass: document.getElementById('passingClass').value.trim() || 'N/A',
        passingYear: document.getElementById('passingYear').value,
        examDate: '',
        examTime: '11:00 AM - 01:00 PM (Batch A)',
        examVenue: 'Lucky Computer Academy, Main Practical Lab, Nowgong',
        certGrade: 'Pending',
        certIssueDate: '',
        totalFee: parsedCourseFee,
        paidFee: 0,
        feeLogs: 'Registered Online. Payment Pending.'
    };

    // 2. Save to LocalStorage
    let existingList = JSON.parse(localStorage.getItem('lca_registrations')) || [];
    existingList.push(registrationData);
    localStorage.setItem('lca_registrations', JSON.stringify(existingList));

    // 3. Compile Printable Receipt Slip Layout
    generatePrintSlip(registrationData);

    // 4. Show success alert detailing how to download admit cards
    alert(`Registration Successful!\n\nYour Registration Number is: ${registrationData.id}\n\nYou can use this ID in the "Student Zone" tab to download your Admit Card and verify your Certificate!`);

    // 5. Show Modal receipt preview
    document.getElementById('receiptModal').classList.add('active');
}

function resetAdmissionForm() {
    document.getElementById('registrationForm').reset();
    document.getElementById('studentAge').value = '';
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('regDate').value = today;
}

function generatePrintSlip(data) {
    const slipArea = document.getElementById('printSlipArea');
    slipArea.innerHTML = `
        <div class="print-slip-header">
            <div class="logo-wrapper">
                <div class="print-logo-box">LCA</div>
                <h2>LUCKY COMPUTER ACADEMY</h2>
            </div>
            <p>Shop No. 13 Nagar Palika Building, Nowgong, Dist. Chhatarpur (M.P.)</p>
            <p>Helpline: +91 7024958270, +91 9893782937 | Email: info@luckyacademy.com</p>
            <div class="print-form-title">STUDENT REGISTRATION RECEIPT SLIP</div>
        </div>

        <div class="print-meta-grid">
            <div class="print-field"><strong>Reg No:</strong> ${data.id}</div>
            <div class="print-field"><strong>Joining Date:</strong> ${data.regDate}</div>
            <div class="print-field"><strong>Requested Diploma:</strong> ${data.diploma}</div>
        </div>

        <h3 class="print-section-title">Personal Details</h3>
        <div class="print-data-grid">
            <div class="print-field"><strong>Student's Name:</strong> ${data.studentName}</div>
            <div class="print-field"><strong>Gender:</strong> ${data.gender}</div>
            <div class="print-field"><strong>Father's Name:</strong> ${data.fatherName}</div>
            <div class="print-field"><strong>Date of Birth:</strong> ${data.dob} (Age: ${data.age})</div>
            <div class="print-field"><strong>Mother's Name:</strong> ${data.motherName}</div>
            <div class="print-field"><strong>Aadhar Number:</strong> ${data.aadhar}</div>
            <div class="print-field"><strong>Religion:</strong> ${data.religion}</div>
            <div class="print-field print-full-width"><strong>Full Address:</strong> ${data.address}, ${data.city}, Dist: ${data.distt} - ${data.pincode}</div>
        </div>

        <h3 class="print-section-title">Contact Information</h3>
        <div class="print-data-grid">
            <div class="print-field"><strong>Student Phone:</strong> ${data.phone}</div>
            <div class="print-field"><strong>Parent Phone:</strong> ${data.parentPhone}</div>
            <div class="print-field print-full-width"><strong>Email Address:</strong> ${data.email}</div>
        </div>

        <h3 class="print-section-title">Academic Qualifications</h3>
        <div class="print-data-grid">
            <div class="print-field"><strong>Last Class/Degree:</strong> ${data.classDegree}</div>
            <div class="print-field"><strong>School / College:</strong> ${data.schoolCollege}</div>
            <div class="print-field"><strong>Passing Subject Details:</strong> ${data.passingClass}</div>
            <div class="print-field"><strong>Year of Passing:</strong> ${data.passingYear}</div>
        </div>

        <div style="border: 1px solid #000000; padding: 10px; margin-top: 25px; font-size: 0.88rem; display: grid; grid-template-columns: 1.5fr 1fr; gap: 15px;">
            <div>
                <strong>Selected Course Training:</strong> <br>
                <span style="font-size: 1.05rem; text-transform: uppercase; font-weight: 700; text-decoration: underline;">${data.course}</span>
            </div>
            <div style="border-left: 1px solid #000000; padding-left: 15px; font-size: 0.8rem; line-height: 1.4;">
                <strong>Fee Summary:</strong> <br>
                Total Fee: <strong>₹${data.totalFee !== undefined ? data.totalFee : 3000}</strong> <br>
                Paid Fee: <strong>₹${data.paidFee !== undefined ? data.paidFee : 0}</strong> <br>
                Balance Due: <strong>₹${(data.totalFee !== undefined ? data.totalFee : 3000) - (data.paidFee !== undefined ? data.paidFee : 0)}</strong>
            </div>
        </div>

        <div class="print-sign-row">
            <div class="print-sign-box">Student's Signature</div>
            <div class="print-sign-box">Authorized Seal & Signature</div>
        </div>

        <div class="print-slip-note">
            Note: Admission will be activated upon physical verification of Aadhar copy and payment of registration advance fees at the Academy Office counter. <br>
            <strong>For Student:</strong> Use your Registration ID: <strong>${data.id}</strong> in the <strong>Student Zone</strong> tab of the website to download your exam Admit Card or verify your Completion Certificate!
        </div>
    `;
}

function closeReceiptModal() {
    document.getElementById('receiptModal').classList.remove('active');
    resetAdmissionForm();
    navigateTo('home');
}

function printReceipt() {
    window.print();
}

// --- INTERACTIVE SPEED TYPING TUTOR ---
let typingTimer = null;
let timeLeft = 60;
let typingActive = false;
let correctCharCount = 0;
let totalTypedCount = 0;
let originalText = '';
let targetCharacters = [];

const textBank = {
    en: [
        "The quick brown fox jumps over the lazy dog. A computer is an electronic device that manipulates information or data. It has the ability to store, retrieve, and process data. You may already know that you can use a computer to type documents, send email, play games, and browse the Web. Microsoft Office is a suite of applications designed to help with productivity.",
        "Computer proficiency is essential for competitive examinations. Keyboard layouts play a major role in achieving maximum speeds. Keep practicing blind typing routines where your palms rest on the home row keys. Home row consists of A S D F for the left hand and J K L semicolon for the right hand. Daily effort yields outstanding accuracy."
    ],
    hi_kruti: [
        "dE;wVj ,d bysDVªkWfud midj.k gS tks lwpuk rFkk vkadMksa dks ifjPkkfyr djrk gSA blesa vkadMksa dks laxfzgr djus rFHA ifj’kksf/kr djus dh fof’k"
    ],
    hi_gail: [
        "कंप्यूटर एक इलेक्ट्रॉनिक उपकरण है जो सूचना तथा आंकड़ों को संकलित और विश्लेषित करता है। शासकीय सेवा के लिए कंप्यूटर दक्षता प्रमाणीकरण परीक्षा उत्तीर्ण करना अनिवार्य होता है। इसमें हिंदी टंकण हेतु रेमिंगटन गेल कीबोर्ड लेआउट का प्रयोग किया जाता है। नियमित अभ्यास ही गति बढ़ाने का एकमात्र मार्ग है।"
    ]
};

// Hindi Remington Gail simulated physical key mappings
// Allows typing standard keyboard and outputs Hindi Remington Gail characters in target box
const gailMap = {
    'a': 'ं', 'b': 'इ', 'c': 'ब', 'd': 'क', 'e': 'म', 'f': 'ि', 'g': 'ह', 'h': 'ी', 'i': 'प', 'j': 'र', 'k': 'ा', 'l': 'स', 'm': 'उ', 'n': 'द', 'o': 'व', 'p': 'च', 'q': 'ु', 'r': 'त', 's': 'े', 't': 'ज', 'u': 'न', 'v': 'अ', 'w': 'ू', 'x': 'ग', 'y': 'ल', 'z': '्र',
    'A': 'ं', 'B': 'इ', 'C': 'ब्', 'D': 'क्', 'E': 'म्', 'F': 'थ', 'G': 'ळ', 'H': 'भ', 'I': 'प्', 'J': 'श्र', 'K': 'ज्ञ', 'L': 'श्', 'M': 'उ्', 'N': 'द्', 'O': 'व्', 'P': 'च्', 'Q': 'फ', 'R': 'त्', 'S': 'ै', 'T': 'ज्', 'U': 'न्', 'V': 'अ्', 'W': 'ू', 'X': 'ग्', 'Y': 'ल्', 'Z': 'र्',
    ';': 'य', ':': 'रू', '[': 'ख', '{': 'ख्', ']': ':', ',': 'ए', '.': 'ण्', '/': 'ध', ' ': ' '
};

function initTypingTutor() {
    clearInterval(typingTimer);
    typingTimer = null;
    typingActive = false;
    correctCharCount = 0;
    totalTypedCount = 0;

    const lang = document.getElementById('typingLang').value;
    timeLeft = parseInt(document.getElementById('typingDuration').value);
    
    document.getElementById('wpmVal').textContent = '0';
    document.getElementById('accuracyVal').textContent = '100%';
    document.getElementById('errorVal').textContent = '0';
    document.getElementById('timeRemaining').textContent = timeLeft + 's';
    
    const inputArea = document.getElementById('typingInput');
    inputArea.value = '';
    inputArea.disabled = false;

    // Pick random text
    const bank = textBank[lang] || textBank['en'];
    originalText = bank[Math.floor(Math.random() * bank.length)];
    targetCharacters = originalText.split('');

    renderTargetText();
}

function renderTargetText() {
    const pane = document.getElementById('typingTarget');
    pane.innerHTML = '';
    
    targetCharacters.forEach((char, idx) => {
        const span = document.createElement('span');
        span.textContent = char;
        if (idx === 0) span.className = 'char-current';
        pane.appendChild(span);
    });
}

function handleTypingInput(textarea) {
    if (!typingActive && textarea.value.length > 0) {
        startTypingTimer();
    }

    let inputString = textarea.value;
    const lang = document.getElementById('typingLang').value;

    // Simulated Remington GAIL Key Translation
    if (lang === 'hi_gail') {
        // Translate latest typed keystrokes to Hindi Remington GAIL
        const originalInput = textarea.value;
        let translatedStr = '';
        for (let i = 0; i < originalInput.length; i++) {
            const char = originalInput[i];
            // If it's already translated, leave it, else translate
            if (gailMap[char]) {
                translatedStr += gailMap[char];
            } else {
                translatedStr += char;
            }
        }
        textarea.value = translatedStr;
        inputString = translatedStr;
    }

    totalTypedCount = inputString.length;
    correctCharCount = 0;

    const paneSpans = document.getElementById('typingTarget').children;
    
    for (let i = 0; i < paneSpans.length; i++) {
        const span = paneSpans[i];
        
        if (i < inputString.length) {
            if (inputString[i] === targetCharacters[i]) {
                span.className = 'char-correct';
                correctCharCount++;
            } else {
                span.className = 'char-incorrect';
            }
        } else if (i === inputString.length) {
            span.className = 'char-current';
        } else {
            span.className = '';
        }
    }

    // Adjust Scroll positioning
    const activeSpan = paneSpans[inputString.length];
    if (activeSpan) {
        activeSpan.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    // Stats calculations
    const accuracy = totalTypedCount > 0 ? Math.round((correctCharCount / totalTypedCount) * 100) : 100;
    const errors = totalTypedCount - correctCharCount;
    
    const minutesElapsed = (parseInt(document.getElementById('typingDuration').value) - timeLeft) / 60;
    const effectiveMinutes = minutesElapsed > 0 ? minutesElapsed : (1 / 60); // guard division by 0
    const wpm = Math.round((correctCharCount / 5) / effectiveMinutes);

    document.getElementById('accuracyVal').textContent = accuracy + '%';
    document.getElementById('errorVal').textContent = errors >= 0 ? errors : 0;
    document.getElementById('wpmVal').textContent = wpm;

    // Test complete condition
    if (inputString.length >= targetCharacters.length) {
        endTypingTest();
    }
}

function startTypingTimer() {
    typingActive = true;
    const totalDuration = timeLeft;

    typingTimer = setInterval(() => {
        timeLeft--;
        document.getElementById('timeRemaining').textContent = timeLeft + 's';

        // Recalculate WPM live
        const minutesElapsed = (totalDuration - timeLeft) / 60;
        const wpm = Math.round((correctCharCount / 5) / minutesElapsed);
        document.getElementById('wpmVal').textContent = wpm;

        if (timeLeft <= 0) {
            endTypingTest();
        }
    }, 1000);
}

function endTypingTest() {
    clearInterval(typingTimer);
    document.getElementById('typingInput').disabled = true;
    typingActive = false;

    const finalWpm = document.getElementById('wpmVal').textContent;
    const finalAccuracy = document.getElementById('accuracyVal').textContent;
    
    alert(`Typing Test Completed!\nSpeed: ${finalWpm} WPM\nAccuracy: ${finalAccuracy}`);

    saveTypingResult(finalWpm, finalAccuracy);
}

// --- CPCT & CCC MOCK QUIZ ENGINE ---
const quizQuestions = [
    {
        q: "What is the shortcut key to close the active window in Windows?",
        q_hi: "विंडोज़ में सक्रिय विंडो को बंद करने के लिए शॉर्टकट कुंजी क्या है?",
        options: ["Ctrl + F4", "Alt + F4", "Shift + F4", "Win + D"],
        ans: 1,
        exp: "Alt + F4 is the default keyboard shortcut used to close the currently active application window in Windows OS.",
        exp_hi: "Alt + F4 का उपयोग विंडोज़ में वर्तमान में सक्रिय एप्लिकेशन विंडो या सॉफ़्टवेयर को तुरंत बंद करने के लिए किया जाता है।"
    },
    {
        q: "In MS Excel, cell address 'A$5' represents which type of cell referencing?",
        q_hi: "एमएस एक्सेल में, सेल एड्रेस 'A$5' किस प्रकार के सेल रेफरेंसिंग को दर्शाता है?",
        options: ["Relative Referencing", "Absolute Referencing", "Mixed Referencing", "Default Referencing"],
        ans: 2,
        exp: "Mixed referencing occurs when either the row or the column is locked. In 'A$5', the row (5) is locked with '$', while the column (A) is free.",
        exp_hi: "मिश्रित संदर्भ (Mixed referencing) तब होता है जब केवल एक (कॉलम या रो) को डॉलर '$' चिन्ह द्वारा लॉक किया जाए। यहाँ 'A$5' में रो '5' लॉक है।"
    },
    {
        q: "Which protocol is used for sending electronic mail over networks?",
        q_hi: "नेटवर्क पर इलेक्ट्रॉनिक मेल भेजने के लिए किस प्रोटोकॉल का उपयोग किया जाता है?",
        options: ["POP3", "IMAP", "SMTP", "FTP"],
        ans: 2,
        exp: "SMTP (Simple Mail Transfer Protocol) is strictly used for sending emails. POP3 and IMAP are used for receiving and downloading emails.",
        exp_hi: "SMTP (सिंपल मेल ट्रांसफर प्रोटोकॉल) का उपयोग केवल ईमेल भेजने के लिए किया जाता है। ईमेल प्राप्त करने के लिए POP3 या IMAP का उपयोग किया जाता है।"
    },
    {
        q: "Which of the following is considered the brain of the computer?",
        q_hi: "निम्नलिखित में से किसे कंप्यूटर का मस्तिष्क माना जाता है?",
        options: ["RAM", "CPU", "Hard Disk", "Motherboard"],
        ans: 1,
        exp: "The CPU (Central Processing Unit) performs all data processing operations, calculations, and controls the computer, hence called the brain.",
        exp_hi: "CPU (सेंट्रल प्रोसेसिंग यूनिट) कंप्यूटर के भीतर सभी निर्देशों, गणनाओं और प्रक्रियाओं को निष्पादित करता है, इसलिए इसे कंप्यूटर का दिमाग कहते हैं।"
    },
    {
        q: "ASCII stands for:",
        q_hi: "ASCII का पूर्ण रूप (अर्थ) है:",
        options: [
            "American Standard Code for Information Interchange",
            "American Standard Code for Internet Infrastructure",
            "African Standard Code for Information Interchange",
            "All Standard Code for Information Integration"
        ],
        ans: 0,
        exp: "ASCII stands for American Standard Code for Information Interchange. It defines 128 character codes for encoding text on computers.",
        exp_hi: "ASCII का अर्थ है अमेरिकन स्टैंडर्ड कोड फॉर इंफॉर्मेशन इंटरचेंज। यह कंप्यूटर पर वर्णों को बाइनरी कोड में दर्शाने का एक वैश्विक मानक है।"
    },
    {
        q: "In MS Word, which alignment positions the text evenly between both margins?",
        q_hi: "एमएस वर्ड में, कौन सा संरेखण (alignment) पाठ को दोनों हाशियों (margins) के बीच समान रूप से व्यवस्थित करता है?",
        options: ["Left Align", "Right Align", "Center Align", "Justify"],
        ans: 3,
        exp: "Justify alignment stretches the spacing between words so that the text aligns flush against both the left and right margins.",
        exp_hi: "जस्टिफ़ाई (Justify) संरेखण टेक्स्ट को बाएं और दाएं दोनों मार्जिन के बीच समान रूप से फैलाता है, जिससे किनारे साफ और एक सीध में दिखते हैं।"
    },
    {
        q: "Which memory is volatile and loses data immediately when power is turned off?",
        q_hi: "कौन सी मेमोरी अस्थायी (volatile) होती है और पावर बंद होने पर तुरंत डेटा खो देती है?",
        options: ["ROM", "RAM", "Flash Memory", "EPROM"],
        ans: 1,
        exp: "RAM (Random Access Memory) is temporary volatile memory. It requires constant electrical power to maintain stored data.",
        exp_hi: "RAM (रैंडम एक्सेस मेमोरी) एक वोलेटाइल (अस्थायी) मेमोरी है। कंप्यूटर बंद होते ही इसमें संग्रहित सारा डेटा तुरंत नष्ट हो जाता है।"
    },
    {
        q: "What is the full form of CPCT in Madhya Pradesh?",
        q_hi: "मध्य प्रदेश में CPCT का पूर्ण रूप क्या है?",
        options: [
            "Computer Proficiency Certification Test",
            "Computer Program Certification Technique",
            "Common Professional Computer Test",
            "Central Program Certification Test"
        ],
        ans: 0,
        exp: "CPCT stands for Computer Proficiency Certification Test. It is mandatory for clerical and computer operator government jobs in MP.",
        exp_hi: "CPCT का मतलब कंप्यूटर प्रोफिशिएंसी सर्टिफिकेशन टेस्ट है। यह मध्य प्रदेश शासन द्वारा सरकारी पदों के लिए अनिवार्य परीक्षा है।"
    },
    {
        q: "What is the shortcut key to insert a new worksheet in MS Excel?",
        q_hi: "एमएस एक्सेल में एक नई वर्कशीट जोड़ने के लिए शॉर्टकट कुंजी क्या है?",
        options: ["Shift + F11", "Alt + Shift + F1", "Both A and B", "Ctrl + N"],
        ans: 2,
        exp: "Both Shift + F11 and Alt + Shift + F1 are official shortcuts to insert a new blank sheet into the current Excel workbook.",
        exp_hi: "Shift + F11 और Alt + Shift + F1 दोनों एक्सेल वर्कबुक में एक नई शीट जोड़ने के आधिकारिक शॉर्टकट हैं। Ctrl+N नई वर्कबुक खोलता है।"
    },
    {
        q: "Which generation of computers used Microprocessors?",
        q_hi: "किस पीढ़ी के कंप्यूटरों में माइक्रोप्रोसेसरों का उपयोग किया गया था?",
        options: ["First Generation", "Second Generation", "Third Generation", "Fourth Generation"],
        ans: 3,
        exp: "Fourth-generation computers (1971-present) use microprocessors made with VLSI (Very Large Scale Integration) technology.",
        exp_hi: "चौथी पीढ़ी (Fourth Generation) के कंप्यूटरों में माइक्रोप्रोसेसरों का उपयोग किया गया, जिसमें एक ही सिलिकॉन चिप पर लाखों ट्रांजिस्टर लगाए गए।"
    },
    {
        q: "What is the maximum layout zoom level allowed in MS Word?",
        q_hi: "एमएस वर्ड में अधिकतम लेआउट ज़ूम स्तर कितना होता है?",
        options: ["200%", "400%", "500%", "1000%"],
        ans: 2,
        exp: "The default document zoom range in Microsoft Word is from 10% minimum up to a maximum limit of 500%.",
        exp_hi: "एमएस वर्ड दस्तावेज़ में ज़ूम सीमा 10% से अधिकतम 500% तक होती है। एक्सेल और पावरपॉइंट में यह अधिकतम 400% तक होती है।"
    },
    {
        q: "Which network device is used to connect two separate network segments?",
        q_hi: "दो अलग-अलग नेटवर्क खंडों को जोड़ने के लिए किस नेटवर्क डिवाइस का उपयोग किया जाता है?",
        options: ["Hub", "Switch", "Bridge", "Repeater"],
        ans: 2,
        exp: "A Bridge connects two different physical LAN segments and filters traffic based on MAC addresses to reduce network congestion.",
        exp_hi: "ब्रिज (Bridge) का उपयोग दो भौतिक नेटवर्क सेगमेंट्स को जोड़ने और उनके बीच के डेटा पैकेट्स को मैक एड्रेस के आधार पर फिल्टर करने के लिए होता है।"
    },
    {
        q: "In accounting vocabulary, GST stands for:",
        q_hi: "लेखांकन शब्दावली में, GST का क्या अर्थ है?",
        options: ["Goods and Sales Tax", "Government Service Tax", "Goods and Services Tax", "General Sales Tariff"],
        ans: 2,
        exp: "GST stands for Goods and Services Tax, which is a comprehensive destination-based indirect tax implemented in India.",
        exp_hi: "GST का अर्थ गुड्स एंड सर्विसेज टैक्स (वस्तु एवं सेवा कर) है। यह भारत में लागू एक बहु-स्तरीय अप्रत्यक्ष कर प्रणाली है।"
    },
    {
        q: "What is the shortcut command to create a hanging indent in MS Word?",
        q_hi: "एमएस वर्ड में हैंगिंग इंडेंट बनाने के लिए शॉर्टकट कमांड क्या है?",
        options: ["Ctrl + H", "Ctrl + T", "Ctrl + I", "Ctrl + M"],
        ans: 1,
        exp: "Ctrl + T creates a hanging indent in MS Word, where the first line of the paragraph stays at the margin but subsequent lines indent inward.",
        exp_hi: "Ctrl + T दबाने से हैंगिंग इंडेंट बनता है, जिसमें पैराग्राफ की पहली पंक्ति मार्जिन पर ही रहती है और बाकी सभी नीचे की पंक्तियाँ खिसक जाती हैं।"
    },
    {
        q: "Linux is a type of:",
        q_hi: "लिनक्स (Linux) एक प्रकार का है:",
        options: ["Application Software", "Database Management", "Open Source Operating System", "Web Server"],
        ans: 2,
        exp: "Linux is a widely popular, free, and open-source operating system kernel created by Linus Torvalds in 1991.",
        exp_hi: "लिनक्स (Linux) एक स्वतंत्र और ओपन-सोर्स ऑपरेटिंग सिस्टम है। इसका कोड सार्वजनिक रूप से उपलब्ध और संपादन योग्य है।"
    }
];

let quizIndex = 0;
let userAnswers = Array(15).fill(null);
let quizTimerId = null;
let quizTimeLeft = 600; // 10 minutes

function startMockTest() {
    quizIndex = 0;
    userAnswers = Array(15).fill(null);
    quizTimeLeft = 600;

    // Reset review container
    isQuizReviewOpen = false;
    const reviewBox = document.getElementById('quizReviewContainer');
    if (reviewBox) reviewBox.style.display = 'none';

    // Show screens
    document.getElementById('quizStartScreen').classList.remove('active');
    document.getElementById('quizResultScreen').classList.remove('active');
    document.getElementById('quizActiveScreen').classList.add('active');

    startQuizTimer();
    loadQuizQuestion();
}

function startQuizTimer() {
    clearInterval(quizTimerId);
    
    quizTimerId = setInterval(() => {
        quizTimeLeft--;
        const mins = Math.floor(quizTimeLeft / 60);
        const secs = quizTimeLeft % 60;
        document.getElementById('quizTimer').textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        if (quizTimeLeft <= 0) {
            endQuizTest();
        }
    }, 1000);
}

function loadQuizQuestion() {
    const qData = quizQuestions[quizIndex];
    
    // Progress
    document.getElementById('currentQNum').textContent = quizIndex + 1;
    document.getElementById('quizProgressFill').style.width = ((quizIndex + 1) / 15 * 100) + '%';
    
    // Bilingual Text
    document.getElementById('questionText').innerHTML = `
        <span style="display: block; font-weight: 600; margin-bottom: 8px;">Q. ${qData.q}</span>
        <span style="display: block; font-size: 1.1rem; color: var(--text-muted); font-style: italic;">प्रश्न. ${qData.q_hi}</span>
    `;

    // Options
    const optionsContainer = document.getElementById('optionsList');
    optionsContainer.innerHTML = '';

    qData.options.forEach((opt, idx) => {
        const optionBtn = document.createElement('div');
        optionBtn.className = 'quiz-opt';
        if (userAnswers[quizIndex] === idx) {
            optionBtn.classList.add('selected');
        }

        optionBtn.innerHTML = `
            <span>${opt}</span>
            <span class="quiz-opt-marker"></span>
        `;
        optionBtn.onclick = () => selectQuizOption(idx);
        optionsContainer.appendChild(optionBtn);
    });

    // Control buttons
    document.getElementById('quizPrevBtn').disabled = (quizIndex === 0);
    
    const nextBtn = document.getElementById('quizNextBtn');
    if (quizIndex === 14) {
        nextBtn.innerHTML = `Submit Test <i class="fas fa-check-double"></i>`;
    } else {
        nextBtn.innerHTML = `Next <i class="fas fa-chevron-right"></i>`;
    }
}

function selectQuizOption(idx) {
    userAnswers[quizIndex] = idx;
    loadQuizQuestion(); // re-renders selected class
}

function prevQuizQuestion() {
    if (quizIndex > 0) {
        quizIndex--;
        loadQuizQuestion();
    }
}

function nextQuizQuestion() {
    if (quizIndex < 14) {
        quizIndex++;
        loadQuizQuestion();
    } else {
        // Last question submit
        endQuizTest();
    }
}

function endQuizTest() {
    clearInterval(quizTimerId);
    
    // Calculate Score
    let correctCount = 0;
    quizQuestions.forEach((q, idx) => {
        if (userAnswers[idx] === q.ans) {
            correctCount++;
        }
    });

    const percentScore = Math.round((correctCount / 15) * 100);
    
    // Ingress details
    document.getElementById('scorePercentVal').textContent = percentScore + '%';
    document.getElementById('scoreFractionVal').textContent = `${correctCount}/15 Correct`;

    const statusHeader = document.getElementById('resultStatusHeader');
    const statusText = document.getElementById('resultStatusText');

    if (percentScore >= 50) {
        statusHeader.textContent = "Congratulations! You Passed!";
        statusHeader.style.color = "var(--success-color)";
        statusText.textContent = `You scored ${percentScore}% which is above the passing rate of 50%. You are well prepared for the exam!`;
    } else {
        statusHeader.textContent = "Test Failed. Keep Practicing!";
        statusHeader.style.color = "var(--danger-color)";
        statusText.textContent = `You scored ${percentScore}%. Join our CPCT batches at Lucky Computer Academy to master these topics.`;
    }

    document.getElementById('quizActiveScreen').classList.remove('active');
    document.getElementById('quizResultScreen').classList.add('active');
}

// --- ADMIN PORTAL LOGIC ---
let isAdminAuthenticated = false;

function checkAdminLoginState() {
    const loginCard = document.getElementById('adminLoginCard');
    const dashboard = document.getElementById('adminDashboard');
    const errBox = document.getElementById('adminErrorMsg');

    errBox.style.display = 'none';

    if (isAdminAuthenticated) {
        loginCard.style.display = 'none';
        dashboard.style.display = 'block';
        switchAdminDashboardTab('students');
    } else {
        loginCard.style.display = 'block';
        dashboard.style.display = 'none';
    }
}

function verifyAdminAccess() {
    const emailVal = document.getElementById('adminEmail').value.trim();
    const passVal = document.getElementById('adminPassword').value;
    const errBox = document.getElementById('adminErrorMsg');

    if (emailVal === 'admin@luckyacademy.com' && passVal === 'LCA@admin') {
        isAdminAuthenticated = true;
        checkAdminLoginState();
        document.getElementById('adminEmail').value = '';
        document.getElementById('adminPassword').value = '';
    } else {
        errBox.textContent = "Invalid Email or Password! Please try again.";
        errBox.style.display = 'block';
    }
}

function logoutAdmin() {
    isAdminAuthenticated = false;
    checkAdminLoginState();
}

function populateAdminCourseFilter() {
    const filter = document.getElementById('adminFilterCourse');
    if (!filter) return;
    
    const currentSelected = filter.value;
    filter.innerHTML = '<option value="All">All Courses</option>';
    
    courses.forEach(course => {
        const opt = document.createElement('option');
        opt.value = course.title;
        opt.textContent = course.title;
        filter.appendChild(opt);
    });
    
    if (currentSelected) filter.value = currentSelected;
}

function loadDashboardData() {
    populateAdminCourseFilter();

    const list = JSON.parse(localStorage.getItem('lca_registrations')) || [];

    // Stats updates
    document.getElementById('dashTotalReg').textContent = list.length;
    
    const tallyCount = list.filter(item => item.course === 'Tally Prime').length;
    document.getElementById('dashTallyReg').textContent = tallyCount;

    const cpctCount = list.filter(item => item.course.includes('CPCT')).length;
    document.getElementById('dashCpctReg').textContent = cpctCount;

    // Financial stats updates
    let totalCollected = 0;
    let totalPending = 0;
    
    list.forEach(student => {
        const tf = student.totalFee !== undefined ? parseFloat(student.totalFee) : 3000;
        const pf = student.paidFee !== undefined ? parseFloat(student.paidFee) : 0;
        totalCollected += pf;
        totalPending += (tf - pf);
    });
    
    document.getElementById('dashTotalCollected').textContent = `₹${totalCollected.toLocaleString('en-IN')}`;
    document.getElementById('dashTotalPending').textContent = `₹${totalPending.toLocaleString('en-IN')}`;

    filterAdminTable();
}

function filterAdminTable() {
    const searchVal = document.getElementById('adminSearchInput').value.toLowerCase().trim();
    const courseVal = document.getElementById('adminFilterCourse').value;
    const statusVal = document.getElementById('adminFilterStatus').value;
    
    const tableBody = document.getElementById('adminTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';

    const list = JSON.parse(localStorage.getItem('lca_registrations')) || [];

    const filtered = list.filter(item => {
        const matchesSearch = 
            item.studentName.toLowerCase().includes(searchVal) ||
            item.id.toLowerCase().includes(searchVal) ||
            item.phone.includes(searchVal) ||
            (item.fatherName && item.fatherName.toLowerCase().includes(searchVal));

        const matchesCourse = (courseVal === 'All') || (item.course === courseVal);

        let matchesStatus = true;
        if (statusVal === 'Pending') {
            matchesStatus = (item.certGrade === 'Pending' || !item.certGrade);
        } else if (statusVal !== 'All') {
            matchesStatus = (item.certGrade === statusVal);
        }

        return matchesSearch && matchesCourse && matchesStatus;
    });

    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted);">No student registrations found matching.</td></tr>`;
        return;
    }

    filtered.forEach(item => {
        const row = document.createElement('tr');
        
        let statusBadge = '';
        if (item.certGrade === 'Pending' || !item.certGrade) {
            statusBadge = '<span style="background-color: #e2e8f0; color: #475569; padding: 2px 6px; border-radius: 4px; font-size: 0.72rem; font-weight: 600; display: inline-block; margin-top: 4px;">Ongoing</span>';
        } else {
            statusBadge = `<span style="background-color: rgba(16, 185, 129, 0.1); color: var(--success-color); padding: 2px 6px; border-radius: 4px; font-size: 0.72rem; font-weight: 600; display: inline-block; margin-top: 4px;">Grade: ${item.certGrade}</span>`;
        }

        row.innerHTML = `
            <td><strong>${item.id}</strong></td>
            <td>${item.regDate}</td>
            <td>
                <strong>${item.studentName}</strong> <br>
                ${statusBadge}
            </td>
            <td>${item.phone}</td>
            <td><span class="course-badge" style="background-color: var(--primary-light);">${item.course}</span></td>
            <td>${item.diploma}</td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-primary btn-sm" style="padding: 4px 8px;" onclick="viewRegistrationSlip('${item.id}')"><i class="fas fa-eye"></i> View</button>
                    <button class="btn btn-secondary btn-sm" style="padding: 4px 8px; background-color: var(--secondary-color);" onclick="openStudentEditModal('${item.id}')"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-danger btn-sm" style="padding: 4px 8px; background-color: var(--danger-color);" onclick="deleteRegistration('${item.id}')"><i class="far fa-trash-alt"></i></button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function viewRegistrationSlip(regId) {
    const list = JSON.parse(localStorage.getItem('lca_registrations')) || [];
    const record = list.find(item => item.id === regId);
    
    if (record) {
        generatePrintSlip(record);
        document.getElementById('receiptModal').classList.add('active');
    }
}

function deleteRegistration(regId) {
    if (confirm("Are you sure you want to delete registration ID " + regId + "?")) {
        let list = JSON.parse(localStorage.getItem('lca_registrations')) || [];
        list = list.filter(item => item.id !== regId);
        localStorage.setItem('lca_registrations', JSON.stringify(list));
        loadDashboardData();
    }
}

function clearAllRegistrations() {
    if (confirm("WARNING: This will permanently wipe all local registration records. Are you sure?")) {
        localStorage.removeItem('lca_registrations');
        loadDashboardData();
    }
}

// --- CONTACT & ENQUIRY LOGIC ---
function handleEnquirySubmit(event) {
    event.preventDefault();
    const name = document.getElementById('enquiryName').value.trim();
    const phone = document.getElementById('enquiryPhone').value;
    const msg = document.getElementById('enquiryMsg').value.trim();
    
    const now = new Date();
    const dateTime = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const enquiry = {
        id: 'ENQ-' + Math.floor(1000 + Math.random() * 9000),
        dateTime,
        name,
        phone,
        msg
    };
    
    let list = JSON.parse(localStorage.getItem('lca_enquiries')) || [];
    list.unshift(enquiry);
    localStorage.setItem('lca_enquiries', JSON.stringify(list));
    
    alert(`Thank you ${name}!\nYour course enquiry has been submitted. Anjul or Lucky Jatav will contact you soon on ${phone}.`);
    document.getElementById('enquiryForm').reset();
}

// --- ADMIN COURSE & FEES MANAGEMENT LOGIC ---

function switchAdminDashboardTab(tabId) {
    document.querySelectorAll('.admin-dashboard-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    if (tabId === 'students') {
        document.getElementById('tabStudentsView').classList.add('active');
        document.getElementById('btnTabStudents').classList.add('active');
        loadDashboardData();
    } else if (tabId === 'courses-manage') {
        document.getElementById('tabCoursesView').classList.add('active');
        document.getElementById('btnTabCourses').classList.add('active');
        renderAdminCoursesTable();
    } else if (tabId === 'enquiries') {
        document.getElementById('tabEnquiriesView').classList.add('active');
        document.getElementById('btnTabEnquiries').classList.add('active');
        loadEnquiriesDashboardData();
    } else if (tabId === 'toppers') {
        document.getElementById('tabToppersView').classList.add('active');
        document.getElementById('btnTabToppers').classList.add('active');
        renderAdminToppersTable();
    }
}

function renderAdminCoursesTable() {
    const tbody = document.getElementById('adminCoursesTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    courses.forEach((course, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${course.title}</strong></td>
            <td><span class="badge" style="margin-bottom: 0; background-color: rgba(234, 88, 12, 0.1); color: var(--accent-color);">${course.tag}</span></td>
            <td>${course.duration}</td>
            <td><strong>${course.fees}</strong></td>
            <td>
                <button class="btn btn-primary btn-sm" style="padding: 4px 8px;" onclick="openCourseEditModal(${index})">
                    <i class="fas fa-edit"></i> Edit
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openCourseEditModal(index) {
    const course = courses[index];
    document.getElementById('editCourseIndex').value = index;
    document.getElementById('editCourseTitle').value = course.title;
    document.getElementById('editCourseTag').value = course.tag;
    document.getElementById('editCourseDuration').value = course.duration;
    document.getElementById('editCourseFees').value = course.fees;
    document.getElementById('editCourseDesc').value = course.desc;
    document.getElementById('editCourseSyllabus').value = course.syllabus.join('\n');

    document.getElementById('courseEditModal').classList.add('active');
}

function closeCourseEditModal() {
    document.getElementById('courseEditModal').classList.remove('active');
}

function handleCourseSave(event) {
    event.preventDefault();
    const index = parseInt(document.getElementById('editCourseIndex').value);
    
    courses[index].title = document.getElementById('editCourseTitle').value.trim();
    courses[index].tag = document.getElementById('editCourseTag').value.trim();
    courses[index].duration = document.getElementById('editCourseDuration').value.trim();
    courses[index].fees = document.getElementById('editCourseFees').value.trim();
    courses[index].desc = document.getElementById('editCourseDesc').value.trim();
    
    const syllabusLines = document.getElementById('editCourseSyllabus').value.split('\n');
    courses[index].syllabus = syllabusLines.map(line => line.trim()).filter(line => line.length > 0);

    // Save to LocalStorage
    localStorage.setItem('lca_courses', JSON.stringify(courses));

    // Close Modal
    closeCourseEditModal();

    // Reload all interfaces
    renderCourseCards();        // Home page cards
    populateCourseDropdown();    // Admission dropdown
    renderAdminCoursesTable();   // Admin table list
    
    alert("Course and Pricing details saved successfully!");
}

// --- ADMIN STUDENT REGISTRATION EDITING LOGIC ---

function openStudentEditModal(regId) {
    const list = JSON.parse(localStorage.getItem('lca_registrations')) || [];
    const student = list.find(item => item.id === regId);
    if (!student) return;

    // Populate student courses dropdown dynamically to match current list
    const editCourseSelect = document.getElementById('editStudentCourse');
    if (editCourseSelect) {
        editCourseSelect.innerHTML = '';
        courses.forEach(course => {
            const opt = document.createElement('option');
            opt.value = course.title;
            opt.textContent = course.title;
            editCourseSelect.appendChild(opt);
        });
    }

    // Populate fields
    document.getElementById('editStudentId').value = student.id;
    document.getElementById('editStudentRegDate').value = student.regDate;
    document.getElementById('editStudentCourse').value = student.course;
    document.getElementById('editStudentDiploma').value = student.diploma;
    
    document.getElementById('editStudentName').value = student.studentName;
    document.getElementById('editStudentFather').value = student.fatherName;
    document.getElementById('editStudentMother').value = student.motherName;
    document.getElementById('editStudentDob').value = student.dob;
    document.getElementById('editStudentGender').value = student.gender;
    document.getElementById('editStudentAge').value = student.age;
    document.getElementById('editStudentAadhar').value = student.aadhar;
    document.getElementById('editStudentReligion').value = student.religion;
    document.getElementById('editStudentAddress').value = student.address;
    
    document.getElementById('editStudentCity').value = student.city;
    document.getElementById('editStudentDistt').value = student.distt;
    document.getElementById('editStudentPincode').value = student.pincode;
    
    document.getElementById('editStudentPhone').value = student.phone;
    document.getElementById('editStudentParentPhone').value = student.parentPhone;
    document.getElementById('editStudentEmail').value = student.email;
    
    document.getElementById('editStudentClassDegree').value = student.classDegree;
    document.getElementById('editStudentSchoolCollege').value = student.schoolCollege;
    document.getElementById('editStudentPassingClass').value = student.passingClass;
    document.getElementById('editStudentPassingYear').value = student.passingYear;

    // Exam & Certificate Settings (Student Zone)
    document.getElementById('editStudentExamDate').value = student.examDate || '';
    document.getElementById('editStudentExamTime').value = student.examTime || '11:00 AM - 01:00 PM (Batch A)';
    document.getElementById('editStudentExamVenue').value = student.examVenue || 'Lucky Computer Academy, Main Practical Lab, Nowgong';
    document.getElementById('editStudentCertGrade').value = student.certGrade || 'Pending';
    document.getElementById('editStudentCertIssueDate').value = student.certIssueDate || '';

    // Fees Payment Details
    const tf = student.totalFee !== undefined ? student.totalFee : 3000;
    const pf = student.paidFee !== undefined ? student.paidFee : 0;
    document.getElementById('editStudentTotalFee').value = tf;
    document.getElementById('editStudentPaidFee').value = pf;
    document.getElementById('editStudentBalanceFee').value = tf - pf;
    document.getElementById('editStudentFeeLogs').value = student.feeLogs || '';

    document.getElementById('studentEditModal').classList.add('active');
}

function closeStudentEditModal() {
    document.getElementById('studentEditModal').classList.remove('active');
}

function calculateEditedStudentAge() {
    const dobVal = document.getElementById('editStudentDob').value;
    if (!dobVal) return;

    const dobDate = new Date(dobVal);
    const today = new Date();
    
    let age = today.getFullYear() - dobDate.getFullYear();
    const monthDiff = today.getMonth() - dobDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dobDate.getDate())) {
        age--;
    }

    document.getElementById('editStudentAge').value = age >= 0 ? age : 0;
}

function handleStudentSave(event) {
    event.preventDefault();
    const regId = document.getElementById('editStudentId').value;
    
    let list = JSON.parse(localStorage.getItem('lca_registrations')) || [];
    const index = list.findIndex(item => item.id === regId);
    
    if (index === -1) return;

    // Update values
    list[index].regDate = document.getElementById('editStudentRegDate').value;
    list[index].course = document.getElementById('editStudentCourse').value;
    list[index].diploma = document.getElementById('editStudentDiploma').value;
    
    list[index].studentName = document.getElementById('editStudentName').value.trim();
    list[index].fatherName = document.getElementById('editStudentFather').value.trim();
    list[index].motherName = document.getElementById('editStudentMother').value.trim();
    list[index].dob = document.getElementById('editStudentDob').value;
    list[index].gender = document.getElementById('editStudentGender').value;
    list[index].age = document.getElementById('editStudentAge').value;
    list[index].aadhar = document.getElementById('editStudentAadhar').value;
    list[index].religion = document.getElementById('editStudentReligion').value;
    list[index].address = document.getElementById('editStudentAddress').value.trim();
    
    list[index].city = document.getElementById('editStudentCity').value.trim();
    list[index].distt = document.getElementById('editStudentDistt').value.trim();
    list[index].pincode = document.getElementById('editStudentPincode').value;
    
    list[index].phone = document.getElementById('editStudentPhone').value;
    list[index].parentPhone = document.getElementById('editStudentParentPhone').value;
    list[index].email = document.getElementById('editStudentEmail').value.trim();
    
    list[index].classDegree = document.getElementById('editStudentClassDegree').value.trim();
    list[index].schoolCollege = document.getElementById('editStudentSchoolCollege').value.trim();
    list[index].passingClass = document.getElementById('editStudentPassingClass').value.trim() || 'N/A';
    list[index].passingYear = document.getElementById('editStudentPassingYear').value;

    // Exam & Certificate Settings (Student Zone)
    list[index].examDate = document.getElementById('editStudentExamDate').value;
    list[index].examTime = document.getElementById('editStudentExamTime').value.trim();
    list[index].examVenue = document.getElementById('editStudentExamVenue').value.trim();
    list[index].certGrade = document.getElementById('editStudentCertGrade').value;
    list[index].certIssueDate = document.getElementById('editStudentCertIssueDate').value;

    // Fees Payment Details
    list[index].totalFee = parseFloat(document.getElementById('editStudentTotalFee').value) || 0;
    list[index].paidFee = parseFloat(document.getElementById('editStudentPaidFee').value) || 0;
    list[index].feeLogs = document.getElementById('editStudentFeeLogs').value.trim();

    // Save back to LocalStorage
    localStorage.setItem('lca_registrations', JSON.stringify(list));

    // Close modal
    closeStudentEditModal();

    // Refresh Dashboard Table
    loadDashboardData();

    alert("Student registration details updated successfully!");
}

function calculateEditStudentBalance() {
    const total = parseFloat(document.getElementById('editStudentTotalFee').value) || 0;
    const paid = parseFloat(document.getElementById('editStudentPaidFee').value) || 0;
    document.getElementById('editStudentBalanceFee').value = total - paid;
}

// --- INTERACTIVE FEES CALCULATOR LOGIC ---

function populateCalcDropdown() {
    const select = document.getElementById('calcCourseSelect');
    if (!select) return;
    select.innerHTML = '';
    courses.forEach(course => {
        const opt = document.createElement('option');
        opt.value = course.title;
        opt.textContent = course.title;
        select.appendChild(opt);
    });
    calculateInstallments();
}

function calculateInstallments() {
    const courseTitle = document.getElementById('calcCourseSelect').value;
    const plan = document.getElementById('calcPlanSelect').value;
    const resultDisplay = document.getElementById('calcResultDisplay');
    const detailsDiv = document.getElementById('calcPlanDetails');

    const course = courses.find(c => c.title === courseTitle);
    if (!course) return;

    let rawFee = parseInt(course.fees.replace(/[^\d]/g, ''));
    if (isNaN(rawFee)) {
        rawFee = 3000;
    }

    if (plan === 'one_time') {
        const discounted = Math.round(rawFee * 0.9);
        resultDisplay.textContent = `₹${discounted.toLocaleString('en-IN')}`;
        detailsDiv.style.display = 'block';
        detailsDiv.innerHTML = `<i class="fas fa-percent"></i> <strong>One-Time Discount Applied!</strong> Pay ₹${discounted} in full at admission and save 10% (Original: ₹${rawFee}).`;
    } else {
        const installments = rawFee > 2000 ? 3 : 2;
        const firstPay = Math.round(rawFee * 0.4);
        const nextPay = Math.round((rawFee - firstPay) / (installments - 1));
        resultDisplay.textContent = `₹${firstPay.toLocaleString('en-IN')} (1st)`;
        detailsDiv.style.display = 'block';
        detailsDiv.innerHTML = `<i class="fas fa-calendar-alt"></i> <strong>Installment Plan (${installments} Payments):</strong> 1st Payment (Downpayment): ₹${firstPay} at admission, followed by ${installments - 1} monthly payments of ₹${nextPay} each. Total: ₹${rawFee}.`;
    }
}

// --- STUDENT ZONE: CERTIFICATE VERIFICATION & ADMIT CARD ---

function verifyStudentCertificate() {
    const regId = document.getElementById('verifyRegId').value.trim();
    if (!regId) {
        alert("Please enter a valid Registration ID!");
        return;
    }

    let list = JSON.parse(localStorage.getItem('lca_registrations')) || [];
    let student = list.find(item => item.id.toUpperCase() === regId.toUpperCase());

    if (regId.toUpperCase() === 'LCA-DEMO') {
        student = {
            id: 'LCA-DEMO',
            studentName: 'Rahul Jatav (Demo Student)',
            course: 'Tally Prime (Accounting & GST)',
            regDate: '2026-08-23',
            certGrade: 'A+',
            certIssueDate: '2026-08-23'
        };
    }

    if (student) {
        if (student.certGrade === 'Pending' || !student.certGrade) {
            alert(`Verification Status: Course Ongoing / Certificate Pending!\n\nThe student "${student.studentName}" is registered in "${student.course}" but has not been graded yet.`);
            return;
        }

        document.getElementById('certStudentName').textContent = student.studentName;
        document.getElementById('certCourseTitle').textContent = student.course;
        document.getElementById('certRegId').textContent = student.id;
        
        // Format date beautifully
        const issueDate = student.certIssueDate || student.regDate;
        const formatted = new Date(issueDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        document.getElementById('certIssueDate').textContent = formatted;
        document.getElementById('certGrade').textContent = student.certGrade;
        
        document.getElementById('certificateModal').classList.add('active');
    } else {
        alert("Verification Failed: No certified student record found matching this Registration ID!");
    }
}

function closeCertificateModal() {
    document.getElementById('certificateModal').classList.remove('active');
}

function printCertificate() {
    window.print();
}

function downloadStudentAdmitCard() {
    const regId = document.getElementById('admitCardRegId').value.trim();
    if (!regId) {
        alert("Please enter a valid Registration ID!");
        return;
    }

    let list = JSON.parse(localStorage.getItem('lca_registrations')) || [];
    let student = list.find(item => item.id.toUpperCase() === regId.toUpperCase());

    if (regId.toUpperCase() === 'LCA-DEMO') {
        student = {
            id: 'LCA-DEMO',
            studentName: 'Rohit Jatav (Demo Student)',
            fatherName: 'Ramesh Jatav',
            course: 'CPCT Preparation',
            examDate: '',
            examTime: '11:00 AM - 01:00 PM (Batch A)',
            examVenue: 'Lucky Computer Academy, Main Practical Lab, Nowgong'
        };
    }

    if (student) {
        document.getElementById('admitRegId').textContent = student.id;
        document.getElementById('admitStudentName').textContent = student.studentName;
        document.getElementById('admitFatherName').textContent = student.fatherName || 'N/A';
        document.getElementById('admitCourse').textContent = student.course;
        
        // Dynamic Exam Date formatting
        let displayDate = 'To Be Announced';
        if (student.examDate) {
            displayDate = new Date(student.examDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        } else {
            // Auto fallback: 15 days from registration date (or today if regDate is invalid)
            const baseDate = student.regDate ? new Date(student.regDate) : new Date();
            baseDate.setDate(baseDate.getDate() + 15);
            displayDate = baseDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        }
        
        document.getElementById('admitExamDate').textContent = displayDate;
        document.getElementById('admitExamTime').textContent = student.examTime || '11:00 AM - 01:00 PM (Batch A)';
        document.getElementById('admitExamVenue').textContent = student.examVenue || 'Lucky Computer Academy, Main Practical Lab, Nowgong';

        document.getElementById('admitCardModal').classList.add('active');
    } else {
        alert("Admit Card Download Failed: No active registration record found matching this ID!");
    }
}

function closeAdmitCardModal() {
    document.getElementById('admitCardModal').classList.remove('active');
}

function printAdmitCard() {
    window.print();
}

// --- STUDENT ZONE: TYPING PRACTICE HISTORY LOGGER ---

function saveTypingResult(wpm, accuracy) {
    const langSelect = document.getElementById('typingLang');
    let lang = "English";
    if (langSelect.value === 'hi_kruti') lang = "Hindi Krutidev";
    if (langSelect.value === 'hi_gail') lang = "Hindi Remington Gail";

    const durationVal = document.getElementById('typingDuration').value;
    const durationText = `${durationVal / 60} Min`;

    const now = new Date();
    const dateTime = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const status = parseInt(wpm) >= 30 ? "Pass" : "Practice More";

    const result = {
        dateTime,
        lang,
        duration: durationText,
        wpm: parseInt(wpm),
        accuracy,
        status
    };

    let history = JSON.parse(localStorage.getItem('lca_typing_history')) || [];
    history.unshift(result); // Add at top
    if (history.length > 10) history.pop(); // Limit to 10
    localStorage.setItem('lca_typing_history', JSON.stringify(history));

    renderTypingHistory();
}

function renderTypingHistory() {
    const tbody = document.getElementById('typingHistoryBody');
    if (!tbody) return;

    let history = JSON.parse(localStorage.getItem('lca_typing_history')) || [];
    if (history.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 20px;">No tests completed yet. Start typing to log your first record!</td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = '';
    history.forEach(item => {
        const row = document.createElement('tr');
        const statusColor = item.status === 'Pass' ? 'var(--success-color)' : 'var(--accent-color)';
        row.innerHTML = `
            <td>${item.dateTime}</td>
            <td>${item.lang}</td>
            <td>${item.duration}</td>
            <td><strong>${item.wpm}</strong></td>
            <td>${item.accuracy}</td>
            <td style="color: ${statusColor}; font-weight: bold;">${item.status}</td>
        `;
        tbody.appendChild(row);
    });
}

function clearTypingHistory() {
    if (confirm("Are you sure you want to clear your entire typing history?")) {
        localStorage.removeItem('lca_typing_history');
        renderTypingHistory();
    }
}

// --- CPCT MOCK TEST: ANSWERS REVIEW SYSTEM ---

let isQuizReviewOpen = false;

function toggleQuizReview() {
    const container = document.getElementById('quizReviewContainer');
    if (!container) return;

    if (isQuizReviewOpen) {
        container.style.display = 'none';
        isQuizReviewOpen = false;
    } else {
        renderQuizReview();
        container.style.display = 'block';
        isQuizReviewOpen = true;
    }
}

function renderQuizReview() {
    const listContainer = document.getElementById('quizReviewQuestionsList');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    quizQuestions.forEach((q, idx) => {
        const itemDiv = document.createElement('div');
        itemDiv.style.border = '1px solid var(--border-color)';
        itemDiv.style.borderRadius = 'var(--radius-sm)';
        itemDiv.style.padding = '15px';
        itemDiv.style.backgroundColor = 'var(--bg-body)';

        const isCorrect = userAnswers[idx] === q.ans;
        const studentAns = userAnswers[idx] !== null ? q.options[userAnswers[idx]] : "Not Answered / उत्तर नहीं दिया";
        const correctAns = q.options[q.ans];

        const statusIcon = isCorrect ? '<i class="fas fa-check-circle" style="color: var(--success-color);"></i>' : '<i class="fas fa-times-circle" style="color: var(--danger-color);"></i>';
        const cardBorderColor = isCorrect ? '4px solid var(--success-color)' : '4px solid var(--danger-color)';
        itemDiv.style.borderLeft = cardBorderColor;

        itemDiv.innerHTML = `
            <div style="font-weight: 700; margin-bottom: 8px;">
                ${statusIcon} Question ${idx + 1}: ${q.q} <br>
                <span style="font-size: 0.9rem; font-weight: normal; color: var(--text-muted);">${q.q_hi}</span>
            </div>
            <div style="font-size: 0.88rem; margin-bottom: 10px;">
                <span style="display:block; margin-bottom: 3px;"><strong>Your Answer:</strong> <span style="color: ${isCorrect ? 'var(--success-color)' : 'var(--danger-color)'}; font-weight: bold;">${studentAns}</span></span>
                <span><strong>Correct Answer:</strong> <span style="color: var(--success-color); font-weight: bold;">${correctAns}</span></span>
            </div>
            <div style="font-size: 0.85rem; padding: 10px; background-color: rgba(234, 88, 12, 0.05); border-left: 3px solid var(--accent-color); border-radius: 4px;">
                <strong>Explanation (व्याख्या):</strong> <br>
                ${q.exp} <br>
                <span style="color: var(--text-muted);">${q.exp_hi}</span>
            </div>
        `;
        listContainer.appendChild(itemDiv);
    });
}

// --- ADMIN ENQUIRIES DASHBOARD LOGIC ---

function loadEnquiriesDashboardData() {
    const tbody = document.getElementById('adminEnquiryTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const list = JSON.parse(localStorage.getItem('lca_enquiries')) || [];

    if (list.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; color: var(--text-muted); padding: 20px;">No course enquiries received yet.</td>
            </tr>
        `;
        return;
    }

    list.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.dateTime}</td>
            <td><strong>${item.name}</strong></td>
            <td>
                <a href="tel:+91${item.phone}" style="color: var(--primary-color); font-weight: 600;"><i class="fas fa-phone-alt"></i> +91 ${item.phone}</a>
            </td>
            <td>${item.msg}</td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <a href="https://wa.me/91${item.phone}?text=Hi%20${encodeURIComponent(item.name)},%20this%20is%20Lucky%20Computer%20Academy%20responding%20to%20your%20course%20enquiry." target="_blank" class="btn btn-success btn-sm" style="padding: 4px 8px;"><i class="fab fa-whatsapp"></i> Chat</a>
                    <button class="btn btn-danger btn-sm" style="padding: 4px 8px; background-color: var(--danger-color);" onclick="deleteEnquiry('${item.id}')"><i class="far fa-trash-alt"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function deleteEnquiry(enqId) {
    if (confirm("Are you sure you want to delete this enquiry record?")) {
        let list = JSON.parse(localStorage.getItem('lca_enquiries')) || [];
        list = list.filter(item => item.id !== enqId);
        localStorage.setItem('lca_enquiries', JSON.stringify(list));
        loadEnquiriesDashboardData();
    }
}

// --- ADMIN TOPPERS GALLERY MANAGEMENT LOGIC ---

const defaultToppers = [
    { name: "Rohit Jatav", initials: "RJ", color: "#f97316", title: "CPCT Certified", m1: "Hindi WPM: 38", m2: "English WPM: 42", photo: "" },
    { name: "Shivani Ahirwar", initials: "SA", color: "#10b981", title: "Tally Topper", m1: "Grade: A+ (94%)", m2: "Expertise: GST & Inventory", photo: "" },
    { name: "Abhishek Kushwaha", initials: "AK", color: "#3b82f6", title: "CPCT Certified", m1: "Hindi WPM: 40", m2: "Theory: 52/75", photo: "" },
    { name: "Pooja Dangi", initials: "PD", color: "#8b5cf6", title: "Designing Specialist", m1: "Portfolio: Corel/PSD", m2: "Grade: A", photo: "" }
];

function compressAndSaveImage(file, callback) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const max_size = 150; // optimized size for avatar
            let width = img.width;
            let height = img.height;
            
            if (width > height) {
                if (width > max_size) {
                    height *= max_size / width;
                    width = max_size;
                }
            } else {
                if (height > max_size) {
                    width *= max_size / height;
                    height = max_size;
                }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            callback(dataUrl);
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

function renderToppersGallery() {
    const gallery = document.getElementById('toppersGallery');
    if (!gallery) return;
    gallery.innerHTML = '';

    let list = localStorage.getItem('lca_toppers');
    if (!list) {
        localStorage.setItem('lca_toppers', JSON.stringify(defaultToppers));
        list = JSON.stringify(defaultToppers);
    }
    const toppers = JSON.parse(list);

    toppers.forEach(student => {
        const card = document.createElement('div');
        card.className = 'topper-card';
        card.style.cssText = `
            background-color: var(--bg-card);
            border: 1px solid var(--border-color);
            border-radius: var(--radius-md);
            padding: 25px;
            text-align: center;
            box-shadow: var(--shadow-sm);
            transition: var(--transition);
        `;

        let avatarHtml = '';
        if (student.photo) {
            avatarHtml = `
                <div class="topper-avatar" style="width: 80px; height: 80px; border-radius: 50%; border: 3px solid var(--accent-color); overflow: hidden; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto;">
                    <img src="${student.photo}" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
            `;
        } else {
            avatarHtml = `
                <div class="topper-avatar" style="width: 80px; height: 80px; background-color: ${student.color || 'var(--primary-light)'}; color: #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto; font-size: 1.8rem; font-family: var(--font-title); font-weight: 700; border: 3px solid var(--accent-color);">
                    ${student.initials || 'ST'}
                </div>
            `;
        }

        let m1Html = '';
        if (student.m1.includes(':')) {
            const parts = student.m1.split(':');
            m1Html = `<strong>${parts[0].trim()}:</strong> ${parts.slice(1).join(':').trim()}`;
        } else {
            m1Html = student.m1;
        }

        let m2Html = '';
        if (student.m2.includes(':')) {
            const parts = student.m2.split(':');
            m2Html = `<strong>${parts[0].trim()}:</strong> ${parts.slice(1).join(':').trim()}`;
        } else {
            m2Html = student.m2;
        }

        card.innerHTML = `
            ${avatarHtml}
            <h4 style="font-size: 1.1rem; margin-bottom: 5px;">${student.name}</h4>
            <p style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--accent-color); margin-bottom: 10px;">${student.title}</p>
            <div style="background-color: #f1f5f9; padding: 10px; border-radius: 6px; font-size: 0.85rem; line-height: 1.5;">
                ${m1Html} <br>
                ${m2Html}
            </div>
        `;
        gallery.appendChild(card);
    });
}

function renderAdminToppersTable() {
    const tbody = document.getElementById('adminToppersTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    let list = localStorage.getItem('lca_toppers');
    if (!list) {
        localStorage.setItem('lca_toppers', JSON.stringify(defaultToppers));
        list = JSON.stringify(defaultToppers);
    }
    const toppers = JSON.parse(list);

    if (toppers.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 20px;">No toppers added to the gallery yet.</td>
            </tr>
        `;
        return;
    }

    toppers.forEach((student, index) => {
        const row = document.createElement('tr');
        
        let previewHtml = '';
        if (student.photo) {
            previewHtml = `<img src="${student.photo}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--accent-color);">`;
        } else {
            previewHtml = `
                <div style="width: 40px; height: 40px; border-radius: 50%; background-color: ${student.color || 'var(--primary-light)'}; color: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.8rem;">
                    ${student.initials}
                </div>
            `;
        }

        row.innerHTML = `
            <td>${previewHtml}</td>
            <td><strong>${student.name}</strong></td>
            <td><span class="badge" style="margin-bottom: 0; background-color: rgba(234, 88, 12, 0.1); color: var(--accent-color);">${student.title}</span></td>
            <td>${student.m1}</td>
            <td>${student.m2}</td>
            <td>
                <div style="display: flex; gap: 4px;">
                    <button class="btn btn-secondary btn-sm" onclick="moveTopper(${index}, -1)" ${index === 0 ? 'disabled' : ''} style="padding: 4px 8px; background-color: var(--bg-body); color: var(--text-color); border: 1px solid var(--border-color);"><i class="fas fa-arrow-up"></i></button>
                    <button class="btn btn-secondary btn-sm" onclick="moveTopper(${index}, 1)" ${index === toppers.length - 1 ? 'disabled' : ''} style="padding: 4px 8px; background-color: var(--bg-body); color: var(--text-color); border: 1px solid var(--border-color);"><i class="fas fa-arrow-down"></i></button>
                </div>
            </td>
            <td>
                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-secondary btn-sm" style="padding: 4px 8px; background-color: var(--secondary-color);" onclick="openTopperEditModal(${index})"><i class="fas fa-edit"></i> Edit</button>
                    <button class="btn btn-danger btn-sm" style="padding: 4px 8px; background-color: var(--danger-color);" onclick="deleteTopper(${index})"><i class="far fa-trash-alt"></i></button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openTopperAddModal() {
    document.getElementById('topperForm').reset();
    document.getElementById('editTopperIndex').value = '';
    document.getElementById('topperPhotoBase64').value = '';
    document.getElementById('topperModalTitle').textContent = 'Add Star Performer';
    document.getElementById('topperModal').classList.add('active');
}

function openTopperEditModal(index) {
    const list = JSON.parse(localStorage.getItem('lca_toppers')) || [];
    const student = list[index];
    if (!student) return;

    document.getElementById('editTopperIndex').value = index;
    document.getElementById('topperModalTitle').textContent = 'Edit Star Performer';
    
    document.getElementById('topperName').value = student.name;
    document.getElementById('topperInitials').value = student.initials;
    document.getElementById('topperColor').value = student.color || '#f97316';
    document.getElementById('topperTitle').value = student.title;
    document.getElementById('topperMetric1').value = student.m1;
    document.getElementById('topperMetric2').value = student.m2;
    document.getElementById('topperPhotoBase64').value = student.photo || '';
    document.getElementById('topperPhotoFile').value = ''; // clear selector

    document.getElementById('topperModal').classList.add('active');
}

function closeTopperModal() {
    document.getElementById('topperModal').classList.remove('active');
}

function handleTopperSave(event) {
    event.preventDefault();

    const index = document.getElementById('editTopperIndex').value;
    const name = document.getElementById('topperName').value.trim();
    const initials = document.getElementById('topperInitials').value.trim().toUpperCase();
    const color = document.getElementById('topperColor').value;
    const title = document.getElementById('topperTitle').value.trim();
    const m1 = document.getElementById('topperMetric1').value.trim();
    const m2 = document.getElementById('topperMetric2').value.trim();
    const photo = document.getElementById('topperPhotoBase64').value || '';

    const topper = { name, initials, color, title, m1, m2, photo };

    let list = JSON.parse(localStorage.getItem('lca_toppers')) || [];

    if (index === '') {
        // Create new
        list.push(topper);
    } else {
        // Update existing
        topper.photo = photo || list[index].photo || ''; // keep old photo if not re-uploaded
        list[index] = topper;
    }

    localStorage.setItem('lca_toppers', JSON.stringify(list));
    closeTopperModal();
    renderAdminToppersTable();
    renderToppersGallery(); // Update homepage view live!

    alert("Star Performer details saved successfully!");
}

function deleteTopper(index) {
    if (confirm("Are you sure you want to delete this topper record from the gallery?")) {
        let list = JSON.parse(localStorage.getItem('lca_toppers')) || [];
        list.splice(index, 1);
        localStorage.setItem('lca_toppers', JSON.stringify(list));
        renderAdminToppersTable();
        renderToppersGallery(); // Update homepage view live!
    }
}

function moveTopper(index, direction) {
    let list = JSON.parse(localStorage.getItem('lca_toppers')) || [];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;

    // Swap elements in array
    const temp = list[index];
    list[index] = list[targetIndex];
    list[targetIndex] = temp;

    localStorage.setItem('lca_toppers', JSON.stringify(list));
    renderAdminToppersTable();
    renderToppersGallery();
}
