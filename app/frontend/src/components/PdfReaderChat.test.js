import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import PdfReaderChat from './PdfReaderChat';
import axios from 'axios';

jest.mock('axios', () => ({
  get: jest.fn(),
  post: jest.fn()
}));

test('the keyboard PDF chooser accepts a PDF without a reported MIME type', async () => {
  const scrollIntoView = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = jest.fn();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    localStorage.setItem('pdfReaderHistory', '{incomplete');
    axios.get.mockResolvedValue({ data: { languages: [] } });
    let complete;
    axios.post.mockImplementation(() => new Promise(resolve => { complete = resolve; }));
    await act(async () => root.render(<PdfReaderChat voices={[]} />));
    const chooser = container.querySelector('[role="button"][aria-label="Choose a PDF file"]');
    expect(chooser).not.toBeNull();
    expect(chooser.className).toContain('focus-visible:outline');
    expect(container.querySelector('#' + chooser.getAttribute('aria-describedby')).textContent).toBe('PDF files only');
    chooser.focus();
    expect(document.activeElement).toBe(chooser);
    const input = chooser.querySelector('input[type="file"]');
    const click = jest.spyOn(input, 'click').mockImplementation(() => {});
    await act(async () => {
      chooser.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true, cancelable: true
      }));
    });
    expect(click).toHaveBeenCalledTimes(1);

    const pdf = new File(['%PDF-1.4'], 'lesson-' + 'notes'.repeat(25) + '.pdf');
    Object.defineProperty(input, 'files', { value: [pdf] });
    await act(async () => input.dispatchEvent(new Event('change', { bubbles: true })));
    expect(axios.post).toHaveBeenCalledWith('/api/pdf/extract', expect.any(FormData), expect.any(Object));
    expect(container.querySelector('#pdf-upload-detail').textContent).toContain(pdf.name);
    expect(container.querySelector('[role="status"]').textContent).toBe('Extracting text from PDF...');
    expect(container.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')).toBe('30');
    await act(async () => complete({ data: { total_chunks: 0, total_chars: 0, chunks: [] } }));
    expect(container.querySelector('[role="progressbar"]')).toBeNull();
    expect(container.querySelector('[role="status"]').textContent).toBe('Extraction complete. 0 text chunks available.');
    const empty = [...container.querySelectorAll('button')].find(
      button => button.textContent === 'No text available for audio'
    );
    expect(empty.disabled).toBe(true);
    expect(axios.post).not.toHaveBeenCalledWith('/api/pdf/synthesize', expect.anything());
  } finally {
    act(() => root.unmount());
    localStorage.removeItem('pdfReaderHistory');
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
    if (scrollIntoView) HTMLElement.prototype.scrollIntoView = scrollIntoView;
    else delete HTMLElement.prototype.scrollIntoView;
  }
});


test('the PDF reader keeps partial synthesis results in the status region', async () => {
  const scrollIntoView = HTMLElement.prototype.scrollIntoView;
  HTMLElement.prototype.scrollIntoView = jest.fn();
  const container = document.createElement('div');
  const root = createRoot(container);
  document.body.appendChild(container);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  axios.get.mockResolvedValue({ data: { languages: [] } });
  axios.post.mockResolvedValue({ data: { results: [], successful: 1, failed: 1 } });
  localStorage.setItem('pdfReaderHistory', JSON.stringify([{
    id: 1, type: 'assistant', action: 'extracted',
    data: { total_chunks: 2, total_chars: 6, chunks: ['one', 'two'] }
  }]));
  try {
    await act(async () => root.render(<PdfReaderChat voices={[{ id: 'test', name: 'Test' }]} />));
    const select = container.querySelector('select');
    await act(async () => {
      select.value = 'test';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    const synthesize = [...container.querySelectorAll('button')].find(
      button => button.textContent.includes('Convert to Audio')
    );
    expect(synthesize.disabled).toBe(false);
    await act(async () => synthesize.click());
    expect(container.querySelector('[role="progressbar"]')).toBeNull();
    expect(container.querySelector('[role="status"]').textContent)
      .toBe('Synthesis complete. 1 generated, 1 failed.');
  } finally {
    act(() => root.unmount());
    localStorage.removeItem('pdfReaderHistory');
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
    if (scrollIntoView) HTMLElement.prototype.scrollIntoView = scrollIntoView;
    else delete HTMLElement.prototype.scrollIntoView;
  }
});


test('PDF reader history updates respect reduced motion', async () => {
  const scrollIntoView = HTMLElement.prototype.scrollIntoView;
  const matchMedia = window.matchMedia;
  HTMLElement.prototype.scrollIntoView = jest.fn();
  window.matchMedia = jest.fn().mockReturnValue({ matches: true });
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  axios.get.mockResolvedValue({ data: { languages: [] } });
  localStorage.setItem('pdfReaderHistory', JSON.stringify([{
    id: 1, type: 'assistant', action: 'extracted',
    data: { total_chunks: 1, total_chars: 5, chunks: ['Hello'] }
  }]));
  try {
    await act(async () => root.render(<PdfReaderChat voices={[]} />));
    expect(window.matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant' });
  } finally {
    act(() => root.unmount());
    localStorage.removeItem('pdfReaderHistory');
    window.matchMedia = matchMedia;
    HTMLElement.prototype.scrollIntoView = scrollIntoView;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
