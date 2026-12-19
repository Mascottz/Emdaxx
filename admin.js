(() => {
  const SUPABASE_URL = window.EMDAX_SUPABASE_URL;
  const SUPABASE_KEY = window.EMDAX_SUPABASE_ANON_KEY;
  const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

  const $ = (id) => document.getElementById(id);
  const loginView = $('login-view');
  const dashboardView = $('dashboard-view');
  const loginForm = $('login-form');
  const loginError = $('login-error');
  const loginSubmit = $('login-submit');
  const logoutBtn = $('logout-btn');
  const adminUser = $('admin-user');

  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function slugify(s) {
    return String(s || '').toLowerCase().trim()
      .replace(/['"]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
  }
  function fmtDate(iso) {
    if (!iso) return '';
    try { return new Date(iso).toLocaleDateString(undefined, {year:'numeric',month:'short',day:'numeric'}); }
    catch { return iso; }
  }
  function setStatus(el, msg, type) {
    el.textContent = msg || '';
    el.className = 'admin-status' + (type ? ' ' + type : '');
  }

  // --- Shared image helpers (used by the listing and blog cover pickers) ---
  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(objectUrl); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error('That file could not be read as an image.')); };
      img.src = objectUrl;
    });
  }

  function resizeImage(img, maxWidth, quality) {
    const naturalW = img.naturalWidth || img.width;
    const naturalH = img.naturalHeight || img.height;
    if (!naturalW || !naturalH) throw new Error('That image has no readable dimensions.');
    const scale = Math.min(1, maxWidth / naturalW);
    const width = Math.max(1, Math.round(naturalW * scale));
    const height = Math.max(1, Math.round(naturalH * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    let dataUrl = '';
    try { dataUrl = canvas.toDataURL('image/webp', quality); } catch { /* older browsers */ }
    if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/jpeg', quality);
    return dataUrl;
  }

  function dataUrlToBlob(dataUrl) {
    const [head, body] = dataUrl.split(',');
    const type = (head.match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
    const binary = atob(body);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type });
  }

  function storagePublicUrl(path) {
    return SUPABASE_URL.replace(/\/+$/, '') + '/storage/v1/object/public/images/' + path;
  }

  // Reads the chosen file, resizes it, and stores it — in the Supabase "images"
  // bucket when possible, otherwise embedded with the entry itself.
  async function storeImageFile(file, nameValue, withSmall) {
    if (!file) return null;
    if (!file.type || !file.type.startsWith('image/')) throw new Error('Please choose an image file (JPG, PNG or WebP).');
    const img = await loadImageFile(file);
    const mainDataUrl = resizeImage(img, 1280, 0.82);
    const ext = mainDataUrl.startsWith('data:image/webp') ? 'webp' : 'jpg';
    const base = (slugify(nameValue) || 'image') + '-' + Date.now();
    let mainUrl = '';
    let smallUrl = '';
    let uploaded = false;
    try {
      const mainBlob = dataUrlToBlob(mainDataUrl);
      const { error } = await sb.storage.from('images').upload(base + '.' + ext, mainBlob, { contentType: mainBlob.type, upsert: false });
      if (error) throw error;
      const publicUrl = storagePublicUrl(base + '.' + ext);
      const check = await fetch(publicUrl, { method: 'GET' });
      if (!check.ok) throw new Error('Uploaded image is not publicly reachable.');
      mainUrl = publicUrl;
      uploaded = true;
      if (withSmall) {
        try {
          const smallDataUrl = resizeImage(img, 640, 0.8);
          const smallBlob = dataUrlToBlob(smallDataUrl);
          const { error: smallErr } = await sb.storage.from('images').upload(base + '-small.' + ext, smallBlob, { contentType: smallBlob.type, upsert: false });
          if (!smallErr) smallUrl = storagePublicUrl(base + '-small.' + ext);
        } catch { /* small image is optional */ }
      }
    } catch {
      // Storage unavailable or not public — keep the compressed image with the entry itself.
      try { await sb.storage.from('images').remove([base + '.' + ext, base + '-small.' + ext]); } catch { /* best effort cleanup */ }
      mainUrl = mainDataUrl;
      smallUrl = '';
    }
    return { uploaded, mainUrl, smallUrl };
  }

  // --- Auth ---
  async function showAuthed(user) {
    loginView.hidden = true;
    dashboardView.hidden = false;
    logoutBtn.hidden = false;
    adminUser.textContent = user.email || '';
    await Promise.all([loadPosts(), loadInventory()]);
  }
  function showLogin() {
    loginView.hidden = false;
    dashboardView.hidden = true;
    logoutBtn.hidden = true;
    adminUser.textContent = '';
  }

  async function initAuth() {
    const { data: { session } } = await sb.auth.getSession();
    if (session?.user) await showAuthed(session.user);
    else showLogin();
    sb.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) await showAuthed(session.user);
      else showLogin();
    });
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.textContent = '';
    loginSubmit.disabled = true;
    loginSubmit.textContent = 'Signing in…';
    const email = $('login-email').value.trim();
    const password = $('login-password').value;
    const { error } = await sb.auth.signInWithPassword({ email, password });
    loginSubmit.disabled = false;
    loginSubmit.innerHTML = 'Sign in <span>↗</span>';
    if (error) { loginError.textContent = error.message; return; }
    loginForm.reset();
  });

  logoutBtn.addEventListener('click', async () => { await sb.auth.signOut(); });

  // --- Tabs ---
  document.querySelectorAll('.admin-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab').forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
      document.querySelectorAll('.admin-tabpanel').forEach(p => p.hidden = true);
      btn.classList.add('active');
      btn.setAttribute('aria-selected','true');
      const panel = document.getElementById('tab-' + btn.dataset.tab);
      if (panel) panel.hidden = false;
    });
  });

  // --- Blog posts ---
  const postsList = $('posts-list');
  const postFormWrap = $('post-form-wrap');
  const postForm = $('post-form');
  const postFormTitle = $('post-form-title');
  const postFormStatus = $('post-form-status');

  function openPostForm(post) {
    postForm.reset();
    setStatus(postFormStatus, '');
    setStatus(postCoverStatus, '');
    postCoverFile.value = '';
    $('post-id').value = post?.id || '';
    $('post-title').value = post?.title || '';
    $('post-slug').value = post?.slug || '';
    $('post-category').value = post?.category || '';
    $('post-cover').value = post?.cover_image || '';
    $('post-summary').value = post?.summary || '';
    $('post-body').value = post?.body_html || '';
    $('post-published').checked = post ? !!post.published : true;
    refreshPostCoverPreview();
    postFormTitle.textContent = post ? 'Edit post' : 'New post';
    postFormWrap.hidden = false;
    postFormWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function closePostForm() { postFormWrap.hidden = true; postForm.reset(); postCoverFile.value = ''; setStatus(postFormStatus,''); setStatus(postCoverStatus,''); refreshPostCoverPreview(); }

  $('new-post-btn').addEventListener('click', () => openPostForm(null));
  $('post-cancel-btn').addEventListener('click', closePostForm);
  $('post-title').addEventListener('input', (e) => {
    if (!$('post-id').value) $('post-slug').value = slugify(e.target.value);
  });

  // --- Blog cover image picker (choose a file from your computer) ---
  const postCoverFile = $('post-cover-file');
  const postCoverPreview = $('post-cover-preview');
  const postCoverPreviewImg = $('post-cover-preview-img');
  const postCoverStatus = $('post-cover-status');

  function refreshPostCoverPreview() {
    const url = $('post-cover').value.trim();
    if (url) {
      postCoverPreviewImg.src = url;
      postCoverPreview.hidden = false;
    } else {
      postCoverPreviewImg.removeAttribute('src');
      postCoverPreview.hidden = true;
    }
  }
  postCoverPreviewImg.addEventListener('error', () => {
    if (postCoverPreviewImg.getAttribute('src')) postCoverPreview.hidden = true;
  });

  async function processPickedCover(file) {
    if (!file) return;
    const chooseBtn = $('post-cover-choose');
    chooseBtn.disabled = true;
    setStatus(postCoverStatus, 'Preparing image…');
    try {
      const res = await storeImageFile(file, $('post-title').value, false);
      if (!res) return;
      $('post-cover').value = res.mainUrl;
      refreshPostCoverPreview();
      setStatus(postCoverStatus, res.uploaded
        ? 'Image uploaded. Save the post to keep it.'
        : 'Image ready (stored with the post). Save the post to keep it.', 'ok');
    } catch (err) {
      setStatus(postCoverStatus, (err && err.message) || 'Could not add that image.', 'err');
    } finally {
      chooseBtn.disabled = false;
      postCoverFile.value = '';
    }
  }

  $('post-cover-choose').addEventListener('click', () => postCoverFile.click());
  postCoverFile.addEventListener('change', (e) => processPickedCover(e.target.files && e.target.files[0]));
  $('post-cover').addEventListener('input', refreshPostCoverPreview);
  $('post-cover-clear').addEventListener('click', () => {
    postCoverFile.value = '';
    $('post-cover').value = '';
    setStatus(postCoverStatus, '');
    refreshPostCoverPreview();
  });

  async function loadPosts() {
    postsList.innerHTML = '<div class="admin-empty">Loading posts…</div>';
    const { data, error } = await sb.from('blog_posts').select('*').order('created_at', { ascending: false });
    if (error) { postsList.innerHTML = `<div class="admin-empty">Error loading posts: ${esc(error.message)}</div>`; return; }
    if (!data.length) { postsList.innerHTML = '<div class="admin-empty">No blog posts yet. Create your first post.</div>'; return; }
    postsList.innerHTML = data.map(p => `
      <article class="admin-item">
        <div>
          <h3>${esc(p.title)} <span class="admin-badge ${p.published ? 'pub':'draft'}">${p.published ? 'Published':'Draft'}</span></h3>
          <div class="admin-item-meta">
            <span>${esc(p.category || 'Uncategorized')}</span>
            <span>${esc(p.slug)}</span>
            <span>${fmtDate(p.created_at)}</span>
          </div>
          <div class="admin-item-meta" style="margin-top:6px">${esc((p.summary||'').slice(0,160))}${(p.summary||'').length>160?'…':''}</div>
        </div>
        <div class="admin-actions">
          <button type="button" data-edit-post="${esc(p.id)}">Edit</button>
          <button type="button" class="danger" data-delete-post="${esc(p.id)}">Delete</button>
        </div>
      </article>`).join('');
    postsList.querySelectorAll('[data-edit-post]').forEach(btn => btn.addEventListener('click', () => {
      const post = data.find(x => x.id === btn.dataset.editPost);
      if (post) openPostForm(post);
    }));
    postsList.querySelectorAll('[data-delete-post]').forEach(btn => btn.addEventListener('click', () => deletePost(btn.dataset.deletePost)));
  }

  postForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus(postFormStatus, 'Saving…');
    const id = $('post-id').value.trim();
    const payload = {
      title: $('post-title').value.trim(),
      slug: slugify($('post-slug').value.trim() || $('post-title').value),
      category: $('post-category').value.trim(),
      cover_image: $('post-cover').value.trim(),
      summary: $('post-summary').value.trim(),
      body_html: $('post-body').value.trim(),
      published: $('post-published').checked
    };
    if (!payload.title || !payload.slug) { setStatus(postFormStatus, 'Title and slug are required.', 'err'); return; }
    let error;
    if (id) {
      ({ error } = await sb.from('blog_posts').update(payload).eq('id', id));
    } else {
      ({ error } = await sb.from('blog_posts').insert(payload));
    }
    if (error) { setStatus(postFormStatus, error.message, 'err'); return; }
    setStatus(postFormStatus, 'Saved.', 'ok');
    await loadPosts();
    setTimeout(closePostForm, 600);
  });

  async function deletePost(id) {
    if (!confirm('Delete this blog post? This cannot be undone.')) return;
    const { error } = await sb.from('blog_posts').delete().eq('id', id);
    if (error) { alert('Delete failed: ' + error.message); return; }
    await loadPosts();
  }

  // --- Inventory ---
  const inventoryList = $('inventory-list');
  const itemFormWrap = $('item-form-wrap');
  const itemForm = $('item-form');
  const itemFormTitle = $('item-form-title');
  const itemFormStatus = $('item-form-status');

  // --- Listing image picker (choose a file from your computer) ---
  const itemImageFile = $('item-image-file');
  const itemImagePreview = $('item-image-preview');
  const itemImagePreviewImg = $('item-image-preview-img');
  const itemImageStatus = $('item-image-status');

  function refreshItemImagePreview() {
    const url = $('item-image').value.trim();
    if (url) {
      itemImagePreviewImg.src = url;
      itemImagePreview.hidden = false;
    } else {
      itemImagePreviewImg.removeAttribute('src');
      itemImagePreview.hidden = true;
    }
  }
  itemImagePreviewImg.addEventListener('error', () => {
    if (itemImagePreviewImg.getAttribute('src')) itemImagePreview.hidden = true;
  });

  async function processPickedImage(file) {
    if (!file) return;
    const chooseBtn = $('item-image-choose');
    chooseBtn.disabled = true;
    setStatus(itemImageStatus, 'Preparing image…');
    try {
      const res = await storeImageFile(file, $('item-name').value, true);
      if (!res) return;
      $('item-image').value = res.mainUrl;
      $('item-small-image').value = res.smallUrl;
      refreshItemImagePreview();
      setStatus(itemImageStatus, res.uploaded
        ? 'Image uploaded. Save the listing to keep it.'
        : 'Image ready (stored with the listing). Save the listing to keep it.', 'ok');
    } catch (err) {
      setStatus(itemImageStatus, (err && err.message) || 'Could not add that image.', 'err');
    } finally {
      chooseBtn.disabled = false;
      itemImageFile.value = '';
    }
  }

  $('item-image-choose').addEventListener('click', () => itemImageFile.click());
  itemImageFile.addEventListener('change', (e) => processPickedImage(e.target.files && e.target.files[0]));
  $('item-image').addEventListener('input', refreshItemImagePreview);
  $('item-image-clear').addEventListener('click', () => {
    itemImageFile.value = '';
    $('item-image').value = '';
    $('item-small-image').value = '';
    setStatus(itemImageStatus, '');
    refreshItemImagePreview();
  });

  function openItemForm(item) {
    itemForm.reset();
    setStatus(itemFormStatus, '');
    setStatus(itemImageStatus, '');
    itemImageFile.value = '';
    $('item-id').value = item?.id || '';
    $('item-name').value = item?.name || '';
    $('item-brand').value = item?.brand || '';
    $('item-condition').value = item?.condition || '';
    $('item-price').value = item?.price || '';
    $('item-image').value = item?.image_url || '';
    $('item-small-image').value = item?.small_image_url || '';
    $('item-alt').value = item?.alt || '';
    $('item-sort').value = item?.sort_order ?? 0;
    $('item-specs').value = Array.isArray(item?.specs) ? item.specs.join('\n') : '';
    $('item-whatsapp').value = item?.whatsapp_text || '';
    $('item-published').checked = item ? !!item.published : true;
    refreshItemImagePreview();
    itemFormTitle.textContent = item ? 'Edit listing' : 'New listing';
    itemFormWrap.hidden = false;
    itemFormWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function closeItemForm() { itemFormWrap.hidden = true; itemForm.reset(); itemImageFile.value = ''; setStatus(itemFormStatus,''); setStatus(itemImageStatus,''); refreshItemImagePreview(); }

  $('new-item-btn').addEventListener('click', () => openItemForm(null));
  $('item-cancel-btn').addEventListener('click', closeItemForm);

  async function loadInventory() {
    inventoryList.innerHTML = '<div class="admin-empty">Loading inventory…</div>';
    const { data, error } = await sb.from('inventory').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: false });
    if (error) { inventoryList.innerHTML = `<div class="admin-empty">Error loading inventory: ${esc(error.message)}</div>`; return; }
    if (!data.length) { inventoryList.innerHTML = '<div class="admin-empty">No inventory listings yet. Add your first laptop.</div>'; return; }
    inventoryList.innerHTML = data.map(item => {
      const specs = Array.isArray(item.specs) ? item.specs : [];
      return `
      <article class="admin-item">
        <div>
          <h3>${esc(item.name)} <span class="admin-badge ${item.published ? 'pub':'draft'}">${item.published ? 'Published':'Draft'}</span></h3>
          <div class="admin-item-meta">
            <span>${esc(item.brand || '')}</span>
            <span>${esc(item.condition || '')}</span>
            <span>${esc(item.price || '')}</span>
            <span>Sort: ${esc(item.sort_order ?? 0)}</span>
          </div>
          <div class="admin-item-meta" style="margin-top:6px">${esc(specs.join(' • '))}</div>
        </div>
        <div class="admin-actions">
          <button type="button" data-edit-item="${esc(item.id)}">Edit</button>
          <button type="button" class="danger" data-delete-item="${esc(item.id)}">Delete</button>
        </div>
      </article>`;
    }).join('');
    inventoryList.querySelectorAll('[data-edit-item]').forEach(btn => btn.addEventListener('click', () => {
      const item = data.find(x => x.id === btn.dataset.editItem);
      if (item) openItemForm(item);
    }));
    inventoryList.querySelectorAll('[data-delete-item]').forEach(btn => btn.addEventListener('click', () => deleteItem(btn.dataset.deleteItem)));
  }

  itemForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus(itemFormStatus, 'Saving…');
    const id = $('item-id').value.trim();
    const specs = $('item-specs').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const name = $('item-name').value.trim();
    const price = $('item-price').value.trim();
    const payload = {
      name,
      brand: $('item-brand').value.trim(),
      condition: $('item-condition').value.trim(),
      price,
      image_url: $('item-image').value.trim(),
      small_image_url: $('item-small-image').value.trim(),
      alt: $('item-alt').value.trim(),
      sort_order: parseInt($('item-sort').value || '0', 10) || 0,
      specs,
      whatsapp_text: $('item-whatsapp').value.trim() || `Hello Emdax, I am interested in the ${name} listed for ${price}. Is it available?`,
      published: $('item-published').checked
    };
    if (!payload.name) { setStatus(itemFormStatus, 'Name is required.', 'err'); return; }
    let error;
    if (id) {
      ({ error } = await sb.from('inventory').update(payload).eq('id', id));
    } else {
      ({ error } = await sb.from('inventory').insert(payload));
    }
    if (error) { setStatus(itemFormStatus, error.message, 'err'); return; }
    setStatus(itemFormStatus, 'Saved.', 'ok');
    await loadInventory();
    setTimeout(closeItemForm, 600);
  });

  async function deleteItem(id) {
    if (!confirm('Delete this inventory listing? This cannot be undone.')) return;
    const { error } = await sb.from('inventory').delete().eq('id', id);
    if (error) { alert('Delete failed: ' + error.message); return; }
    await loadInventory();
  }

  initAuth();
})();
