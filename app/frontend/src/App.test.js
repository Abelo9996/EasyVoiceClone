import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import App from './App';

jest.mock('axios', () => ({ get: jest.fn(), delete: jest.fn() }));
jest.mock('react-hot-toast', () => ({
  Toaster: () => null,
  toast: { success: jest.fn(), error: jest.fn() },
}));

test.each([
  ['First', 'Second'],
  ['Second', 'First'],
])('deleting %s keeps %s selected when refresh fails', async (removed, remaining) => {
  const voices = ['First', 'Second'].map(name => ({
    id: name, name, language: 'en', created_at: '2026-01-01',
  }));
  axios.get.mockResolvedValueOnce({ data: { voices } }).mockRejectedValueOnce(new Error('503'));
  axios.delete.mockResolvedValueOnce({});
  jest.spyOn(window, 'confirm').mockReturnValue(true);
  const originalFetch = global.fetch;
  const originalActEnvironment = global.IS_REACT_ACT_ENVIRONMENT;
  global.fetch = jest.fn().mockResolvedValue({ json: async () => ({ stargazers_count: 0 }) });
  global.IS_REACT_ACT_ENVIRONMENT = true;

  const container = document.createElement('div');
  const root = createRoot(container);
  const button = label => Array.from(container.querySelectorAll('button'))
    .find(item => item.textContent.includes(label));
  const click = async element => act(async () => element.click());
  try {
    await act(async () => root.render(<App />));
    await click(button('Second'));
    await click(button('Manage Voices'));
    await click(container.querySelector(`[aria-label="Delete ${removed}"]`));
    expect(axios.delete).toHaveBeenCalledWith(`/api/voices/${removed}`);
    expect(toast.error).toHaveBeenCalledWith('Failed to load voices');
    await click(button('Synthesize'));
    expect(button(removed)).toBeUndefined();
    expect(container.textContent).toContain(`Using ${remaining}`);
  } finally {
    await act(async () => root.unmount());
    global.fetch = originalFetch;
    global.IS_REACT_ACT_ENVIRONMENT = originalActEnvironment;
    jest.restoreAllMocks();
  }
});
