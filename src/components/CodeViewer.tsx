/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { laravelFiles, LaravelFile } from '../laravel-files';
import { FileCode, Search, Copy, Check, FolderOpen } from 'lucide-react';

export default function CodeViewer() {
  const [selectedFile, setSelectedFile] = useState<LaravelFile>(laravelFiles[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);

  const filteredFiles = laravelFiles.filter(
    (f) =>
      f.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
        <div>
          <h2 className="text-lg font-bold text-gray-900 flex items-center">
            <FolderOpen className="h-5 w-5 text-blue-600 mr-2" />
            Struktur Kode Laravel 13 (Modul 2 - 9 &amp; UTS)
          </h2>
          <p className="text-gray-500 text-xs">
            Seluruh berkas PHP ini tersedia di folder <strong>/laravel-app/</strong> dalam ZIP proyek ini.
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Cari file..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-1.5 w-full md:w-64 rounded-lg text-sm border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[500px]">
        {/* Sidebar file list */}
        <div className="border-r border-gray-200 p-4 space-y-4 bg-gray-50 max-h-[600px] overflow-y-auto">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-2">
            Pilih Berkas Laravel
          </div>
          <div className="space-y-1">
            {filteredFiles.map((file) => (
              <button
                key={file.path}
                onClick={() => {
                  setSelectedFile(file);
                  setCopied(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-mono transition flex items-start space-x-2 ${
                  selectedFile.path === file.path
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <FileCode className={`h-4 w-4 shrink-0 mt-0.5 ${
                  selectedFile.path === file.path ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <div className="truncate">
                  <div className="font-sans text-[10px] uppercase font-bold text-gray-400">
                    {file.category}
                  </div>
                  <div className="truncate" title={file.path}>{file.path}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Code viewing panel */}
        <div className="lg:col-span-3 flex flex-col bg-slate-900 text-slate-100 font-mono text-sm overflow-x-auto relative">
          <div className="bg-slate-800 px-4 py-2 flex items-center justify-between text-xs text-slate-400 border-b border-slate-700">
            <span>{selectedFile.path}</span>
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 active:bg-slate-800 transition text-slate-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-sans font-medium">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="font-sans font-medium">Copy Code</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-4 overflow-auto flex-1 max-h-[550px] leading-relaxed text-xs">
            <code className="block">{selectedFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
