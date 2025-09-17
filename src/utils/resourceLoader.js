import { setSecureItem, getSecureItem } from './secureStorage';

const resources = [
  {
    key: 'crystal-ball-svg',
    url: 'https://raw.githubusercontent.com/publicdomainvectors/crystal_ball/master/crystal-ball.svg', // رابط عام مجاني (مثال، غير إذا لزم)
    type: 'image/svg+xml',
  },
  {
    key: 'magic-wand-cursor-svg',
    url: 'https://raw.githubusercontent.com/publicdomainvectors/magic-wand/master/magic-wand.svg',
    type: 'image/svg+xml',
  },
  {
    key: 'door-texture-jpg',
    url: 'https://threejs.org/examples/textures/door/color.jpg', // رابط عام من three.js (مثال)
    type: 'image/jpeg',
  },
  {
    key: 'magic-click-mp3',
    url: 'https://freesound.org/data/previews/476/476501_10199865-lq.mp3', // رابط عام من freesound (صوت mágic أساسي)
    type: 'audio/mpeg',
  },
  {
    key: 'door-glb',
    url: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Door/glTF/Door.gltf', // رابط عام (glTF، يمكن تحويله إلى glb اگر لزم)
    type: 'model/gltf-binary',
  },
];

export async function loadResources() {
  const loadedFlag = getSecureItem('resourcesLoaded');
  if (loadedFlag) return;

  try {
    for (const res of resources) {
      const response = await fetch(res.url);
      if (!response.ok) throw new Error(`Failed to load ${res.key}`);
      const blob = await response.blob();
      const base64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => resolve(reader.result);
      });
      setSecureItem(`resource_${res.key}`, base64);
    }
    setSecureItem('resourcesLoaded', true);
    console.log('Resources loaded successfully!');
  } catch (error) {
    console.error('Error loading resources:', error);
  }
}

export function getResource(key) {
  const base64 = getSecureItem(`resource_${key}`);
  return base64 || null;
}