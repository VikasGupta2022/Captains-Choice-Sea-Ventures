// Captain's Choice Sea Ventures — Local UI Interactions (Zero external JS dependencies)

document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Drawer Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.setAttribute("aria-expanded", "false");

        mobileMenuBtn.addEventListener("click", () => {
            const isHidden = mobileMenu.classList.toggle("hidden");
            mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
        });

        // Close drawer when navigating to an anchor/page link
        mobileMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.add("hidden");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. Hero Instant Charter Quote Calculator (Homepage)
    const routePills = document.querySelectorAll("#heroRoutePills button");
    if (routePills.length > 0) {
        const fareMatrix = {
            "gateway-mandwa": {
                price: 6500,
                boatId: "speedboat-yamaha-8",
                perGuest: "Approx. ₹1,080 per guest for 6 guests (up to 8 allowed)."
            },
            "gateway-elephanta": {
                price: 7500,
                boatId: "speedboat-yamaha-8",
                perGuest: "Approx. ₹1,250 per guest for 6 guests (up to 8 allowed)."
            },
            "mumbai-harbour-cruise": {
                price: 4500,
                boatId: "speedboat-yamaha-8",
                perGuest: "Approx. ₹750 per guest for 6 guests (up to 8 allowed)."
            }
        };

        let selectedRoute = "gateway-mandwa";
        const priceDisplay = document.getElementById("heroEstimatedPrice");
        const helperDisplay = document.getElementById("heroPerGuestHelper");
        const checkSlotsBtn = document.getElementById("heroCheckSlotsBtn");

        function updateQuote() {
            const data = fareMatrix[selectedRoute] || fareMatrix["gateway-mandwa"];
            if (priceDisplay) {
                priceDisplay.textContent = "₹" + data.price.toLocaleString("en-IN");
            }
            if (helperDisplay) {
                helperDisplay.textContent = data.perGuest;
            }
            if (checkSlotsBtn) {
                checkSlotsBtn.href = `/book?route=${encodeURIComponent(selectedRoute)}&boat=${encodeURIComponent(data.boatId)}`;
            }
        }

        routePills.forEach((btn) => {
            btn.addEventListener("click", () => {
                routePills.forEach((b) => {
                    b.classList.remove("active");
                    b.setAttribute("aria-pressed", "false");
                });
                btn.classList.add("active");
                btn.setAttribute("aria-pressed", "true");
                selectedRoute = btn.getAttribute("data-route") || "gateway-mandwa";
                updateQuote();
            });
        });

        updateQuote();
    }
});
