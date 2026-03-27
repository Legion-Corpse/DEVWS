// ============================================================
// Toast.jsx — Custom Notification Component
// ============================================================
//
// LEARN: Instead of using the react-hot-toast library, we build
// our own notification (toast) component from scratch.
//
// This is a great example of combining:
//   - Props       → receives message and type from parent
//   - useState    → tracks whether the toast is visible
//   - useEffect   → auto-dismisses the toast after 3 seconds
//
// LEARN: This component is controlled entirely by the parent.
// The parent decides when to show a toast (by setting a message),
// and the Toast component handles hiding itself automatically.
// ============================================================

import React, { useState, useEffect } from 'react';

// LEARN: Props received by this component:
//   message  — the text to display (e.g. "Task created!")
//   type     — 'success' | 'error' | 'info' (controls the color)
//   onDismiss — function to call when the toast finishes so parent can clear it
function Toast({ message, type = 'success', onDismiss }) {
  // LEARN: Local state — controls the CSS class for the fade-in/fade-out animation
  const [visible, setVisible] = useState(false);

  // LEARN: useEffect with [message] dependency
  // This effect runs every time the 'message' prop changes.
  // When a new message appears, we:
  //   1. Make the toast visible (fade in)
  //   2. Set a timer to fade it out after 3 seconds
  //   3. Call onDismiss so the parent knows it's done
  useEffect(() => {
    if (!message) return;

    // Step 1: show the toast
    setVisible(true);

    // Step 2: hide it after 3 seconds
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    // Step 3: after fade-out animation (300ms), tell parent to clear message
    const dismissTimer = setTimeout(() => {
      if (onDismiss) onDismiss();
    }, 3300);

    // LEARN: Cleanup function — runs when component unmounts OR before effect re-runs
    // This prevents memory leaks by clearing timers that are no longer needed.
    return () => {
      clearTimeout(timer);
      clearTimeout(dismissTimer);
    };
  }, [message]); // Only re-run when 'message' changes

  // Don't render anything if there's no message
  if (!message) return null;

  return (
    <div className={`toast toast-${type} ${visible ? 'toast-visible' : ''}`}>
      <span className="toast-icon">
        {type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
      </span>
      <span className="toast-message">{message}</span>
    </div>
  );
}

export default Toast;
