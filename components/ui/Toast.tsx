"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";

interface ToastProps {
  message: string;
  type?: "success" | "info" | "error";
  onClose: () => void;
}

export function Toast({ message, type = "success", onClose }: ToastProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300);
    }, 2800);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = {
    success: "bg-mint text-white",
    info: "bg-sky text-white",
    error: "bg-coral text-white",
  };

  const icons = { success: "✅", info: "ℹ️", error: "❌" };

  return (
    <div
      className={clsx(
        "fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl shadow-xl font-semibold text-sm transition-all duration-300",
        colors[type],
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      <span>{icons[type]}</span>
      <span>{message}</span>
    </div>
  );
}
