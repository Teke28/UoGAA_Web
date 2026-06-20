import { toast as hotToast, Toaster } from 'react-hot-toast';

export const toast = {
  success: (message: string) => {
    hotToast.success(message, {
      style: {
        border: '1px solid #10b981',
        padding: '12px 16px',
        color: '#064e3b',
        background: '#ecfdf5',
        fontSize: '14px',
        fontWeight: 500,
        borderRadius: '10px',
      },
      iconTheme: {
        primary: '#10b981',
        secondary: '#ffffff',
      },
    });
  },
  error: (message: string) => {
    hotToast.error(message, {
      style: {
        border: '1px solid #ef4444',
        padding: '12px 16px',
        color: '#7f1d1d',
        background: '#fef2f2',
        fontSize: '14px',
        fontWeight: 500,
        borderRadius: '10px',
      },
      iconTheme: {
        primary: '#ef4444',
        secondary: '#ffffff',
      },
    });
  },
  info: (message: string) => {
    hotToast(message, {
      style: {
        border: '1px solid #3b82f6',
        padding: '12px 16px',
        color: '#1e3a8a',
        background: '#eff6ff',
        fontSize: '14px',
        fontWeight: 500,
        borderRadius: '10px',
      },
    });
  },
};

export { Toaster };
export default Toaster;
