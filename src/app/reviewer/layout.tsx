'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Icon } from '@/components/ui/Icon';
import { UserAvatar } from '@/components/ui/UserAvatar';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function ReviewerLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, logout, showToast } = useApp();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = async () => {
    try {
      const res = await fetch('/api/notifications');
      if (res.ok) {
        const data = await res.json();
        const notifs = data.notifications || [];
        setNotifications(notifs);
        setUnreadCount(data.unreadCount !== undefined ? data.unreadCount : notifs.filter((n: any) => !n.isRead).length);
      }
    } catch {
      // Ignore background notification fetch errors
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [currentUser]);

  const markAllRead = async () => {
    try {
      await fetch('/api/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markAllAsRead: true })
      });
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {
      // ignore
    }
  };

  const handleNotificationClick = async (id: string, link?: string) => {
    try {
      await fetch('/api/notifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isRead: true })
      });
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
      setUnreadCount((prev) => Math.max(0, prev - 1));
      setShowNotifications(false);
      if (link && link.startsWith('/reviewer')) {
        router.push(link);
      } else {
        router.push('/reviewer');
      }
    } catch {}
  };

  const [reviewerUser, setReviewerUser] = useState<any>(null);
  const [isLoadingReviewer, setIsLoadingReviewer] = useState(true);

  const fetchReviewerProfile = async () => {
    try {
      const res = await fetch('/api/reviewer/me');
      if (res.ok) {
        const data = await res.json();
        if (data?.user) {
          setReviewerUser(data.user);
        }
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingReviewer(false);
    }
  };

  useEffect(() => {
    fetchReviewerProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout?portal=reviewer', { method: 'POST' });
      showToast({ title: 'Session Refreshed', description: 'UAT passwordless access remains active.', type: 'info' });
      router.push('/');
    } catch (e: any) {
      showToast({ title: 'Error', description: e.message || 'Logout failed', type: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900 font-sans selection:bg-blue-500/20">
      {children}
    </div>
  );
}
