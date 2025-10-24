"use client";
import { useState, useEffect } from "react";
import { useParams } from 'next/navigation';
import RichTextEditor from "../../../component/rich-text-editor";

export default function TextEditorPage() {
  const [content, setContent] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [filename, setFilename] = useState("");
  const [filenameError, setFilenameError] = useState("");
  const treeId = useParams().treeId;
  
  useEffect(() => {
    const text = plainText(content);
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  }, [content]);

  async function handleSave() {
    // Validate filename
    if (!filename || filename.trim().length === 0) {
      setFilenameError("Inserisci un nome file prima di salvare.");
      return;
    }

    setFilenameError("");
    setSaving(true);
    try {
      console.log("Saving file", { filename, content, treeId });
      const res = await fetch("/api/files", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filename, content, treeId }),
      });
      if (res.ok) {
        setSaved(true);
        // auto-hide success after 3s
        setTimeout(() => setSaved(false), 3000);
      }
    } finally {
      setSaving(false);
    }
  }

  const plainText = (html: string) => {
    if (typeof document === 'undefined') return ''; // Server-side check
    const tmp = document.createElement('div');
    tmp.innerHTML = html || '';
    return tmp.innerText || '';
  };

  return (
    <div className="text-editor-container">
      <h1 className="text-2xl mb-4">📝 Editor di testo (WYSIWYG)</h1>
      <RichTextEditor value={content} onChange={(html) => setContent(html)} />
      <div style={{ marginTop: 12, display: 'flex', gap: 12, alignItems: 'flex-start', width: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <label htmlFor="filename" style={{ fontSize: 13, color: '#444' }}>Nome file</label>
          <input
            id="filename"
            value={filename}
            onChange={(e) => setFilename(e.target.value)}
            placeholder="es. documento.txt"
            className="px-3 py-2 border rounded"
            style={{ minWidth: 220 }}
          />
          {filenameError && <span style={{ color: 'crimson', fontSize: 12 }}>{filenameError}</span>}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
          <button
            className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-md"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? 'Saving…' : 'Salva'}
          </button>

          {saved && (
            <p className="mt-2 text-green-400">File salvato con successo ✅ {filename ? `(${filename})` : ''}</p>
          )}

          <div style={{ marginLeft: 8, color: '#999' }}>Parole: {wordCount}</div>
        </div>
      </div>
    </div>
  );
}
