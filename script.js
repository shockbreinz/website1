// ======================================
// BRAINX AUTHENTICATION SYSTEM
// ======================================

// ======================================
// GET CURRENT USER
// ======================================

function getCurrentUser() {

    const user =
        localStorage.getItem(
            "brainxCurrentUser"
        );


    if (!user) {

        return null;

    }


    return JSON.parse(user);

}


// ======================================
// GET REGISTERED USER
// ======================================

function getRegisteredUser() {

    const user =
        localStorage.getItem(
            "brainxUser"
        );


    if (!user) {

        return null;

    }


    return JSON.parse(user);

}


// ======================================
// SAVE REGISTERED USER
// ======================================

function saveRegisteredUser(user) {

    localStorage.setItem(

        "brainxUser",

        JSON.stringify(user)

    );

}


// ======================================
// SAVE CURRENT USER
// ======================================

function saveCurrentUser(user) {

    localStorage.setItem(

        "brainxCurrentUser",

        JSON.stringify(user)

    );

}


// ======================================
// LOGOUT
// ======================================

function logoutUser() {

    localStorage.removeItem(

        "brainxCurrentUser"

    );


    window.location.href =
        "index.html";

}


// ======================================
// RENDER NAVBAR PROFILE
// ======================================

function renderNavbarProfile() {

    const profileArea =
        document.getElementById(
            "profileArea"
        );

    const currentUser =
        getCurrentUser();


    if (!profileArea) {

        return;

    }


    if (currentUser) {

        // Cek apakah user punya avatar
        const hasAvatar = currentUser.avatar && currentUser.avatar.startsWith("data:image");

        let avatarContent = "";

        if (hasAvatar) {
            // Pake foto
            avatarContent = `
                <img 
                    src="${currentUser.avatar}" 
                    alt="Profile" 
                    class="profile-avatar-img"
                    style="width:36px; height:36px; border-radius:50%; object-fit:cover;"
                >
            `;
        } else {
            // Pake inisial
            avatarContent = `
                <div class="profile-avatar">
                    ${currentUser.firstName.charAt(0).toUpperCase()}
                </div>
            `;
        }

        profileArea.innerHTML = `
            <a
                href="profile.html"
                class="profile-button"
            >
                ${avatarContent}
                <span>
                    ${currentUser.firstName}
                </span>
            </a>
        `;

    } else {

        profileArea.innerHTML = `
            <a
                href="auth.html"
                class="nav-button"
            >
                Get Started
            </a>
        `;

    }

}


// ======================================
// CURRENT USER
// ======================================

const currentUser =
    getCurrentUser();


// ======================================
// AUTH TABS
// ======================================

const signInTab =
    document.getElementById(
        "signInTab"
    );


const signUpTab =
    document.getElementById(
        "signUpTab"
    );


const signInForm =
    document.getElementById(
        "signInForm"
    );


const signUpForm =
    document.getElementById(
        "signUpForm"
    );


if (

    signInTab &&
    signUpTab &&
    signInForm &&
    signUpForm

) {


    signInTab.addEventListener(

        "click",

        function() {


            signInForm.classList.remove(

                "hidden"

            );


            signUpForm.classList.add(

                "hidden"

            );


            signInTab.classList.add(

                "active"

            );


            signUpTab.classList.remove(

                "active"

            );

        }

    );


    signUpTab.addEventListener(

        "click",

        function() {


            signUpForm.classList.remove(

                "hidden"

            );


            signInForm.classList.add(

                "hidden"

            );


            signUpTab.classList.add(

                "active"

            );


            signInTab.classList.remove(

                "active"

            );

        }

    );

}


// ======================================
// SIGN UP
// ======================================

if (signUpForm) {


    signUpForm.addEventListener(

        "submit",

        function(event) {


            event.preventDefault();


            const firstName =
                document
                    .getElementById(
                        "firstName"
                    )
                    .value
                    .trim();


            const lastName =
                document
                    .getElementById(
                        "lastName"
                    )
                    .value
                    .trim();


            const email =
                document
                    .getElementById(
                        "signUpEmail"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const occupation =
                document
                    .getElementById(
                        "occupation"
                    )
                    .value
                    .trim();


            const password =
                document
                    .getElementById(
                        "signUpPassword"
                    )
                    .value;


            const confirmPassword =
                document
                    .getElementById(
                        "confirmPassword"
                    )
                    .value;


            const message =
                document
                    .getElementById(
                        "signUpMessage"
                    );


            // PASSWORD MATCH

            if (

                password !==
                confirmPassword

            ) {


                message.textContent =

                    "Passwords do not match.";

                return;

            }


            // PASSWORD REQUIREMENTS

            const passwordRequirements =

                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;


            if (

                !passwordRequirements.test(

                    password

                )

            ) {


                message.textContent =

                    "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number, and one symbol.";

                return;

            }


            // CHECK EXISTING USER

            const existingUser =
                getRegisteredUser();


            if (

                existingUser &&
                existingUser.email ===
                email

            ) {


                message.textContent =

                    "An account with this email already exists.";

                return;

            }


            // CREATE USER

            const user = {


                firstName:
                    firstName,


                lastName:
                    lastName,


                email:
                    email,


                occupation:
                    occupation,


                password:
                    password,


                emailVerified:
                    false,


                accountStatus:
                    "Inactive",


                createdAt:
                    new Date()
                        .toISOString(),


                recentlyViewed:
                    [],


                sessions:
                    [],

                avatar:
                    null

            };


            // SAVE ACCOUNT

            saveRegisteredUser(

                user

            );


            // IMPORTANT:
            // DO NOT AUTO LOGIN

            message.textContent =

                "Account created successfully. Please sign in.";


            setTimeout(

                function() {


                    signUpForm.classList.add(

                        "hidden"

                    );


                    signInForm.classList.remove(

                        "hidden"

                    );


                    signUpTab.classList.remove(

                        "active"

                    );


                    signInTab.classList.add(

                        "active"

                    );


                    document
                        .getElementById(
                            "signInEmail"
                        )
                        .value =

                        email;


                },

                1000

            );

        }

    );

}


// ======================================
// SIGN IN
// ======================================

if (signInForm) {


    signInForm.addEventListener(

        "submit",

        function(event) {


            event.preventDefault();


            const email =
                document
                    .getElementById(
                        "signInEmail"
                    )
                    .value
                    .trim()
                    .toLowerCase();


            const password =
                document
                    .getElementById(
                        "signInPassword"
                    )
                    .value;


            const message =
                document
                    .getElementById(
                        "signInMessage"
                    );


            const user =
                getRegisteredUser();


            if (!user) {


                message.textContent =

                    "No account found. Please sign up first.";

                return;

            }


            if (

                email !== user.email ||
                password !== user.password

            ) {


                message.textContent =

                    "Incorrect email or password.";

                return;

            }


            // CREATE SESSION

            const newSession = {


                device:
                    getDeviceName(),


                browser:
                    getBrowserName(),


                lastActive:
                    new Date()
                        .toLocaleString()

            };


            user.sessions =
                user.sessions || [];


            user.sessions.push(

                newSession

            );


            if (

                user.sessions.length > 10

            ) {


                user.sessions.shift();

            }


            saveRegisteredUser(

                user

            );


            // NOW USER IS LOGGED IN

            saveCurrentUser(

                user

            );


            message.textContent =

                "Login successful.";


            // RENDER NAVBAR SEBELUM REDIRECT

            renderNavbarProfile();


            setTimeout(

                function() {


                    window.location.href =
                        "index.html";


                },

                800

            );

        }

    );

}


// ======================================
// NAVBAR PROFILE - RENDER ON LOAD
// ======================================

document.addEventListener(

    "DOMContentLoaded",

    function() {

        renderNavbarProfile();

    }

);


// ======================================
// MAIN PAGE BUTTONS
// ======================================

const exploreButton =
    document.getElementById(
        "exploreButton"
    );


const marketButton =
    document.getElementById(
        "marketButton"
    );


const marketSectionButton =
    document.getElementById(
        "marketSectionButton"
    );


const exploreMarketButton =
    document.getElementById(
        "exploreMarketButton"
    );


const ctaButton =
    document.getElementById(
        "ctaButton"
    );


// START EXPLORING

if (exploreButton) {


    if (currentUser) {


        exploreButton.textContent =
            "Start Exploring";


        exploreButton.href =
            "explore.html";

    }

    else {


        exploreButton.textContent =
            "Get Started";


        exploreButton.href =
            "auth.html";

    }

}


// VIEW MARKET

if (marketButton) {


    if (currentUser) {


        marketButton.textContent =
            "View Market";


        marketButton.href =
            "market.html";

    }

    else {


        marketButton.textContent =
            "Get Started";


        marketButton.href =
            "auth.html";

    }

}


// MARKET SECTION BUTTON

if (marketSectionButton) {


    if (currentUser) {


        marketSectionButton.textContent =
            "View Market";


        marketSectionButton.href =
            "market.html";

    }

    else {


        marketSectionButton.textContent =
            "Get Started";


        marketSectionButton.href =
            "auth.html";

    }

}


// EXPLORE PAGE MARKET BUTTON

if (exploreMarketButton) {


    if (currentUser) {


        exploreMarketButton.textContent =
            "View Market →";


        exploreMarketButton.href =
            "market.html";

    }

    else {


        exploreMarketButton.textContent =
            "Get Started →";


        exploreMarketButton.href =
            "auth.html";

    }

}


// CTA BUTTON

if (ctaButton) {


    if (currentUser) {


        ctaButton.textContent =
            "Go to Profile →";


        ctaButton.href =
            "profile.html";

    }

    else {


        ctaButton.textContent =
            "Get Started →";


        ctaButton.href =
            "auth.html";

    }

}


// ======================================
// LOGOUT BUTTON
// ======================================

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


if (logoutButton) {


    logoutButton.addEventListener(

        "click",

        logoutUser

    );

}


// ======================================
// DEVICE
// ======================================

function getDeviceName() {


    const userAgent =
        navigator.userAgent;


    if (

        /iPhone/i.test(
            userAgent
        )

    ) {

        return "iPhone";

    }


    if (

        /iPad/i.test(
            userAgent
        )

    ) {

        return "iPad";

    }


    if (

        /Android/i.test(
            userAgent
        )

    ) {

        return "Android Device";

    }


    if (

        /Windows/i.test(
            userAgent
        )

    ) {

        return "Windows PC";

    }


    if (

        /Mac/i.test(
            userAgent
        )

    ) {

        return "Mac";

    }


    return "Unknown Device";

}


// ======================================
// BROWSER
// ======================================

function getBrowserName() {


    const userAgent =
        navigator.userAgent;


    if (

        userAgent.includes(
            "Edg"
        )

    ) {

        return "Microsoft Edge";

    }


    if (

        userAgent.includes(
            "Chrome"
        )

    ) {

        return "Google Chrome";

    }


    if (

        userAgent.includes(
            "Firefox"
        )

    ) {

        return "Mozilla Firefox";

    }


    if (

        userAgent.includes(
            "Safari"
        )

    ) {

        return "Safari";

    }


    return "Unknown Browser";

}


// ======================================
// LIVE MARKET CHARTS
// ======================================

function createLiveChart(

    elementId,

    symbol

) {


    const chartElement =

        document.getElementById(

            elementId

        );


    if (!chartElement) {

        return;

    }


    const script =

        document.createElement(

            "script"

        );


    script.src =

        "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";


    script.type =

        "text/javascript";


    script.async =

        true;


    script.innerHTML =

        JSON.stringify({

            symbol: symbol,

            width: "100%",

            height: "230",

            locale: "en",

            dateRange: "1D",

            colorTheme: "dark",

            isTransparent: true,

            autosize: true,

            largeChartUrl: ""

        });


    chartElement.appendChild(

        script

    );

}


// ======================================
// BITCOIN
// ======================================

createLiveChart(

    "bitcoin-chart",

    "COINBASE:BTCUSD"

);


// ======================================
// ETHEREUM
// ======================================

createLiveChart(

    "ethereum-chart",

    "COINBASE:ETHUSD"

);


// ======================================
// SOLANA
// ======================================

createLiveChart(

    "solana-chart",

    "COINBASE:SOLUSD"

);


// ======================================
// APPLE
// ======================================

createLiveChart(

    "apple-chart",

    "NASDAQ:AAPL"

);


// ============================================================
// ============================================================
// PROFILE PAGE - FULL FUNCTIONALITY
// ============================================================
// ============================================================


// ======================================
// LOAD PROFILE DATA
// ======================================

function loadProfileData() {

    const user = getCurrentUser();

    if (!user) {
        // Kalo gak login, redirect ke auth
        window.location.href = "auth.html";
        return;
    }

    // === PROFILE HEADER ===

    // Nama tampilan "I'm [FirstName]"
    const displayName = document.getElementById("profileDisplayName");
    if (displayName) {
        displayName.textContent = `I'm ${user.firstName}`;
    }

    // Inisial Avatar
    const initial = document.getElementById("profileInitial");
    if (initial) {
        initial.textContent = user.firstName.charAt(0).toUpperCase();
    }

    // Avatar Image (kalo ada)
    const avatarImg = document.getElementById("profileAvatarImage");
    if (avatarImg && user.avatar) {
        avatarImg.src = user.avatar;
        avatarImg.style.display = "block";
        if (initial) initial.style.display = "none";
    } else if (avatarImg) {
        avatarImg.style.display = "none";
        if (initial) initial.style.display = "flex";
    }

    // === OVERVIEW ===

    const fullName = document.getElementById("overviewFullName");
    if (fullName) {
        fullName.textContent = `${user.firstName} ${user.lastName}`;
    }

    const occupation = document.getElementById("overviewOccupation");
    if (occupation) {
        occupation.textContent = user.occupation || "-";
    }

    const email = document.getElementById("overviewEmail");
    if (email) {
        email.textContent = user.email;
    }

    // === EMAIL VERIFICATION STATUS ===

    const verifyStatus = document.getElementById("emailVerificationStatus");
    const verifyBtn = document.getElementById("verifyEmailBtn");
    const accountStatus = document.getElementById("accountStatus");

    if (verifyStatus && accountStatus) {
        if (user.emailVerified) {
            verifyStatus.textContent = "✅ Verified";
            verifyStatus.className = "verification-status email-verified";
            accountStatus.textContent = "Active";
            accountStatus.className = "status-active";
            if (verifyBtn) verifyBtn.classList.add("hidden");
        } else {
            verifyStatus.textContent = "⚠️ Not Verified";
            verifyStatus.className = "verification-status email-not-verified";
            accountStatus.textContent = "Inactive";
            accountStatus.className = "status-inactive";
            if (verifyBtn) verifyBtn.classList.remove("hidden");
        }
    }

    // === ACCOUNT SETTINGS ===

    const settingsName = document.getElementById("settingsFullName");
    if (settingsName) {
        settingsName.textContent = `${user.firstName} ${user.lastName}`;
    }

    const settingsOccupation = document.getElementById("settingsOccupation");
    if (settingsOccupation) {
        settingsOccupation.textContent = user.occupation || "-";
    }

    const settingsEmail = document.getElementById("settingsEmail");
    if (settingsEmail) {
        settingsEmail.textContent = user.email;
    }

    // === RECENT ASSETS / PREFERENCES ===

    const recentContainer = document.getElementById("recentAssets");
    if (recentContainer) {
        const assets = user.recentlyViewed || [];

        if (assets.length === 0) {
            recentContainer.innerHTML = `
                <div class="no-assets">
                    No assets viewed or traded yet.
                    <br>
                    <span style="font-size:13px; color:#555;">
                        Start exploring the market!
                    </span>
                </div>
            `;
        } else {
            recentContainer.innerHTML = assets.map(function(asset) {
                return `
                    <div class="recent-asset">
                        <strong>${asset.symbol || asset}</strong>
                        <span>${asset.name || "Viewed"}</span>
                        <span style="font-size:11px; color:#555; display:block; margin-top:5px;">
                            ${asset.date || "Recently"}
                        </span>
                    </div>
                `;
            }).join("");
        }
    }

    // Simpan user data ke global
    window._currentUserData = user;

}


// ======================================
// AVATAR UPLOAD
// ======================================

const avatarWrapper = document.getElementById("profileAvatarWrapper");
const avatarInput = document.getElementById("avatarInput");

if (avatarWrapper && avatarInput) {

    avatarWrapper.addEventListener("click", function() {
        avatarInput.click();
    });

    avatarInput.addEventListener("change", function(event) {

        const file = event.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function(e) {

            const imageData = e.target.result;

            // Update tampilan
            const avatarImg = document.getElementById("profileAvatarImage");
            const initial = document.getElementById("profileInitial");

            if (avatarImg) {
                avatarImg.src = imageData;
                avatarImg.style.display = "block";
                if (initial) initial.style.display = "none";
            }

            // Simpan ke localStorage
            const user = getCurrentUser();

            if (user) {
                user.avatar = imageData;
                saveCurrentUser(user);

                // Juga update registered user
                const registered = getRegisteredUser();
                if (registered && registered.email === user.email) {
                    registered.avatar = imageData;
                    saveRegisteredUser(registered);
                }

                // Update navbar
                renderNavbarProfile();
            }

        };

        reader.readAsDataURL(file);

    });

}


// ======================================
// VERIFY EMAIL
// ======================================

const verifyBtn = document.getElementById("verifyEmailBtn");

if (verifyBtn) {

    verifyBtn.addEventListener("click", function() {

        const user = getCurrentUser();

        if (!user) return;

        // Simulasi verifikasi email
        user.emailVerified = true;
        user.accountStatus = "Active";

        saveCurrentUser(user);

        // Update registered user
        const registered = getRegisteredUser();
        if (registered && registered.email === user.email) {
            registered.emailVerified = true;
            registered.accountStatus = "Active";
            saveRegisteredUser(registered);
        }

        // Reload profile
        loadProfileData();

        // Tampilkan pesan
        const status = document.getElementById("emailVerificationStatus");
        if (status) {
            status.textContent = "✅ Verified!";
            status.className = "verification-status email-verified";
        }

        const accountStatus = document.getElementById("accountStatus");
        if (accountStatus) {
            accountStatus.textContent = "Active";
            accountStatus.className = "status-active";
        }

        verifyBtn.classList.add("hidden");

    });

}


// ======================================
// EDIT ACCOUNT - BUTTONS
// ======================================

const editButtons = document.querySelectorAll(".edit-button");
const editPanel = document.getElementById("editPanel");
const editTitle = document.getElementById("editTitle");
const cancelEdit = document.getElementById("cancelEdit");
const editForm = document.getElementById("editAccountForm");
const editMessage = document.getElementById("editMessage");

// Field groups
const nameFields = document.getElementById("nameFields");
const occupationFields = document.getElementById("occupationFields");
const emailFields = document.getElementById("emailFields");

// Inputs
const editFirstName = document.getElementById("editFirstName");
const editLastName = document.getElementById("editLastName");
const editOccupation = document.getElementById("editOccupation");
const editEmail = document.getElementById("editEmail");

let currentEditField = null;


if (editButtons.length > 0) {

    editButtons.forEach(function(btn) {

        btn.addEventListener("click", function() {

            const field = this.dataset.edit;

            currentEditField = field;

            // Sembunyikan semua field
            nameFields.classList.add("hidden");
            occupationFields.classList.add("hidden");
            emailFields.classList.add("hidden");

            // Tampilkan field yang sesuai
            const user = getCurrentUser();

            if (!user) return;

            if (field === "name") {

                editTitle.textContent = "Edit Full Name";
                nameFields.classList.remove("hidden");
                editFirstName.value = user.firstName || "";
                editLastName.value = user.lastName || "";

            } else if (field === "occupation") {

                editTitle.textContent = "Edit Occupation";
                occupationFields.classList.remove("hidden");
                editOccupation.value = user.occupation || "";

            } else if (field === "email") {

                editTitle.textContent = "Edit Email";
                emailFields.classList.remove("hidden");
                editEmail.value = user.email || "";

            }

            editPanel.classList.remove("hidden");
            editMessage.textContent = "";

        });

    });

}


// ======================================
// CANCEL EDIT
// ======================================

if (cancelEdit) {

    cancelEdit.addEventListener("click", function() {

        editPanel.classList.add("hidden");
        editMessage.textContent = "";

    });

}


// ======================================
// SAVE EDIT
// ======================================

if (editForm) {

    editForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const user = getCurrentUser();

        if (!user) {
            editMessage.textContent = "User not found. Please login again.";
            return;
        }

        if (currentEditField === "name") {

            const firstName = editFirstName.value.trim();
            const lastName = editLastName.value.trim();

            if (!firstName || !lastName) {
                editMessage.textContent = "Please enter both first and last name.";
                return;
            }

            user.firstName = firstName;
            user.lastName = lastName;

        } else if (currentEditField === "occupation") {

            const occupation = editOccupation.value.trim();

            if (!occupation) {
                editMessage.textContent = "Please enter your occupation.";
                return;
            }

            user.occupation = occupation;

        } else if (currentEditField === "email") {

            const email = editEmail.value.trim().toLowerCase();

            if (!email) {
                editMessage.textContent = "Please enter a valid email.";
                return;
            }

            // Cek apakah email sudah dipakai user lain
            const registered = getRegisteredUser();

            if (registered && registered.email !== user.email && registered.email === email) {
                editMessage.textContent = "This email is already used by another account.";
                return;
            }

            user.email = email;
            user.emailVerified = false; // Reset verifikasi

        }

        // Save ke current user
        saveCurrentUser(user);

        // Save ke registered user
        const registeredUser = getRegisteredUser();

        if (registeredUser && registeredUser.email === user.email) {
            // Update registered user dengan data terbaru
            Object.assign(registeredUser, user);
            saveRegisteredUser(registeredUser);
        } else if (registeredUser) {
            // Email berubah, hapus old account, buat new
            localStorage.removeItem("brainxUser");
            saveRegisteredUser(user);
        }

        // Reload profile
        loadProfileData();

        // Close panel
        editPanel.classList.add("hidden");
        editMessage.textContent = "✅ Changes saved successfully!";

        // Update navbar
        renderNavbarProfile();

        setTimeout(function() {
            editMessage.textContent = "";
        }, 3000);

    });

}


// ======================================
// RESET / CHANGE PASSWORD (via email)
// ======================================

const resetPasswordBtn = document.getElementById("resetPasswordBtn");
const passwordResetMessage = document.getElementById("passwordResetMessage");

if (resetPasswordBtn) {

    resetPasswordBtn.addEventListener("click", function() {

        const user = getCurrentUser();

        if (!user) {
            passwordResetMessage.textContent = "User not found. Please login again.";
            return;
        }

        // Simulasi kirim email reset password
        passwordResetMessage.textContent = `📧 Password reset link sent to ${user.email}`;
        passwordResetMessage.style.color = "#a3e635";

        // Disable tombol sementara
        resetPasswordBtn.disabled = true;
        resetPasswordBtn.textContent = "Link Sent ✓";

        setTimeout(function() {
            resetPasswordBtn.disabled = false;
            resetPasswordBtn.textContent = "Send Reset Link to Email";
        }, 3000);

    });

}


// ======================================
// PROFILE MENU - TAB SWITCHING
// ======================================

const profileMenus = document.querySelectorAll(".profile-menu");

if (profileMenus.length > 0) {

    profileMenus.forEach(function(menu) {

        menu.addEventListener("click", function() {

            // Remove active dari semua
            profileMenus.forEach(function(m) {
                m.classList.remove("active");
            });

            this.classList.add("active");

            // Sembunyikan semua section
            const sections = document.querySelectorAll(".profile-section");

            sections.forEach(function(s) {
                s.classList.add("hidden");
            });

            // Tampilkan section yang dipilih
            const sectionId = this.dataset.section;

            const targetSection = document.getElementById(sectionId);

            if (targetSection) {
                targetSection.classList.remove("hidden");
            }

        });

    });

}


// ======================================
// INIT - LOAD PROFILE ON PAGE LOAD
// ======================================

// Jalankan saat DOM ready
document.addEventListener("DOMContentLoaded", function() {

    // Render navbar dulu
    renderNavbarProfile();

    // Cek apakah di halaman profile
    if (document.querySelector(".profile-page")) {
        loadProfileData();
    }

});


// ======================================
// FIX: RE-RENDER CHART SAAT WINDOW RESIZE
// ======================================

window.addEventListener("resize", function() {
    const chartContainer = document.getElementById("tradingview_chart");
    if (chartContainer) {
        // Trigger resize biar chart adaptif
        const widget = document.querySelector(".full-chart .tradingview-widget-container");
        if (widget) {
            widget.style.height = "650px";
        }
    }
});

// ============================================================
// ============================================================
// EXCHANGE PAGE - CURRENCY CONVERTER (LIVE API)
// ============================================================
// ============================================================


// ======================================
// EXCHANGE CURRENCY DATA
// ======================================

const exchangeCurrencies = {
    USD: { name: "US Dollar", symbol: "$", flag: "🇺🇸" },
    EUR: { name: "Euro", symbol: "€", flag: "🇪🇺" },
    GBP: { name: "British Pound", symbol: "£", flag: "🇬🇧" },
    JPY: { name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
    SGD: { name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬" },
    IDR: { name: "Indonesian Rupiah", symbol: "Rp", flag: "🇮🇩" },
    MYR: { name: "Malaysian Ringgit", symbol: "RM", flag: "🇲🇾" },
    AUD: { name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
    CNY: { name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳" },
    KRW: { name: "South Korean Won", symbol: "₩", flag: "🇰🇷" },
    INR: { name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
    PHP: { name: "Philippine Peso", symbol: "₱", flag: "🇵🇭" },
    THB: { name: "Thai Baht", symbol: "฿", flag: "🇹🇭" },
    VND: { name: "Vietnamese Dong", symbol: "₫", flag: "🇻🇳" },
    CHF: { name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭" },
    CAD: { name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦" },
    NZD: { name: "New Zealand Dollar", symbol: "NZ$", flag: "🇳🇿" },
    ZAR: { name: "South African Rand", symbol: "R", flag: "🇿🇦" },
    BRL: { name: "Brazilian Real", symbol: "R$", flag: "🇧🇷" },
    MXN: { name: "Mexican Peso", symbol: "$", flag: "🇲🇽" }
};

const exchangeCurrencyCodes = Object.keys(exchangeCurrencies);


// ======================================
// EXCHANGE FALLBACK RATE
// ======================================

function getExchangeFallbackRate(from, to) {

    if (from === to) return 1;

    const rates = {
        USD: 1, EUR: 0.92, GBP: 0.78, JPY: 157.50, SGD: 1.35,
        IDR: 16250, MYR: 4.72, AUD: 1.52, CNY: 7.25, KRW: 1380,
        INR: 83.50, PHP: 58.20, THB: 36.80, VND: 25450, CHF: 0.89,
        CAD: 1.37, NZD: 1.64, ZAR: 18.90, BRL: 5.45, MXN: 18.30
    };

    const fromRate = rates[from] || 1;
    const toRate = rates[to] || 1;

    return Math.round((toRate / fromRate) * 1000000) / 1000000;

}


// ======================================
// FETCH LIVE EXCHANGE RATE
// ======================================

async function fetchExchangeRate(from, to) {

    try {
        const url = `https://api.frankfurter.app/latest?base=${from}&symbols=${to}`;
        const response = await fetch(url);

        if (response.ok) {
            const data = await response.json();
            if (data.rates && data.rates[to]) {
                return data.rates[to];
            }
        }
    } catch (e) {
        console.warn("API error, pake fallback");
    }

    return getExchangeFallbackRate(from, to);

}


// ======================================
// POPULATE EXCHANGE SELECTS
// ======================================

function populateExchangeSelects() {

    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");

    if (!fromSelect || !toSelect) return;

    fromSelect.innerHTML = "";
    toSelect.innerHTML = "";

    exchangeCurrencyCodes.forEach(function(code) {
        const data = exchangeCurrencies[code];
        const option = document.createElement("option");
        option.value = code;
        option.textContent = `${data.flag} ${code} - ${data.name}`;

        fromSelect.appendChild(option.cloneNode(true));
        toSelect.appendChild(option);
    });

    fromSelect.value = "USD";
    toSelect.value = "IDR";

}


// ======================================
// CONVERT EXCHANGE (LIVE)
// ======================================

async function convertExchange() {

    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");
    const fromAmount = document.getElementById("fromAmount");
    const toAmount = document.getElementById("toAmount");
    const resultDiv = document.getElementById("exchangeResult");
    const errorDiv = document.getElementById("exchangeError");
    const lastUpdated = document.getElementById("lastUpdated");

    if (!fromSelect || !toSelect || !fromAmount || !toAmount) return;

    errorDiv.textContent = "";

    const from = fromSelect.value;
    const to = toSelect.value;
    const amount = parseFloat(fromAmount.value) || 0;

    // Update chart pair
    const chartPair = document.getElementById("chartPair");
    if (chartPair) {
        chartPair.textContent = `${from} / ${to}`;
    }

    if (amount <= 0) {
        toAmount.value = "";
        resultDiv.innerHTML = `
            💱 Enter an amount
            <span class="rate-info">Input value to convert</span>
            <span class="live-badge">● LIVE</span>
        `;
        return;
    }

    try {
        // Tampilkan loading
        resultDiv.innerHTML = `
            ⏳ Fetching live rate...
            <span class="rate-info">Loading from API</span>
            <span class="live-badge">● LIVE</span>
        `;

        const rate = await fetchExchangeRate(from, to);
        const converted = amount * rate;

        const formattedAmount = new Intl.NumberFormat("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(converted);

        const formattedRate = new Intl.NumberFormat("en-US", {
            minimumFractionDigits: 4,
            maximumFractionDigits: 6
        }).format(rate);

        toAmount.value = formattedAmount;

        const fromSymbol = exchangeCurrencies[from]?.symbol || from;
        const toSymbol = exchangeCurrencies[to]?.symbol || to;

        resultDiv.innerHTML = `
            ${fromSymbol} ${formattedAmount} ${to}
            <span class="rate-info">
                1 ${from} = ${formattedRate} ${to}
            </span>
            <span class="live-badge">● Real-Time</span>
        `;

        if (lastUpdated) {
            const now = new Date();
            lastUpdated.textContent = `Last updated: ${now.toLocaleString()}`;
        }

    } catch (error) {
        errorDiv.textContent = "Failed to fetch rate. Using fallback.";
        resultDiv.innerHTML = `
            ⚠️ Using fallback rate
            <span class="rate-info">API temporarily unavailable</span>
        `;
    }

}


// ======================================
// EXCHANGE SWAP CURRENCIES
// ======================================

function swapExchangeCurrencies() {

    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");

    if (!fromSelect || !toSelect) return;

    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;

    convertExchange();

}


// ======================================
// SET POPULAR EXCHANGE CURRENCY
// ======================================

function setExchangePopularCurrency(code) {

    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");

    if (!fromSelect || !toSelect) return;

    if (fromSelect.value === code) {
        swapExchangeCurrencies();
        return;
    }

    if (toSelect.value === code) {
        const temp = fromSelect.value;
        fromSelect.value = toSelect.value;
        toSelect.value = temp;
    } else {
        toSelect.value = code;
    }

    convertExchange();

}


// ======================================
// EXCHANGE LOAD HEATMAP
// ======================================

async function loadExchangeHeatmap() {

    const container = document.getElementById("heatmapContainer");
    if (!container) return;

    try {
        const url = "https://api.frankfurter.app/latest?base=USD";
        const response = await fetch(url);
        let rates = {};

        if (response.ok) {
            const data = await response.json();
            rates = data.rates || {};
        }

        container.innerHTML = "";

        const currencyList = Object.keys(exchangeCurrencies).filter(code => code !== "USD");

        currencyList.forEach(function(currency) {

            const rate = rates[currency] || getExchangeFallbackRate("USD", currency);
            const change = ((rate - 1) / 1 * 100);

            const card = document.createElement("div");
            card.className = "heatmap-card";

            if (change > 0) {
                card.classList.add("heatmap-positive");
            } else if (change < 0) {
                card.classList.add("heatmap-negative");
            }

            const changeClass = change > 0 ? "text-green" : "text-red";
            const changeSymbol = change > 0 ? "+" : "";

            card.innerHTML = `
                <strong>${exchangeCurrencies[currency]?.flag || ""} ${currency}</strong>
                <span class="rate-change ${changeClass}">
                    ${changeSymbol}${change.toFixed(2)}%
                </span>
                <span class="rate-value">${rate.toFixed(4)}</span>
            `;

            container.appendChild(card);

        });

    } catch (error) {
        console.warn("Heatmap error:", error);
        // Fallback heatmap pake data lokal
        container.innerHTML = "";
        const fallbackRates = {
            EUR: 0.92, GBP: 0.78, JPY: 157.50, SGD: 1.35,
            IDR: 16250, MYR: 4.72, AUD: 1.52, CNY: 7.25,
            KRW: 1380, INR: 83.50, PHP: 58.20, THB: 36.80,
            VND: 25450, CHF: 0.89, CAD: 1.37, NZD: 1.64,
            ZAR: 18.90, BRL: 5.45, MXN: 18.30
        };

        Object.keys(fallbackRates).forEach(function(currency) {
            const rate = fallbackRates[currency];
            const change = ((rate - 1) / 1 * 100);

            const card = document.createElement("div");
            card.className = "heatmap-card";

            if (change > 0) {
                card.classList.add("heatmap-positive");
            } else if (change < 0) {
                card.classList.add("heatmap-negative");
            }

            const changeClass = change > 0 ? "text-green" : "text-red";
            const changeSymbol = change > 0 ? "+" : "";

            card.innerHTML = `
                <strong>${exchangeCurrencies[currency]?.flag || ""} ${currency}</strong>
                <span class="rate-change ${changeClass}">
                    ${changeSymbol}${change.toFixed(2)}%
                </span>
                <span class="rate-value">${rate.toFixed(4)}</span>
            `;

            container.appendChild(card);
        });
    }

}


// ======================================
// EXCHANGE INIT
// ======================================

function initExchangePage() {

    if (!document.querySelector(".exchange-page")) return;

    populateExchangeSelects();

    const convertBtn = document.getElementById("convertBtn");
    const fromAmount = document.getElementById("fromAmount");
    const fromSelect = document.getElementById("fromCurrency");
    const toSelect = document.getElementById("toCurrency");
    const swapIcon = document.getElementById("swapCurrencies");

    if (convertBtn) {
        convertBtn.addEventListener("click", convertExchange);
    }

    if (fromAmount) {
        fromAmount.addEventListener("input", convertExchange);
    }

    if (fromSelect) {
        fromSelect.addEventListener("change", convertExchange);
    }

    if (toSelect) {
        toSelect.addEventListener("change", convertExchange);
    }

    if (swapIcon) {
        swapIcon.addEventListener("click", swapExchangeCurrencies);
    }

    document.querySelectorAll(".popular-currency").forEach(function(el) {
        el.addEventListener("click", function() {
            setExchangePopularCurrency(this.dataset.currency);
        });
    });

    if (fromAmount) {
        fromAmount.addEventListener("keydown", function(e) {
            if (e.key === "Enter") {
                e.preventDefault();
                convertExchange();
            }
        });
    }

    // Auto convert
    setTimeout(convertExchange, 500);

    // Load heatmap
    setTimeout(loadExchangeHeatmap, 800);

    // Auto refresh setiap 30 detik
    setInterval(function() {
        if (document.querySelector(".exchange-page")) {
            convertExchange();
            loadExchangeHeatmap();
        }
    }, 30000);

}

// Jalankan exchange
document.addEventListener("DOMContentLoaded", function() {
    if (document.querySelector(".exchange-page")) {
        initExchangePage();
    }
});