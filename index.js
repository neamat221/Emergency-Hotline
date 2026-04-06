// // Emergency Service Data
const emergencyServices = {
    1: { name: "National Emergency", phone: "999" },
    2: { name: "Police Helpline", phone: "999" },
    3: { name: "Fire Service", phone: "999" },
    4: { name: "Ambulance Service", phone: "999" },
    5: { name: "Women & Child Helpline", phone: "999" },
    6: { name: "Anti-Corruption Helpline", phone: "999" },
    7: { name: "Electricity Helpline", phone: "999" },
    8: { name: "Brac Helpline", phone: "999" },
    9: { name: "Bangladesh Railway", phone: "999" }
};

// Initialize call history from localStorage
let callHistory = JSON.parse(localStorage.getItem("callHistory")) || [];

// Initialize copy count to 0 on every page load
let copyCount = 0;

// Initialize heart click count from localStorage
let heartClickCount = parseInt(localStorage.getItem("heartClickCount")) || 0;

// Initialize coin balance from localStorage (default 5 coins)
let coinBalance = parseInt(localStorage.getItem("coinBalance")) || 5;

// Update copy count display
function updateCopyCountDisplay() {
    const countDisplay = document.getElementById("copy-count-display");
    if (countDisplay) {
        countDisplay.innerHTML = copyCount;
        countDisplay.style.animation = "pulse 0.5s ease-in-out";
    }
}

// Update heart click count display
function updateHeartClickCountDisplay() {
    const heartCountDisplay = document.getElementById("heart-click-count");
    if (heartCountDisplay) {
        heartCountDisplay.innerHTML = heartClickCount;
        heartCountDisplay.style.animation = "pulse 0.5s ease-in-out";
    }
}

// Update coin count display
function updateCoinCountDisplay() {
    const coinDisplay = document.getElementById("coin-count-display");
    if (coinDisplay) {
        coinDisplay.innerHTML = coinBalance;
        // Change color based on balance
        if (coinBalance <= 0) {
            coinDisplay.style.color = "#ef4444"; // red
        } else if (coinBalance <= 2) {
            coinDisplay.style.color = "#f97316"; // orange
        } else {
            coinDisplay.style.color = "#eab308"; // yellow
        }
    }
}

// Copy button functionality
for (let i = 1; i <= 9; i++) {
    const copyBtn = document.getElementById(`copy-btn-${i}`);
    if (copyBtn) {
        copyBtn.addEventListener("click", function() {
            const phone = emergencyServices[i].phone;
            const serviceName = emergencyServices[i].name;
            navigator.clipboard.writeText(phone).then(() => {
                // Increment copy count
                copyCount++;
                updateCopyCountDisplay();

                // Display phone number in navbar
                const phoneDisplay = document.getElementById("copied-phone-display");
                if (phoneDisplay) {
                    phoneDisplay.innerHTML = `📱 ${phone}`;
                    phoneDisplay.style.backgroundColor = "#e0f2fe";
                    phoneDisplay.style.borderColor = "#0ea5e9";
                    phoneDisplay.style.color = "#0369a1";
                }

                // Visual feedback - change button color
                const originalBg = copyBtn.style.backgroundColor;
                copyBtn.style.backgroundColor = "#22c55e";
                copyBtn.innerHTML = "✓ Copied";

                setTimeout(() => {
                    copyBtn.style.backgroundColor = originalBg;
                    copyBtn.innerHTML = "Copy";
                }, 1500);

                console.log(`Copied: ${phone} from ${serviceName} | Total copies: ${copyCount}`);
            }).catch(() => {
                alert("Failed to copy!");
            });
        });
    }
}

// Navbar Copy button - copies most recent call
const navbarCopyBtn = document.getElementById("navbar-copy-btn");
if (navbarCopyBtn) {
    navbarCopyBtn.addEventListener("click", function() {
        if (callHistory.length === 0) {
            alert("No call history to copy. Make a call first!");
            return;
        }

        const latestCall = callHistory[0];
        const textToCopy = `${latestCall.name}: ${latestCall.phone}`;

        // Display in navbar
        const phoneDisplay = document.getElementById("copied-phone-display");
        if (phoneDisplay) {
            phoneDisplay.innerHTML = `📱 ${latestCall.phone}`;
            phoneDisplay.style.backgroundColor = "#dcfce7";
            phoneDisplay.style.borderColor = "#22c55e";
            phoneDisplay.style.color = "#166534";
        }

        navigator.clipboard.writeText(textToCopy).then(() => {
            // Increment copy count
            copyCount++;
            updateCopyCountDisplay();

            // Visual feedback
            const originalBg = navbarCopyBtn.style.backgroundColor;
            navbarCopyBtn.style.backgroundColor = "#22c55e";
            navbarCopyBtn.innerHTML = "✓ Copied";

            setTimeout(() => {
                navbarCopyBtn.style.backgroundColor = originalBg;
                navbarCopyBtn.innerHTML = "Copy";
            }, 1500);

            console.log(`Copied latest call: ${textToCopy} | Total copies: ${copyCount}`);
        }).catch(() => {
            alert("Failed to copy!");
        });
    });
}

// Call button functionality
for (let i = 1; i <= 9; i++) {
    const callBtn = document.getElementById(`call-btn-${i}`);
    if (callBtn) {
        callBtn.addEventListener("click", function() {
            // Check if user has coins
            if (coinBalance <= 0) {
                alert("❌ No coins available!\n\nYou need at least 1 coin to make a call.");
                callBtn.style.backgroundColor = "#ef4444";
                callBtn.style.color = "white";

                setTimeout(() => {
                    callBtn.style.backgroundColor = "";
                    callBtn.style.color = "";
                }, 1000);

                console.log("Call blocked: No coins available");
                return;
            }

            // Deduct coin and make call
            coinBalance--;
            localStorage.setItem("coinBalance", coinBalance);
            updateCoinCountDisplay();

            addToHistory(emergencyServices[i].name, emergencyServices[i].phone);

            console.log(`Call made - Coins remaining: ${coinBalance}`);
        });
    }
}

// Add to call history
function addToHistory(name, phone) {
    const timestamp = new Date().toLocaleString();
    const historyEntry = {
        name: name,
        phone: phone,
        time: timestamp,
        coinsUsed: 1
    };

    callHistory.unshift(historyEntry);
    localStorage.setItem("callHistory", JSON.stringify(callHistory));
    displayHistory();
    alert(`✅ Called ${name} (${phone})\n\n💰 Coins remaining: ${coinBalance}`);
}

// Display call history
function displayHistory() {
    const historyList = document.getElementById("history-list");
    const clearBtn = document.getElementById("clear-history-btn");

    if (callHistory.length === 0) {
        historyList.innerHTML = '<div class="text-center py-8"><h2 class="text-gray-400 text-lg">📞 Call history will appear here</h2><p class="text-gray-300 text-sm mt-2">No calls recorded yet</p></div>';
        // Disable clear button when history is empty
        if (clearBtn) {
            clearBtn.disabled = true;
            clearBtn.style.opacity = "0.5";
            clearBtn.style.cursor = "not-allowed";
        }
        return;
    }

    // Enable clear button when history has items
    if (clearBtn) {
        clearBtn.disabled = false;
        clearBtn.style.opacity = "1";
        clearBtn.style.cursor = "pointer";
    }

    let historyHTML = '<div class="space-y-3">';
    callHistory.forEach((entry, index) => {
        historyHTML += `
            <div class="border-l-4 border-red-500 bg-gray-50 p-3 rounded hover:bg-gray-100 transition">
                <div class="flex justify-between items-start">
                    <div>
                        <p class="font-semibold text-gray-800">${entry.name}</p>
                        <p class="text-sm text-gray-600">📱 ${entry.phone}</p>
                    </div>
                    <span class="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">#${callHistory.length - index}</span>
                </div>
                <p class="text-xs text-gray-500 mt-2">🕐 ${entry.time}</p>
                <p class="text-xs text-yellow-600 mt-1">💰 -${entry.coinsUsed || 1} coin</p>
            </div>
        `;
    });
    historyHTML += '</div>';
    historyList.innerHTML = historyHTML;
}

// Clear history button
const clearBtn = document.getElementById("clear-history-btn");
if (clearBtn) {
    clearBtn.addEventListener("click", function(event) {
        event.preventDefault();

        // Confirmation dialog
        if (confirm("Are you sure you want to clear all call history?\nThis action cannot be undone.")) {
            // Clear the history array
            callHistory = [];

            // Remove from localStorage
            localStorage.removeItem("callHistory");

            // Update the display
            displayHistory();

            // Visual feedback
            clearBtn.style.backgroundColor = "#22c55e";
            clearBtn.innerHTML = "✓ Cleared";

            // Reset button after 2 seconds
            setTimeout(() => {
                clearBtn.style.backgroundColor = "";
                clearBtn.innerHTML = "Clear";
            }, 2000);

            console.log("Call history cleared successfully");
        }
    });
}

// Heart icon click - earn coin and track clicks
const heartIcon = document.getElementById("heart-icon");
if (heartIcon) {
    heartIcon.addEventListener("click", function() {
        coinBalance++;
        heartClickCount++;
        localStorage.setItem("coinBalance", coinBalance);
        localStorage.setItem("heartClickCount", heartClickCount);
        updateCoinCountDisplay();
        updateHeartClickCountDisplay();

        // Visual feedback
        heartIcon.style.transform = "scale(1.3)";
        heartIcon.style.animation = "pulse 0.5s ease-in-out";

        setTimeout(() => {
            heartIcon.style.transform = "scale(1)";
            heartIcon.style.animation = "";
        }, 500);

        console.log(`❤️ Coin earned! Total coins: ${coinBalance} | Heart clicks: ${heartClickCount}`);
    });
}

// Load history when page loads
window.addEventListener("load", function() {
    displayHistory();

    // Initialize copy count display
    updateCopyCountDisplay();

    // Initialize coin count display
    updateCoinCountDisplay();

    // Initialize heart click count display
    updateHeartClickCountDisplay();

    // Initialize navbar display
    const phoneDisplay = document.getElementById("copied-phone-display");
    if (phoneDisplay && callHistory.length > 0) {
        phoneDisplay.innerHTML = `📱 ${callHistory[0].phone}`;
        phoneDisplay.style.backgroundColor = "#f3f4f6";
        phoneDisplay.style.borderColor = "#d1d5db";
        phoneDisplay.style.color = "#374151";
    }

    console.log("Emergency Hotline App Loaded");
    console.log(`Total call history items: ${callHistory.length}`);
    console.log(`Total copies performed: ${copyCount}`);
    console.log(`Coins available: ${coinBalance}`);
});