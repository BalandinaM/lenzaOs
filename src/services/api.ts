import type { Section, Chat, Thread } from "../types/chat";

const API_BASE = "https://api.lenzaos.com"

export const chatApi = {
	getSections: async (): Promise<Section[]> => {
		try {
			const response = await fetch(`${API_BASE}/section?v=0.0`);

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${response.statusText}`);
			}

			const data: { response: Section[] } = await response.json();
			return data.response;

		} catch (error) {
			console.error('[chatApi.getSection] Failed:', error);
			throw error;
		}
	},
	getChats: async (): Promise<Chat[]> => {
		try {
			const response = await fetch(`${API_BASE}/chat?v=0.0`);

			if (!response.ok) {
				throw new Error(`HTTP ${response.status}: ${response.statusText}`);
			}

			const data: { response: Chat[] } = await response.json();
			return data.response;
		} catch (error) {
			console.error('[chatApi.getChats] Failed:', error);
			throw error;
		}
	},
	getThreads: async (): Promise<Thread[]> => {
		try {
			const response = await fetch(`${API_BASE}/thread?v=0.0`);
			const data: { response: Thread[] } = await response.json();
			return data.response;
		} catch (error) {
			console.error('[chatApi.getThreads] Failed:', error);
			throw error;
		}
	},
};
