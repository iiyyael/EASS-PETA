
function startSimulation() {
    const processes = document.getElementById("processes");

    if (processes) {
        processes.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


function setupProcessModal(name) {
    const card = document.getElementById(name + "-card");
    const modal = document.getElementById(name + "-modal");
    const closeX = document.getElementById(name + "-close");
    const closeBtn = document.getElementById(name + "-cancel");

    if (!card || !modal) return;

    function openModal() {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeX.focus();
    }

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
        card.focus();
    }

    card.addEventListener("click", openModal);
    card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openModal();
        }
    });

    closeX.addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
}

setupProcessModal("weathering");
setupProcessModal("erosion");
setupProcessModal("sedimentation");
