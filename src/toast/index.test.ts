// @vitest-environment jsdom
import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';
import { Toast } from './index'; // À ajuster selon ton arborescence

describe('Toast Component (ms-toast)', () => {
  let toastComponent: Toast;
  let container: HTMLElement;

  beforeEach(() => {
    // 1. Activation des faux timers pour contrôler le setTimeout
    vi.useFakeTimers();

    // 2. Préparation du DOM
    container = document.createElement('div');
    document.body.innerHTML = '';
    document.body.appendChild(container);

    toastComponent = new Toast(container);
  });

  afterEach(() => {
    // Restauration des timers réels après chaque test
    vi.useRealTimers();
  });

  // TEST 1 : Initialisation de la structure de base
  test('Should inject the basic toast layout hidden by default', () => {
    const toastDiv = container.querySelector('#toast') as HTMLElement;
    expect(toastDiv).not.toBeNull();
    // Le DOM est injecté dans le constructeur, mais style.display n'est pas encore touché
    expect(toastDiv.style.display).toBe('');
  });

  // TEST 2 : Affichage du message et de l'élément
  test('Should display the message and set display to block when show is called', () => {
    toastComponent.show('Produit ajouté au panier !');

    const toastDiv = container.querySelector('#toast') as HTMLElement;
    expect(toastDiv.textContent).toBe('Produit ajouté au panier !');
    expect(toastDiv.style.display).toBe('block');
  });

  // TEST 3 : Masquage automatique après la durée spécifiée
  test('Should hide the toast element after the given duration', () => {
    toastComponent.show('Vente enregistrée !', 1800);

    const toastDiv = container.querySelector('#toast') as HTMLElement;
    expect(toastDiv.style.display).toBe('block');

    // On avance le temps de 1799ms -> Le toast doit encore être visible
    vi.advanceTimersByTime(1799);
    expect(toastDiv.style.display).toBe('block');

    // On avance d'une milliseconde supplémentaire (1800ms au total) -> Il doit disparaître
    vi.advanceTimersByTime(1);
    expect(toastDiv.style.display).toBe('none');
  });

  // TEST 4 : Réinitialisation du Timer (Debounce) lors d'appels successifs
  test('Should clear previous timer and refresh duration on multiple calls', () => {
    const toastDiv = container.querySelector('#toast') as HTMLElement;

    // Premier appel
    toastComponent.show('Premier message', 1000);
    expect(toastDiv.textContent).toBe('Premier message');

    // On avance de 500ms (à mi-chemin du premier timer)
    vi.advanceTimersByTime(500);

    // Deuxième appel -> Doit écraser le premier timer et changer le texte
    toastComponent.show('Deuxième message', 1000);
    expect(toastDiv.textContent).toBe('Deuxième message');
    expect(toastDiv.style.display).toBe('block');

    // On avance de 600ms supplémentaires.
    // Si le premier timer n'avait pas été annulé, le toast aurait disparu (500 + 600 = 1100ms)
    vi.advanceTimersByTime(600);
    expect(toastDiv.style.display).toBe('block'); // Toujours visible !

    // On termine les 400ms restants du deuxième timer
    vi.advanceTimersByTime(400);
    expect(toastDiv.style.display).toBe('none'); // Disparu proprement
  });
});
