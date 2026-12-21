const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, 'data', 'presets.json');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const PUBLIC_DIR = path.join(__dirname, 'public');

if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(path.dirname(DATA_FILE))) fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]', 'utf8');

app.use(express.json({ limit: '15mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));
app.use(express.static(PUBLIC_DIR));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '.png').toLowerCase();
    const base = path
      .basename(file.originalname || 'design', ext)
      .replace(/[^a-z0-9-_]/gi, '-')
      .toLowerCase()
      .slice(0, 40);
    cb(null, `${Date.now()}-${base}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif'];
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (allowed.includes(ext)) return cb(null, true);
    cb(new Error('Unsupported file format. Please upload PNG, JPG, WebP, SVG, or GIF.'));
  }
});

function readPresets() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writePresets(presets) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(presets, null, 2), 'utf8');
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `preset-${Date.now()}`;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, port: PORT, count: readPresets().length });
});

app.get('/api/presets', (_req, res) => {
  const presets = readPresets();
  res.json(presets);
});

app.post('/api/upload', upload.single('design'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  res.json({
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    size: req.file.size
  });
});

app.post('/api/presets', (req, res) => {
  const body = req.body || {};
  if (!body.title || !String(body.title).trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const presets = readPresets();
  const slug = slugify(body.slug || body.title);
  const id = `${slug}-${Date.now().toString(36)}`;

  const newPreset = {
    id,
    slug,
    title: String(body.title).trim(),
    platform: ['mobile', 'web', 'both'].includes(body.platform) ? body.platform : 'mobile',
    category: ['screens', 'components', 'charts', 'layouts'].includes(body.category)
      ? body.category
      : 'screens',
    tier: body.tier === 'pro' ? 'pro' : 'free',
    featured: Boolean(body.featured),
    heroOrder: Number(body.heroOrder) || (body.featured ? presets.filter(p => p.featured).length + 1 : 0),
    description: String(body.description || 'Custom UI preset uploaded via Admin Studio.').trim(),
    cliCommand: String(body.cliCommand || `npx presetkit@latest add ${slug}`).trim(),
    tags: Array.isArray(body.tags)
      ? body.tags
      : String(body.tags || '')
          .split(',')
          .map(t => t.trim())
          .filter(Boolean),
    imageUrl: String(body.imageUrl || '').trim(),
    previewType: body.htmlCode && String(body.htmlCode).trim() && !body.imageUrl ? 'html' : body.imageUrl ? 'image' : 'html',
    customHtml: String(body.htmlCode || '').trim(),
    code: {
      reactNative: String(body.reactNativeCode || '').trim(),
      react: String(body.reactCode || '').trim(),
      html: String(body.htmlCode || '').trim()
    },
    createdAt: new Date().toISOString()
  };

  presets.unshift(newPreset);
  writePresets(presets);
  res.status(201).json(newPreset);
});

app.put('/api/presets/:id', (req, res) => {
  const { id } = req.params;
  const presets = readPresets();
  const idx = presets.findIndex(p => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Preset not found' });

  const current = presets[idx];
  const body = req.body || {};
  const updated = {
    ...current,
    title: body.title !== undefined ? String(body.title).trim() : current.title,
    slug: body.slug !== undefined ? slugify(body.slug) : current.slug,
    platform: ['mobile', 'web', 'both'].includes(body.platform) ? body.platform : current.platform,
    category: ['screens', 'components', 'charts', 'layouts'].includes(body.category)
      ? body.category
      : current.category,
    tier: body.tier === 'pro' ? 'pro' : body.tier === 'free' ? 'free' : current.tier,
    featured: body.featured !== undefined ? Boolean(body.featured) : current.featured,
    description: body.description !== undefined ? String(body.description).trim() : current.description,
    cliCommand: body.cliCommand !== undefined ? String(body.cliCommand).trim() : current.cliCommand,
    tags:
      body.tags !== undefined
        ? Array.isArray(body.tags)
          ? body.tags
          : String(body.tags)
              .split(',')
              .map(t => t.trim())
              .filter(Boolean)
        : current.tags,
    imageUrl: body.imageUrl !== undefined ? String(body.imageUrl).trim() : current.imageUrl,
    customHtml: body.htmlCode !== undefined ? String(body.htmlCode).trim() : current.customHtml,
    code: {
      ...(current.code || {}),
      ...(body.reactNativeCode !== undefined ? { reactNative: String(body.reactNativeCode) } : {}),
      ...(body.reactCode !== undefined ? { react: String(body.reactCode) } : {}),
      ...(body.htmlCode !== undefined ? { html: String(body.htmlCode) } : {})
    }
  };

  if (body.imageUrl) {
    updated.previewType = 'image';
  } else if (updated.customHtml && updated.previewType !== 'builtin') {
    updated.previewType = 'html';
  }

  presets[idx] = updated;
  writePresets(presets);
  res.json(updated);
});

app.delete('/api/presets/:id', (req, res) => {
  const { id } = req.params;
  const presets = readPresets();
  const target = presets.find(p => p.id === id);
  if (!target) return res.status(404).json({ error: 'Preset not found' });

  const filtered = presets.filter(p => p.id !== id);
  writePresets(filtered);
  res.json({ deleted: true, id });
});

app.use((err, _req, res, _next) => {
  res.status(400).json({ error: err.message || 'Request failed' });
});

app.use((_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`PresetKit server running at http://localhost:${PORT}`);
});
