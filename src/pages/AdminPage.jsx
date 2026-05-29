import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGallery, BASE_PHOTOS } from '../hooks/useGallery'

const ADMIN_PASSWORD = 'ggwt@admin2024'

export default function AdminPage() {
  const [authed, setAuthed]           = useState(false)
  const [password, setPassword]       = useState('')
  const [pwError, setPwError]         = useState('')
  const [tab, setTab]                 = useState('add')
  const [mode, setMode]               = useState('url')  // 'url' | 'file'
  const [urlInput, setUrlInput]       = useState('')
  const [caption, setCaption]         = useState('')
  const [uploadPreview, setUploadPreview] = useState(null)
  const [status, setStatus]           = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const fileRef = useRef(null)
  const { photos, extra, addPhoto, removePhoto } = useGallery()

  const flash = (msg) => { setStatus(msg); setTimeout(() => setStatus(''), 3000) }

  const login = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true)
      setPwError('')
    } else {
      setPwError('Incorrect password')
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 3 * 1024 * 1024) {
      flash('File too large (max 3MB). Compress the image or use a URL.')
      return
    }
    const reader = new FileReader()
    reader.onload = (ev) => setUploadPreview(ev.target.result)
    reader.readAsDataURL(file)
  }

  const submitUrl = () => {
    const src = urlInput.trim()
    if (!src) return
    addPhoto(src, caption)
    setUrlInput('')
    setCaption('')
    flash('Photo added to gallery!')
  }

  const submitUpload = () => {
    if (!uploadPreview) return
    addPhoto(uploadPreview, caption)
    setUploadPreview(null)
    setCaption('')
    if (fileRef.current) fileRef.current.value = ''
    flash('Photo uploaded to gallery!')
  }

  const confirmDelete = (src) => {
    removePhoto(src)
    setDeleteTarget(null)
    flash('Photo removed.')
  }

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#07060F' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[360px] p-8 border border-cream/10"
          style={{ background: '#0D0B1A' }}
        >
          <div className="text-center mb-8">
            <img src="/images/ggwt_logo.png" alt="GGWT" className="w-10 h-10 object-contain mx-auto mb-4 opacity-60" />
            <div className="font-mont text-[9px] tracking-[5px] text-cream/30 uppercase mb-2">Gallery Admin</div>
            <h1 className="font-cinzel font-bold text-2xl" style={{ color: '#c49a1e' }}>GGWT</h1>
          </div>

          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setPwError('') }}
            onKeyDown={e => e.key === 'Enter' && login()}
            placeholder="Admin password"
            className="w-full bg-transparent border px-4 py-3 font-mont text-[12px] text-cream placeholder-cream/20 focus:outline-none transition-colors duration-200 mb-1"
            style={{ borderColor: pwError ? 'rgba(248,113,113,0.4)' : 'rgba(255,255,240,0.12)' }}
          />
          {pwError && (
            <p className="font-mont text-[10px] text-red-400/70 mb-1 pl-1">{pwError}</p>
          )}

          <button
            onClick={login}
            className="w-full mt-5 py-3 font-mont text-[10px] tracking-[4px] uppercase font-semibold transition-opacity hover:opacity-85"
            style={{ background: 'linear-gradient(135deg, #c49a1e 0%, #e8c84a 50%, #c49a1e 100%)', color: '#07060F' }}
          >
            Enter
          </button>

          <a
            href="/"
            className="block text-center mt-6 font-mont text-[9px] tracking-[2px] text-cream/20 uppercase hover:text-cream/50 transition-colors duration-200"
          >
            ← Back to site
          </a>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#07060F', color: '#fffff0' }}>

      {/* Top bar */}
      <div className="sticky top-0 z-50 border-b border-cream/8 px-6 md:px-10 py-4 flex items-center justify-between" style={{ background: '#07060F' }}>
        <div className="flex items-center gap-4">
          <img src="/images/ggwt_logo.png" alt="GGWT" className="w-7 h-7 object-contain opacity-70" />
          <div>
            <span className="font-mont text-[8px] tracking-[4px] text-cream/30 uppercase block">Admin</span>
            <span className="font-cinzel font-bold text-base text-cream">Gallery Manager</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <span className="font-mont text-[9px] tracking-[2px] text-cream/30">
            {photos.length} total · {extra.length} admin-added
          </span>
          <a
            href="/"
            className="font-mont text-[9px] tracking-[3px] text-cream/40 uppercase hover:text-cream/70 transition-colors duration-200"
          >
            ← View Site
          </a>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 md:px-10 py-10">

        {/* Tabs */}
        <div className="flex gap-8 border-b border-cream/8 mb-10">
          {[['add', 'Add Photos'], ['manage', 'Manage Gallery']].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className="pb-3 font-mont text-[10px] tracking-[3px] uppercase transition-all duration-200 border-b-2"
              style={{
                color: tab === key ? '#c49a1e' : 'rgba(255,255,240,0.3)',
                borderBottomColor: tab === key ? '#c49a1e' : 'transparent',
                marginBottom: '-1px',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ── ADD TAB ── */}
        <AnimatePresence mode="wait">
          {tab === 'add' && (
            <motion.div key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">

              {/* Mode toggle */}
              <div className="flex gap-0 border border-cream/10 self-start inline-flex w-fit">
                {[['url', 'Image URL'], ['file', 'Upload File']].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => { setMode(key); setUploadPreview(null); setUrlInput('') }}
                    className="px-5 py-2.5 font-mont text-[9px] tracking-[3px] uppercase transition-all duration-200"
                    style={{
                      background: mode === key ? 'rgba(196,154,30,0.12)' : 'transparent',
                      color: mode === key ? '#c49a1e' : 'rgba(255,255,240,0.35)',
                      borderRight: key === 'url' ? '1px solid rgba(255,255,240,0.08)' : 'none',
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* URL mode */}
              {mode === 'url' && (
                <div className="p-6 border border-cream/8" style={{ background: '#0D0B1A' }}>
                  <h2 className="font-cinzel font-bold text-lg text-cream mb-1">Add by URL</h2>
                  <p className="font-mont text-[10px] text-cream/30 mb-5 leading-relaxed">
                    Paste a direct image link. Works with Google Drive (set to "Anyone with link"), Dropbox, Imgur, etc.
                  </p>
                  <div className="space-y-3">
                    <input
                      type="url"
                      value={urlInput}
                      onChange={e => setUrlInput(e.target.value)}
                      placeholder="https://drive.google.com/uc?id=..."
                      className="w-full bg-transparent border border-cream/10 px-4 py-3 font-mont text-[12px] text-cream placeholder-cream/18 focus:outline-none focus:border-cream/25 transition-colors duration-200"
                    />
                    <input
                      type="text"
                      value={caption}
                      onChange={e => setCaption(e.target.value)}
                      placeholder="Caption (optional)"
                      className="w-full bg-transparent border border-cream/10 px-4 py-3 font-mont text-[12px] text-cream placeholder-cream/18 focus:outline-none focus:border-cream/25 transition-colors duration-200"
                    />
                  </div>

                  {urlInput && (
                    <div className="mt-4 mb-4">
                      <p className="font-mont text-[9px] tracking-[2px] text-cream/25 uppercase mb-2">Preview</p>
                      <img
                        src={urlInput}
                        alt="Preview"
                        className="w-48 h-32 object-cover border border-cream/8"
                        onError={e => { e.target.style.display = 'none' }}
                      />
                    </div>
                  )}

                  <button
                    onClick={submitUrl}
                    disabled={!urlInput.trim()}
                    className="mt-4 px-7 py-2.5 font-mont text-[10px] tracking-[3px] uppercase font-semibold transition-opacity"
                    style={{
                      background: urlInput.trim()
                        ? 'linear-gradient(135deg, #c49a1e 0%, #e8c84a 50%, #c49a1e 100%)'
                        : 'rgba(255,255,240,0.06)',
                      color: urlInput.trim() ? '#07060F' : 'rgba(255,255,240,0.2)',
                      cursor: urlInput.trim() ? 'pointer' : 'not-allowed',
                    }}
                  >
                    Add to Gallery
                  </button>
                </div>
              )}

              {/* File upload mode */}
              {mode === 'file' && (
                <div className="p-6 border border-cream/8" style={{ background: '#0D0B1A' }}>
                  <h2 className="font-cinzel font-bold text-lg text-cream mb-1">Upload Photo</h2>
                  <p className="font-mont text-[10px] text-cream/30 mb-5 leading-relaxed">
                    Max 3MB per image. For larger files, compress first or use a URL.
                  </p>

                  <input ref={fileRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

                  {!uploadPreview ? (
                    <button
                      onClick={() => fileRef.current?.click()}
                      className="w-full border-2 border-dashed border-cream/12 py-12 text-center hover:border-cream/25 hover:bg-cream/[0.02] transition-all duration-300 group"
                    >
                      <div className="font-mont text-[10px] tracking-[4px] text-cream/30 uppercase group-hover:text-cream/50 transition-colors duration-200">
                        Click to choose image
                      </div>
                      <div className="font-mont text-[9px] text-cream/15 mt-1">JPG, PNG, WebP up to 3MB</div>
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <img src={uploadPreview} alt="Preview" className="w-full max-h-64 object-contain border border-cream/8" />
                      <input
                        type="text"
                        value={caption}
                        onChange={e => setCaption(e.target.value)}
                        placeholder="Caption (optional)"
                        className="w-full bg-transparent border border-cream/10 px-4 py-3 font-mont text-[12px] text-cream placeholder-cream/18 focus:outline-none focus:border-cream/25 transition-colors duration-200"
                      />
                      <div className="flex gap-3">
                        <button
                          onClick={submitUpload}
                          className="px-7 py-2.5 font-mont text-[10px] tracking-[3px] uppercase font-semibold"
                          style={{ background: 'linear-gradient(135deg, #c49a1e 0%, #e8c84a 50%, #c49a1e 100%)', color: '#07060F' }}
                        >
                          Upload to Gallery
                        </button>
                        <button
                          onClick={() => { setUploadPreview(null); if (fileRef.current) fileRef.current.value = '' }}
                          className="px-5 py-2.5 font-mont text-[10px] tracking-[3px] uppercase text-cream/35 border border-cream/10 hover:text-cream/60 hover:border-cream/20 transition-all duration-200"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Status flash */}
              <AnimatePresence>
                {status && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="font-mont text-[11px] tracking-[2px]"
                    style={{ color: status.includes('large') || status.includes('removed') ? '#f87171' : '#86efac' }}
                  >
                    {status.includes('large') ? '⚠ ' : '✓ '}{status}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── MANAGE TAB ── */}
          {tab === 'manage' && (
            <motion.div key="manage" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {photos.length === 0 ? (
                <p className="font-mont text-[11px] text-cream/25 text-center py-16">No photos yet.</p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-[3px]">
                  {photos.map((p, i) => (
                    <div key={i} className="relative group aspect-[4/3] overflow-hidden bg-cream/5">
                      <img
                        src={p.src}
                        alt={p.caption || 'Gallery'}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/0 group-hover:bg-black/65 transition-all duration-300">
                        {p.addedByAdmin ? (
                          <button
                            onClick={() => setDeleteTarget(p.src)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-4 py-2 font-mont text-[9px] tracking-[2px] uppercase border border-red-400/50 text-red-400 hover:bg-red-400/15"
                          >
                            Remove
                          </button>
                        ) : (
                          <span className="opacity-0 group-hover:opacity-80 font-mont text-[8px] tracking-[3px] text-cream/40 uppercase">
                            Original
                          </span>
                        )}
                        {p.caption && (
                          <span className="opacity-0 group-hover:opacity-100 absolute bottom-2 left-0 right-0 text-center font-mont text-[8px] tracking-[2px] text-cream/60 uppercase px-2 truncate">
                            {p.caption}
                          </span>
                        )}
                      </div>
                      {p.addedByAdmin && (
                        <div className="absolute top-2 right-2 px-2 py-0.5 font-mont text-[7px] tracking-[2px] uppercase" style={{ background: 'rgba(196,154,30,0.8)', color: '#07060F' }}>
                          Admin
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {extra.length === 0 && photos.length > 0 && (
                <p className="font-mont text-[10px] text-cream/25 text-center mt-6">
                  No admin-added photos yet — originals cannot be removed here.
                </p>
              )}

              <AnimatePresence>
                {status && (
                  <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="font-mont text-[11px] tracking-[2px] mt-6"
                    style={{ color: '#86efac' }}
                  >
                    ✓ {status}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
            style={{ background: 'rgba(7,6,15,0.92)', backdropFilter: 'blur(12px)' }}
            onClick={() => setDeleteTarget(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-sm p-8 border border-cream/10 text-center"
              style={{ background: '#0D0B1A' }}
              onClick={e => e.stopPropagation()}
            >
              <p className="font-cinzel font-bold text-cream text-lg mb-2">Remove Photo?</p>
              <p className="font-mont text-[10px] text-cream/35 mb-6">This will remove the photo from the gallery permanently.</p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => confirmDelete(deleteTarget)}
                  className="px-6 py-2.5 font-mont text-[9px] tracking-[3px] uppercase border border-red-400/50 text-red-400 hover:bg-red-400/12 transition-all duration-200"
                >
                  Remove
                </button>
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="px-6 py-2.5 font-mont text-[9px] tracking-[3px] uppercase border border-cream/12 text-cream/40 hover:text-cream/70 hover:border-cream/25 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
