import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { initUploadForm } from './form.js';
import { initEditor } from './editor.js';
import { initFilters } from './filters.js';

initUploadForm();
initEditor();

getData()
  .then((photos) => {
    renderThumbnails(photos, openBigPicture);
    initFilters(photos, (filteredPhotos) => {
      renderThumbnails(filteredPhotos, openBigPicture);
    });
  })
  .catch(() => {
    // При необходимости здесь можно показать сообщение об ошибке загрузки
  });
