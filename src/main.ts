import 'tek-ms-ds/dist/style.css';
import { Toast } from './toast';

const app = document.querySelector<HTMLDivElement>('#app')!;

const toast = new Toast(app);

toast.show('Ajouté au panier');

setTimeout(() => toast.show('Reçu envoyé'), 2500);
