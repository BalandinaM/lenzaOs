import { useChatData } from "../../../hooks/useChatData";
import { ItemChat } from "../itemChat/ItemChat";

export const ChatList = () => {
	const {data, isLoading, error} = useChatData();
	console.log(data)

	if (isLoading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>Ошибка: {error.message}</div>;
  }

  return <ul>Список чатов
		<ItemChat/>
	</ul>;
};
