export type Segment = {
  id: string;
  component: string;
  start: number;
  end: number;
  props: Record<string, any>;
};

export type Spec = {
  video: { width: number; height: number; fps: number; durationSeconds: number };
  style: { technique: string; palette: string[]; lighting: string; mood: string };
  scene: { type: string; subjects: string[]; camera: { angle: number; fov: number; movement: string } };
  text: { title: string; subtitle: string; cta: string };
  segments: Segment[];
};

export const defaultSpec: Spec = {
  video: { width: 1080, height: 1920, fps: 30, durationSeconds: 60 },
  style: {
    technique: 'low-poly cartoon diorama',
    palette: ['#F4E3C1', '#2F80ED', '#27AE60', '#222222', '#E86A33'],
    lighting: 'warm diffuse key light, soft shadows',
    mood: 'cálido y amigable',
  },
  scene: { type: 'ciudad', subjects: ['edificios', 'arboles', 'personaje', 'bicicleta'], camera: { angle: 55, fov: 35, movement: 'slow-dolly-forward' } },
  text: { title: 'Tu idea en 60 segundos', subtitle: 'Videos 3D generados con código', cta: 'Empieza hoy' },
  segments: [
    { id: 'hook', component: 'Title', start: 0, end: 8, props: {} },
    { id: 'problem', component: 'BulletStack', start: 8, end: 24, props: { items: ['Idea rápida', 'Sin instalar nada', 'MP4 real'] } },
    { id: 'proof', component: 'Stat', start: 24, end: 38, props: { value: '5', label: 'videos al día' } },
    { id: 'cta', component: 'EndCard', start: 38, end: 60, props: {} },
  ],
};
