
// ACTIVITY 4 - REUSABLE TOAST NOTIFICATION FUNCTION

function showToast(message) {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;

    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#101b3f";
    toast.style.color = "white";
    toast.style.padding = "15px 25px";
    toast.style.borderRadius = "8px";
    toast.style.zIndex = "2000";
    toast.style.display = "block";

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function () {
        toast.style.display = "none";
    }, 3000);
}


// ACTIVITY 5 - DOM MANIPULATION

document.addEventListener("DOMContentLoaded", function () {

    const demo = document.getElementById("demo");

    demo.textContent = "IPL 2026 features exciting cricket matches between popular teams like CSK, MI, RCB and KKR. Fans can enjoy live matches and book their tickets online.";

});
