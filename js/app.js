import ToastManager from "./toast/ToastManager.js";

const toaster = new ToastManager({
    maxVisible: 5,
    defaultDuration: 2500,
});

const input = document.querySelector("#toastMessage");
const buttons = document.querySelectorAll("button[data-type]");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const type = btn.dataset.type; // "success" / "info" / "error"
        const message = input.value.trim() || "Message de test";

        toaster.show(message, { type });

        input.value = "";
        input.focus();
    });
});
