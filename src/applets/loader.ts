
type Mount = (root: HTMLElement) => void;

const modules = import.meta.glob<{ mount: Mount }>('./*.applet.ts');

/**
 * Small didactic applets are placed in an article with `<div data-applet="name"></div>`, which
 * works in plain Markdown pages too. `name` is the file `src/applets/<name>.applet.ts`.
 */
function start(): void {
  document.querySelectorAll<HTMLElement>('[data-applet]').forEach((root) => {
    if (root.dataset.ready) return;
    root.dataset.ready = '1';
    const load = modules[`./${root.dataset.applet}.applet.ts`];
    if (!load) {
      root.textContent = 'Dieses Applet konnte nicht geladen werden.';
      return;
    }
    load().then((module) => module.mount(root));
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
else start();
