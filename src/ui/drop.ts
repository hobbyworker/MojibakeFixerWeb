// Dropping a file on the fixer: an attachment on its box, so the box itself stays a plain element. Only a drag that
// carries files is taken — text dragged into the box goes on as usual — and only while `takes` says so.

/** Takes files dropped on the element: `take` gets the first, `over` hears a drag come and go. */
export function dropFiles(takes: () => boolean, take: (file: File) => void, over: (on: boolean) => void) {
    return (element: HTMLElement): (() => void) => {
        let depth = 0;
        const carriesFiles = (event: DragEvent) => event.dataTransfer?.types.includes("Files") ?? false;
        const enter = (event: DragEvent) => {
            if (!carriesFiles(event) || !takes()) return;
            depth += 1;
            over(true);
        };
        const leave = (event: DragEvent) => {
            if (!carriesFiles(event)) return;
            depth = Math.max(0, depth - 1);
            if (depth === 0) over(false);
        };
        const dragOver = (event: DragEvent) => {
            if (!carriesFiles(event) || !takes()) return;
            event.preventDefault();
            if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
        };
        const drop = (event: DragEvent) => {
            depth = 0;
            over(false);
            const file = event.dataTransfer?.files[0];
            if (!file || !takes()) return;
            event.preventDefault();
            take(file);
        };
        element.addEventListener("dragenter", enter);
        element.addEventListener("dragleave", leave);
        element.addEventListener("dragover", dragOver);
        element.addEventListener("drop", drop);
        return () => {
            element.removeEventListener("dragenter", enter);
            element.removeEventListener("dragleave", leave);
            element.removeEventListener("dragover", dragOver);
            element.removeEventListener("drop", drop);
        };
    };
}
