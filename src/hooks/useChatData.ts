import { useState, useEffect } from "react";
import type { Section, Chat, Thread } from "../types/chat";
import { chatApi } from "../services/api";

export const useChatData = () => {
	const [data, setData] = useState<{
    sections: Section[];
    chats: Chat[];
    threads: Thread[];
  }>({ sections: [], chats: [], threads: [] });

  const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [sections, chats, threads] = await Promise.all([
          chatApi.getSections(),
          chatApi.getChats(),
          chatApi.getThreads(),
        ]);

        console.log("Sections:", sections);
        console.log("Chats:", chats);
        console.log("Threads:", threads);

        setData({ sections, chats, threads });
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
				setError(error instanceof Error ? error : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return {data, isLoading, error}

}
