import { TOAST_TYPES } from "./toastTypes.js";

export default class ToastManager {
    constructor({ maxVisible = 5, defaultDuration = 3000 } = {}) {
        this.maxVisible = maxVisible;
        this.defaultDuration = defaultDuration;

        // Crée la zone (viewport) où les toasts vont s’empiler
        this.viewport = document.createElement("section");
        this.viewport.className = "toast-viewport";
        document.body.append(this.viewport);
    }

    show(message, { type = TOAST_TYPES.info, duration } = {}) {
        const ms = Number.isFinite(duration) ? duration : this.defaultDuration;

        // 1) Créer le toast (HTML)
        const toast = document.createElement("div");
        toast.className = `toast toast--${type}`;
        toast.textContent = message || "…";

        // 2) L’ajouter en haut (stacking)
        this.viewport.prepend(toast);

        // 3) Enlever les anciens si on dépasse maxVisible
        this.enforceMaxVisible();

        // 4) Auto-disparition
        setTimeout(() => {
            toast.remove();
        }, ms);
    }

    enforceMaxVisible() {
        const toasts = this.viewport.querySelectorAll(".toast");
        if (toasts.length <= this.maxVisible) return;

        // on enlève ceux de la fin (les plus vieux)
        for (let i = this.maxVisible; i < toasts.length; i++) {
            toasts[i].remove();
        }
    }
}
