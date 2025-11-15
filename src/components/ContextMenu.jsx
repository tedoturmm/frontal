import React, { useState, useEffect, useRef } from 'react';
import { RefreshCw, ArrowLeft, ArrowRight, Copy, Scissors, ClipboardPaste } from 'lucide-react';

function ContextMenu() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      
      // Check if we can navigate
      if (window.history) {
        setCanGoBack(window.history.length > 1);
        setCanGoForward(false); // Will be handled by browser history
      }

      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setVisible(false);
      }
    };

    const handleScroll = () => {
      setVisible(false);
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('click', handleClick);
    document.addEventListener('scroll', handleScroll, true);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('click', handleClick);
      document.removeEventListener('scroll', handleScroll, true);
    };
  }, []);

  const handleRefresh = () => {
    window.location.reload();
    setVisible(false);
  };

  const handleBack = () => {
    window.history.back();
    setVisible(false);
  };

  const handleForward = () => {
    window.history.forward();
    setVisible(false);
  };

  const handleCopy = () => {
    document.execCommand('copy');
    setVisible(false);
  };

  const handleCut = () => {
    document.execCommand('cut');
    setVisible(false);
  };

  const handlePaste = () => {
    document.execCommand('paste');
    setVisible(false);
  };

  if (!visible) return null;

  const menuItems = [
    {
      icon: ArrowLeft,
      label: 'Back',
      action: handleBack,
      disabled: !canGoBack,
      shortcut: 'Alt+←'
    },
    {
      icon: ArrowRight,
      label: 'Forward',
      action: handleForward,
      disabled: !canGoForward,
      shortcut: 'Alt+→'
    },
    {
      icon: RefreshCw,
      label: 'Refresh',
      action: handleRefresh,
      shortcut: 'Ctrl+R'
    },
    { type: 'separator' },
    {
      icon: Copy,
      label: 'Copy',
      action: handleCopy,
      shortcut: 'Ctrl+C'
    },
    {
      icon: Scissors,
      label: 'Cut',
      action: handleCut,
      shortcut: 'Ctrl+X'
    },
    {
      icon: ClipboardPaste,
      label: 'Paste',
      action: handlePaste,
      shortcut: 'Ctrl+V'
    }
  ];

  return (
    <div
      ref={menuRef}
      className="fixed z-[9999] min-w-[220px] bg-[#111214] rounded-lg shadow-2xl border border-[#1e1f22] py-1.5 animate-in fade-in zoom-in-95 duration-100"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      {menuItems.map((item, index) => {
        if (item.type === 'separator') {
          return (
            <div
              key={index}
              className="h-px bg-[#1e1f22] my-1.5 mx-2"
            />
          );
        }

        const Icon = item.icon;
        const isDisabled = item.disabled;

        return (
          <button
            key={index}
            onClick={item.action}
            disabled={isDisabled}
            className={`w-full px-2 py-1.5 flex items-center justify-between gap-3 text-sm transition-colors ${
              isDisabled
                ? 'text-gray-600 cursor-not-allowed'
                : 'text-gray-300 hover:text-white hover:bg-[#5865f2] cursor-pointer'
            }`}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-4 h-4" />
              <span className="font-medium">{item.label}</span>
            </div>
            {item.shortcut && (
              <span className="text-xs text-gray-500">{item.shortcut}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default ContextMenu;
