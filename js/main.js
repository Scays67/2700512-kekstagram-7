// js/main.js

import { getSimilarPhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';

const photos = getSimilarPhotos();
renderThumbnails(photos, openBigPicture);
