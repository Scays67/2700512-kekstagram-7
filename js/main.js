import { getSimilarPhotos } from './data.js';
import { renderThumbnails } from './thumbnails.js';

renderThumbnails(getSimilarPhotos());
