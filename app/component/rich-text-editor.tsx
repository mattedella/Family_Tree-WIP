'use client';

import { useEffect, useRef, useState } from 'react';

export default function RichTextEditor({
  value,
  onChange,
		}: {
		  value?: string;
		  onChange?: (html: string) => void;
		}) {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const savedRangeRef = useRef<Range | null>(null);

  useEffect(() => {
	  if (editorRef.current && value) {
	    // Imposta il valore iniziale una volta sola
	    editorRef.current.innerHTML = value;
	  }
	  // eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

  const exec = (command: string, value?: string) => {
    try {
      // restore saved selection (if any) so execCommand applies to the intended range
      restoreSelection();
      // ensure editor has focus
      editorRef.current?.focus();
      document.execCommand(command, false, value);
      // notify parent
      onChange?.(editorRef.current?.innerHTML || '');
    } catch (err) {
      // best-effort: still notify parent
      onChange?.(editorRef.current?.innerHTML || '');
      console.error('exec command failed', err, command, value);
    }
  };

  const handleInput = () => {
    onChange?.(editorRef.current?.innerHTML || '');
  };

  const insertLink = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    const url = prompt('Inserisci URL');
    if (url) exec('createLink', url);
  };

  const setHeading = (level: number, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    exec('formatBlock', 'H' + level);
  };

  const toggleCode = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    // simple code block toggle
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const pre = document.createElement('pre');
    pre.textContent = range.toString();
    range.deleteContents();
    range.insertNode(pre);
    onChange?.(editorRef.current?.innerHTML || '');
  };

  // helper to be used on mouseDown to keep focus/selection in editor
  const handleButton = (fn: (...args: any[]) => void, ...args: any[]) => {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      // restore selection saved from editor interactions
      restoreSelection();
      // focus editor before executing
      editorRef.current?.focus();
      fn(...args, e);
    };
  };

  // Save the current selection range when selection changes inside the editor
  const saveSelection = () => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    // only save if the selection is within our editor
    if (!editorRef.current) return;
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange();
    }
  };

  const restoreSelection = () => {
    const range = savedRangeRef.current;
    if (!range) return;
    const sel = window.getSelection();
    if (!sel) return;
    sel.removeAllRanges();
    sel.addRange(range);
  };

  useEffect(() => {
    // listen to selection changes and save selection when it occurs inside editor
    const onSelectionChange = () => saveSelection();
    document.addEventListener('selectionchange', onSelectionChange);
    // also add mouseup/keyup on the editor element to capture final selection
    const el = editorRef.current;
    const onMouseUp = () => saveSelection();
    const onKeyUp = () => saveSelection();
    el?.addEventListener('mouseup', onMouseUp);
    el?.addEventListener('keyup', onKeyUp);

    return () => {
      document.removeEventListener('selectionchange', onSelectionChange);
      el?.removeEventListener('mouseup', onMouseUp);
      el?.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  return (
    <div className="rich-editor">
      <div className="toolbar">
        <button type="button" onMouseDown={handleButton(exec, 'bold')} title="Bold">B</button>
        <button type="button" onMouseDown={handleButton(exec, 'italic')} title="Italic">I</button>
        <button type="button" onMouseDown={handleButton(exec, 'underline')} title="Underline">U</button>
        <button type="button" onMouseDown={handleButton(exec, 'strikeThrough')} title="Strike">S</button>
        <button type="button" onMouseDown={(e) => handleButton(setHeading, 1)(e)} title="H1">H1</button>
        <button type="button" onMouseDown={(e) => handleButton(setHeading, 2)(e)} title="H2">H2</button>
        <button type="button" onMouseDown={handleButton(exec, 'insertUnorderedList')} title="Bullet">• List</button>
        <button type="button" onMouseDown={handleButton(exec, 'insertOrderedList')} title="Number">1. List</button>
        <button type="button" onMouseDown={handleButton(exec, 'justifyLeft')} title="Left">L</button>
        <button type="button" onMouseDown={handleButton(exec, 'justifyCenter')} title="Center">C</button>
        <button type="button" onMouseDown={handleButton(exec, 'justifyRight')} title="Right">R</button>
        <button type="button" onMouseDown={handleButton(insertLink)} title="Insert link">🔗</button>
        <button type="button" onMouseDown={handleButton(exec, 'undo')} title="Undo">↶</button>
        <button type="button" onMouseDown={handleButton(exec, 'redo')} title="Redo">↷</button>
      </div>
      <div
        ref={editorRef}
        className={`editor ${isFocused ? 'focused' : ''}`}
        contentEditable
        onInput={handleInput}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        suppressContentEditableWarning
        dir="ltr"
        role="textbox"
        aria-multiline={true}
        tabIndex={0}
        style={{ minHeight: '300px', padding: '12px', borderRadius: '6px', border: '1px solid #ccc', direction: 'ltr', unicodeBidi: 'isolate' } as React.CSSProperties}
      />
    </div>
  );
}
