interface Section {
  collapse: boolean;
  id: string;
  position: number;
  title: string;
}

interface Chat {
  id: string;
  lastmessage: number;
  mention: boolean;
  notification: boolean;
  position: number;
  section_id: string;
  title: string;
  unread: number;
}

interface Thread {
  chat_id: string;
  id: string;
  lastmessage: number;
  mention: boolean;
  notification: boolean;
  position: number;
  title: string;
  unread: number;
}

export type {Section, Chat, Thread}
