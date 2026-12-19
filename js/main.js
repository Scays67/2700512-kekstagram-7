// js/main.js

import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { initUploadForm } from './form.js';
import { initEditor } from './editor.js';
import { showLoadErrorMessage } from './message.js';

initUploadForm();
initEditor();

getData()
  .then((photos) => {
    renderThumbnails(photos, openBigPicture);
  })
  .catch((error) => {
    showLoadErrorMessage(error.message);
  });
