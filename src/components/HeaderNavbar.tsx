/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClipboardCheck, Users, AreaChart, Code, LogOut, Shield } from 'lucide-react';
import { ActiveTab, User } from '../types';

interface HeaderNavbarProps {
  currentUser: User | null;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onLogout: () => void;
}

export default function HeaderNavbar({
  currentUser,
  activeTab,
  setActiveTab,
  onLogout,
}: HeaderNavbarProps) {
  if (!currentUser) return null;

  return (
    <nav className="bg-blue-600 text-white shadow-md border-b border-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              <ClipboardCheck className="h-8 w-8 text-white" />
              <span className="font-bold text-xl tracking-tight">PresensiKU</span>
            </div>

            <div className="hidden md:flex space-x-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <AreaChart className="h-4 w-4 mr-1.5" />
                Dashboard
              </button>

              <button
                onClick={() => setActiveTab('presensi')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'presensi'
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <ClipboardCheck className="h-4 w-4 mr-1.5" />
                Isi Presensi
              </button>

              {currentUser.role === 'admin' && (
                <button
                  onClick={() => setActiveTab('pegawai')}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'pegawai'
                      ? 'bg-blue-700 text-white'
                      : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                  }`}
                >
                  <Users className="h-4 w-4 mr-1.5" />
                  Data Pegawai
                </button>
              )}

              <button
                onClick={() => setActiveTab('code-browser')}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'code-browser'
                    ? 'bg-blue-700 text-white'
                    : 'text-blue-100 hover:bg-blue-500 hover:text-white'
                }`}
              >
                <Code className="h-4 w-4 mr-1.5" />
                Script Laravel 13
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-right">
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">{currentUser.name}</p>
                <p className="text-xs text-blue-100 flex items-center justify-end">
                  {currentUser.role === 'admin' ? (
                    <Shield className="h-3 w-3 mr-1 text-yellow-300 inline" />
                  ) : null}
                  <span className="uppercase tracking-wider font-mono text-[10px] bg-blue-800 px-1.5 py-0.5 rounded">
                    {currentUser.role}
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="flex items-center px-3 py-1.5 rounded-full outline outline-1 outline-blue-300 text-sm font-medium text-white hover:bg-blue-700 transition"
              title="Logout"
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav indicator bar */}
      <div className="md:hidden flex justify-around bg-blue-700 py-2 border-t border-blue-800 text-xs">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center py-1 px-3 rounded-md font-medium ${
            activeTab === 'dashboard' ? 'text-yellow-400' : 'text-blue-100'
          }`}
        >
          <AreaChart className="h-4 w-4 mb-0.5" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveTab('presensi')}
          className={`flex flex-col items-center py-1 px-3 rounded-md font-medium ${
            activeTab === 'presensi' ? 'text-yellow-400' : 'text-blue-100'
          }`}
        >
          <ClipboardCheck className="h-4 w-4 mb-0.5" />
          Presensi
        </button>
        {currentUser.role === 'admin' && (
          <button
            onClick={() => setActiveTab('pegawai')}
            className={`flex flex-col items-center py-1 px-3 rounded-md font-medium ${
              activeTab === 'pegawai' ? 'text-yellow-400' : 'text-blue-100'
            }`}
          >
            <Users className="h-4 w-4 mb-0.5" />
            Pegawai
          </button>
        )}
        <button
          onClick={() => setActiveTab('code-browser')}
          className={`flex flex-col items-center py-1 px-3 rounded-md font-medium ${
            activeTab === 'code-browser' ? 'text-yellow-400' : 'text-blue-100'
          }`}
        >
          <Code className="h-4 w-4 mb-0.5" />
          Laravel 13
        </button>
      </div>
    </nav>
  );
}
