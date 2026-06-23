export class Toast {
  private el: HTMLElement;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(mountPoint: HTMLElement) {
    this.el = mountPoint;
    this.el.innerHTML = `<div id="toast"></div>`;
  }

  show(message: string, duration = 1800): void {
    const toast = this.el.querySelector<HTMLElement>('#toast')!;
    toast.textContent = message;
    toast.style.display = 'block';

    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      toast.style.display = 'none';
    }, duration);
  }
}
