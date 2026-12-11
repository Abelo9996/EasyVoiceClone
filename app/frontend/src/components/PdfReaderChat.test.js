import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import PdfReaderChat from './PdfReaderChat';

jest.mock('axios', () => ({
  get: jest.fn().mockResolvedValue({ data: { languages: [] } })
}));

test('the named PDF file chooser can be activated using Enter', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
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
  } finally {
    act(() => root.unmount());
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
