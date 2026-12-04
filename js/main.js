// js/main.js

import { renderThumbnails } from './thumbnails.js';

const DESCRIPTIONS = [
  'Закат на море',
  'Утренний кофе',
  'Прогулка по городу',
  'Мой рабочий стол',
  'Вкусный ужин',
  'Осенний парк',
  'Путешествие продолжается',
];

const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(Math.abs(min), Math.abs(max)));
  const upper = Math.floor(Math.max(Math.abs(min), Math.abs(max)));
  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(15, 200),
  comments: Array.from({ length: getRandomInteger(0, 30) }, (_, index) => ({
    id: index + 1,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: 'Отличное фото!',
    name: 'Иван',
  })),
});

const getPhotos = (count = 25) => Array.from({ length: count }, (_, index) => createPhoto(index + 1));

renderThumbnails(getPhotos());
