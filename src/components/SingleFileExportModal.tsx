import React, { useState } from "react";
import { generateSingleFileHTML } from "../utils/singleFileGenerator";
import { X, FileCode, Download, Copy, CheckCircle2 } from "lucide-react";

interface SingleFileExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SingleFileExportModal: React.FC<SingleFileExportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const htmlCode = generateSingleFileHTML();

  const handleDownload = () => {
    const blob = new Blob([htmlCode], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "bloodhub_single_file.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 my-6 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">একক ফাইল আউটপুট (Single-File Web App)</h3>
              <p className="text-xs text-slate-500">
                CSS, HTML, JS ও সম্পূর্ণ JSON ডেটাসেট সহ 100% স্বয়ংসম্পূর্ণ single index.html
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center justify-between gap-3 mb-3 shrink-0">
          <span className="text-xs text-slate-600">
            এই ফাইলটি যেকোনো ব্রাউজারে অফলাইনে অথবা সার্ভার ছাড়া সরাসরি চালানো যাবে।
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="py-1.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  কপি হয়েছে!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  কোড কপি করুন
                </>
              )}
            </button>

            <button
              onClick={handleDownload}
              className="py-1.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm shadow-rose-200 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              index.html ডাউনলোড
            </button>
          </div>
        </div>

        {/* Code Preview Box */}
        <div className="flex-1 overflow-auto bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-[11px] border border-slate-800">
          <pre className="whitespace-pre">{htmlCode.slice(0, 1200)}...{"\n\n"}/* (সম্পূর্ণ ডেটাসেট ও অ্যালগরিদম সহ মোট সাইজ: {Math.round(htmlCode.length / 1024)} KB) */</pre>
        </div>
      </div>
    </div>
  );
};
