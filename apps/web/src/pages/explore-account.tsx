import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { FloatingNav } from '../components/floating-nav';
import { api } from '../lib/api';
import { useSession } from '../lib/session';
import '@fontsource-variable/plus-jakarta-sans';
import './explore.css';

function ExploreAccount({ page, children }: { page: 'Messages' | 'Profile'; children: ReactNode }) {
  return (
    <div className="explore-shell">
      <main className="explore-phone explore-phone--feed">
        <header className="app-topbar">
          <h1 className="explore-heading">{page}</h1>
        </header>
        <section className="explore-card explore-account-content">{children}</section>
        <FloatingNav active={page === 'Messages' ? '/messages' : '/profile'} />
      </main>
    </div>
  );
}

function SignInPrompt({ text }: { text: string }) {
  return (
    <>
      <p>{text}</p>
      <Link to="/sign-in" className="chip-btn">
        Sign in
      </Link>
    </>
  );
}

function ConversationList() {
  const [selected, setSelected] = useState<string>();
  const chats = useQuery({
    queryKey: ['explore-direct-chats'],
    queryFn: ({ signal }) => api.directChats(signal),
    gcTime: 0,
  });

  if (chats.isPending) return <p role="status">Loading conversations…</p>;
  if (chats.isError) return <p role="alert">Conversations are temporarily unavailable.</p>;
  if (!chats.data.length) return <p>No messages yet.</p>;

  const chat = chats.data.find(({ id }) => id === selected) ?? chats.data[0];

  return (
    <>
      <ul className="explore-conversations" aria-label="Conversations">
        {chats.data.map(({ id, professional }) => (
          <li key={id}>
            <button type="button" aria-pressed={id === chat.id} onClick={() => setSelected(id)}>
              {professional.displayName}
            </button>
          </li>
        ))}
      </ul>
      <Conversation chatId={chat.id} name={chat.professional.displayName} />
    </>
  );
}

function Conversation({ chatId, name }: { chatId: string; name: string }) {
  const transcript = useQuery({
    queryKey: ['explore-direct-chat-messages', chatId],
    queryFn: ({ signal }) => api.directChatMessages(chatId, signal),
    gcTime: 0,
  });

  if (transcript.isPending) return <p role="status">Loading messages…</p>;
  if (transcript.isError) return <p role="alert">Messages are temporarily unavailable.</p>;
  if (!transcript.data.messages.length) return <p>No messages in this conversation yet.</p>;

  return (
    <ol className="explore-transcript" aria-label={`Conversation with ${name}`}>
      {transcript.data.messages.map(({ id, sender, text }) => (
        <li key={id}>
          <strong>{sender === 'PATIENT' ? 'You' : name}</strong>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function MessagesPage() {
  const session = useSession();
  return (
    <ExploreAccount page="Messages">
      {session ? <ConversationList /> : <SignInPrompt text="Sign in to see your private messages." />}
    </ExploreAccount>
  );
}

function ProfileSummary() {
  const profile = useQuery({ queryKey: ['me'], queryFn: () => api.me(), gcTime: 0 });
  if (profile.isPending) return <p role="status">Loading your profile…</p>;
  if (profile.isError) return <p role="alert">Your profile is temporarily unavailable.</p>;

  return (
    <>
      <h2>{profile.data.patient?.displayName || profile.data.alias}</h2>
      <p>Your Sona alias is {profile.data.alias}.</p>
      <Link to="/app" className="chip-btn">
        Go to your dashboard
      </Link>
    </>
  );
}

export function ProfilePage() {
  const session = useSession();
  return (
    <ExploreAccount page="Profile">
      {session ? <ProfileSummary /> : <SignInPrompt text="Sign in to view your Sona profile." />}
    </ExploreAccount>
  );
}
