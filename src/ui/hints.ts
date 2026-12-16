// Hints: what a control does, in a small bubble under it — above it near the foot of the window — a moment after a
// mouse rests on it, or at once when the keyboard comes to it. A control asks for one with `data-hint`. The browser's own
// `title` is not used: it comes late, in the system's look, and some browsers barely show it. One bubble serves every
// control. It is put inside the fixer's own box, or inside the open dialog the control is in (a modal
// dialog is drawn over everything else), and kept within that box's width, so a hint never makes the page wider. Touch
// shows none: there is no resting on a control there. The words are read aloud from the controls themselves (their
// label or text), so the bubble is hidden from screen readers.

/** The space between a control and its hint, in pixels. */
const GAP = 6;

/** Shows the hints of the controls in `area`; gives back what stops it. */
export function hints(area: HTMLElement): () => void {
    const tip = document.createElement("span");
    tip.className = "mf-hint";
    tip.hidden = true;
    tip.setAttribute("aria-hidden", "true");
    let current: HTMLElement | null = null;
    let pressing = false;

    const hintOf = (target: EventTarget | null): HTMLElement | null => {
        if (!(target instanceof Element)) return null;
        const found = target.closest<HTMLElement>("[data-hint]");
        return found && area.contains(found) ? found : null;
    };

    const hide = () => {
        current = null;
        tip.hidden = true;
        tip.classList.remove("shown");
    };

    const place = (target: HTMLElement, box: HTMLElement) => {
        const frame = box.getBoundingClientRect();
        const originX = frame.left + box.clientLeft - box.scrollLeft;
        const originY = frame.top + box.clientTop - box.scrollTop;
        const at = target.getBoundingClientRect();
        const width = tip.offsetWidth;
        const height = tip.offsetHeight;
        const centred = at.left + at.width / 2 - width / 2 - originX;
        const left = Math.min(Math.max(centred, box.scrollLeft), box.scrollLeft + Math.max(box.clientWidth - width, 0));
        const below = at.bottom + GAP + height <= window.innerHeight;
        const top = (below ? at.bottom + GAP : at.top - GAP - height) - originY;
        tip.style.left = `${Math.round(left)}px`;
        tip.style.top = `${Math.round(top)}px`;
    };

    const show = (target: HTMLElement, soon: boolean) => {
        const words = target.dataset["hint"];
        if (!words) {
            hide();
            return;
        }
        current = target;
        const box = target.closest<HTMLElement>("dialog[open]") ?? area;
        if (tip.parentElement !== box) box.append(tip);
        tip.textContent = words;
        tip.classList.remove("shown");
        tip.classList.toggle("now", !soon);
        tip.hidden = false;
        place(target, box);
        requestAnimationFrame(() => {
            if (current === target) tip.classList.add("shown");
        });
    };

    const over = (event: PointerEvent) => {
        if (event.pointerType === "touch" || pressing) return;
        const target = hintOf(event.target);
        if (target === current) return;
        if (target) show(target, true);
        else hide();
    };
    const out = (event: PointerEvent) => {
        if (current && !(event.relatedTarget instanceof Node && current.contains(event.relatedTarget))) hide();
    };
    const down = () => {
        pressing = true;
        hide();
    };
    const up = () => {
        pressing = false;
    };
    const focusIn = (event: FocusEvent) => {
        const target = hintOf(event.target);
        if (!target || pressing || !(event.target instanceof Element) || !event.target.matches(":focus-visible"))
            return;
        show(target, false);
    };
    const focusOut = () => {
        if (current) hide();
    };
    const key = (event: KeyboardEvent) => {
        if (event.key === "Escape" && current) hide();
    };
    const moved = () => {
        if (current) hide();
    };

    area.addEventListener("pointerover", over);
    area.addEventListener("pointerout", out);
    area.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    area.addEventListener("focusin", focusIn);
    area.addEventListener("focusout", focusOut);
    area.addEventListener("keydown", key);
    window.addEventListener("scroll", moved, { capture: true, passive: true });
    window.addEventListener("resize", moved);
    return () => {
        area.removeEventListener("pointerover", over);
        area.removeEventListener("pointerout", out);
        area.removeEventListener("pointerdown", down);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        area.removeEventListener("focusin", focusIn);
        area.removeEventListener("focusout", focusOut);
        area.removeEventListener("keydown", key);
        window.removeEventListener("scroll", moved, { capture: true });
        window.removeEventListener("resize", moved);
        tip.remove();
    };
}
