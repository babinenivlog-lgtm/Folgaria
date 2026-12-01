import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { MemberId } from '@/data/family';
import type { ChatMessage } from '@/types/database';

const LAST_READ_KEY = 'folgari-chat-lastread';

function readLastRead(): string {
  return localStorage.getItem(LAST_READ_KEY) ?? new Date(0).toISOString();
}

// Counts chat messages sent by others since the user last had the chat open.
// Realtime INSERT events keep the count live for every signed-in family member.
export function useUnreadChat(memberId: MemberId, chatActive: boolean) {
  const [unreadCount, setUnreadCount] = useState(0);
  const lastReadRef = useRef<string>(readLastRead);
  const chatActiveRef = useRef(chatActive);
  chatActiveRef.current = chatActive;

  const markRead = useCallback(() => {
    const now = new Date().toISOString();
    lastReadRef.current = now;
    localStorage.setItem(LAST_READ_KEY, now);
    setUnreadCount(0);
  }, []);

  useEffect(() => {
    if (chatActive) markRead();
  }, [chatActive, markRead]);

  useEffect(() => {
    let active = true;

    supabase
      .from('family_chat_messages')
      .select('id', { count: 'exact' })
      .gt('created_at', lastReadRef.current)
      .neq('member_id', memberId)
      .then(({ count }) => {
        if (active) setUnreadCount(count ?? 0);
      });

    const channel = supabase
      .channel('family-chat-unread')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'family_chat_messages' },
        (payload) => {
          const incoming = payload.new as ChatMessage;
          if (incoming.member_id === memberId) return;
          if (chatActiveRef.current) {
            markRead();
            return;
          }
          setUnreadCount((current) => current + 1);
        },
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, [memberId, markRead]);

  return unreadCount;
}
