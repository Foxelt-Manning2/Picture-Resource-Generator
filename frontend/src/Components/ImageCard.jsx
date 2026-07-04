import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import FullImageCard from './Full_ImageCard'
import { saveToCollection, isSaved, removeFromCollection } from '../utils/cacheLogic'

const ImageCard = ({ data, query }) => {
  if (!data) return null
  
  const [active, setActive] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [toastKind, setToastKind] = useState('save');
  // Extract URL from various possible API formats
  const ImageUrl = data.image || data.images || data.url || data.src || data;
  const [saved, setSaved] = useState(false);
  const title = data.title || query || 'Inspiration'
  const description = typeof data.description === 'string'
    ? data.description.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
    : ''
  const tags = Array.isArray(data.tags) ? data.tags.slice(0, 4).map((tag) => String(tag)) : []

  useEffect(() => {
    setSaved(isSaved(ImageUrl));
  }, [ImageUrl]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <>
      <div onClick={() => setActive(ImageUrl)} className='image-tile group'> 
        {/* Pinterest-style Hover Overlay */}
        <div className='image-tile-overlay'>
          <div className='image-tile-actions'>
            <button
              onClick={async (e) => {
                e.stopPropagation();
                e.preventDefault();
                if (!ImageUrl) return;
                setSaving(true);
                try {
                  console.info('Attempting to save', ImageUrl);
                  const res = await fetch(ImageUrl);
                  if (!res.ok) throw new Error(`fetch status ${res.status}`);
                  const blob = await res.blob();
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  const parts = ImageUrl.split('/');
                  let name = parts[parts.length - 1].split('?')[0] || 'image';
                  if (!name.includes('.')) name += '.jpg';
                  a.download = name;
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                  console.info('Download triggered for', name);
                } catch (err) {
                  console.warn('Save via fetch failed, attempting direct download fallback', err);
                  // Fallback 1: try creating an <a download> pointing to the remote URL.
                  // Note: many browsers ignore `download` for cross-origin URLs, but it's a best-effort.
                  try {
                    const parts = ImageUrl.split('/');
                    let name = parts[parts.length - 1].split('?')[0] || 'image';
                    if (!name.includes('.')) name += '.jpg';
                    const a = document.createElement('a');
                    a.href = ImageUrl;
                    a.download = name;
                    a.target = '_blank';
                    a.rel = 'noopener noreferrer';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    console.info('Direct-download fallback triggered');
                  } catch (err2) {
                    console.error('Direct-download fallback failed', err2);
                    // Final fallback: open image in new tab
                    try { window.open(ImageUrl, '_blank', 'noopener,noreferrer'); } catch (err3) { console.error('Fallback open failed', err3); }
                  }
                } finally {
                  setSaving(false);
                }
              }}
              className='save-pill save-pill-active'
            >
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
          <div className='flex justify-between items-center'>
            <div
              onClick={(e) => {
                e.stopPropagation();
                // toggle saved state
                if (saved) {
                  removeFromCollection(ImageUrl);
                  setSaved(false);
                  setToastKind('remove');
                  setToast('Removed from collections');
                } else {
                  saveToCollection(ImageUrl, query || '');
                  setSaved(true);
                  setToastKind('save');
                  setToast('Saved to collections');
                }
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                removeFromCollection(ImageUrl);
                setSaved(false);
                setToastKind('remove');
                setToast('Removed from collections');
              }}
              className={`${saved ? 'icon-circle icon-circle-active' : 'icon-circle icon-circle-inactive'}`}
            >
                <svg className="w-5 h-5" fill={saved ? 'white' : 'currentColor'} viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
            </div>
          </div>
        </div>

        <img 
          src={ImageUrl} 
          alt={title} 
          className='image-tile-media aspect-3/4 sm:aspect-auto sm:h-auto'
          loading="lazy"
          onError={(e) => {
            // Graceful fallback for broken images
            e.target.src = 'https://placehold.co/400x600/333/white?text=Inspiration';
          }}
        />
      </div>

      <div className="mt-3 space-y-2 px-1 pb-1">
        <div className="text-sm font-semibold text-white line-clamp-2">{title}</div>
        {description && (
          <div className="text-xs leading-5 text-gray-400 line-clamp-3">{description}</div>
        )}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={`${ImageUrl}-${tag}`} className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-gray-300">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Full-screen Lightbox using FullImageCard component */}
      {active && (
        <FullImageCard src={active} alt={query || 'Expanded view'} onClose={() => setActive(null)} />
      )}

      {toast && createPortal(
        <div className='toast-pill toast-pill-accent animate-in fade-in slide-in-from-bottom-2 duration-200'>
          {toast}
        </div>,
        document.body
      )}
    </>
  )
}

export default ImageCard
