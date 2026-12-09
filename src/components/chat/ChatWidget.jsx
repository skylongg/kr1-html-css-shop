import { useEffect, useRef, useState } from 'react';
import { getProducts } from '../../api/productsApi.js';
import { useLocalStorage } from '../../hooks/useLocalStorage.js';
import { CHAT_KEY } from '../../storageKeys.js';
import { GREETING, QUICK_QUESTIONS, getBotAnswer } from '../../utils/chatBot.js';
import { ChatIcon } from '../icons.jsx';

// The bot "types" for a moment before the answer.
const TYPING_DELAY = 900;

function createMessage(author, text) {
  return { id: Date.now() + Math.random(), author, text, time: new Date().toISOString() };
}

function formatTime(time) {
  return new Date(time).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

// Support chat in the bottom-left corner of every page.
// The history is saved, so the chat continues on another page.
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useLocalStorage(CHAT_KEY, []);
  const [text, setText] = useState('');
  // The last user message that waits for the answer.
  const [question, setQuestion] = useState('');
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);

  // Focus goes to the input when the chat opens.
  useEffect(() => {
    if (isOpen) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // New message: scroll the list to the bottom.
  useEffect(() => {
    if (isOpen) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [isOpen, messages.length, question]);

  // A question appeared: answer after a pause.
  // clearTimeout in the cleanup stops the timer if the component disappears.
  useEffect(() => {
    if (!question) {
      return undefined;
    }

    // Products for the search are loaded while the bot "types".
    let products = [];
    getProducts().then((data) => {
      products = data;
    }).catch(() => {});

    const timer = setTimeout(() => {
      setMessages((items) => [...items, createMessage('bot', getBotAnswer(question, products))]);
      setQuestion('');
    }, TYPING_DELAY);

    return () => clearTimeout(timer);
  }, [question]);

  function sendMessage(messageText) {
    const cleanText = messageText.trim();
    if (!cleanText || question) {
      return;
    }

    setMessages((items) => [...items, createMessage('user', cleanText)]);
    setQuestion(cleanText);
    setText('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(text);
  }

  // The focus goes back to the chat button.
  function closeChat() {
    setIsOpen(false);
    toggleRef.current.focus();
  }

  // Esc closes the chat.
  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      closeChat();
    }
  }

  // The greeting is shown first, it is not saved.
  const allMessages = [{ id: 0, author: 'bot', text: GREETING, time: null }, ...messages];

  return (
    <div className="chat">
      {isOpen && (
        <section className="chat__panel" aria-labelledby="chat-title" onKeyDown={handleKeyDown}>
          <div className="chat__head">
            <div>
              <h2 className="chat__title" id="chat-title">Чат поддержки</h2>
              <p className="chat__status">Бот отвечает сразу, менеджер — в рабочее время</p>
            </div>
            <button className="chat__close" type="button" aria-label="Закрыть чат" onClick={closeChat}>
              &times;
            </button>
          </div>

          <div className="chat__messages" ref={listRef} role="log" aria-live="polite">
            {allMessages.map((message) => (
              <div key={message.id} className={'chat__message chat__message--' + message.author}>
                <p className="chat__text">{message.text}</p>
                {message.time && <time className="chat__time" dateTime={message.time}>{formatTime(message.time)}</time>}
              </div>
            ))}
            {question && <p className="chat__typing">Бот печатает…</p>}
          </div>

          <div className="chat__quick">
            {QUICK_QUESTIONS.map((item) => (
              <button key={item} className="chat__chip" type="button" disabled={Boolean(question)} onClick={() => sendMessage(item)}>
                {item}
              </button>
            ))}
          </div>

          <form className="chat__form" onSubmit={handleSubmit}>
            <label className="chat__label" htmlFor="chat-input">Сообщение</label>
            <input
              className="order-form__input chat__input"
              id="chat-input"
              ref={inputRef}
              type="text"
              placeholder="Напишите вопрос"
              autoComplete="off"
              maxLength="300"
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <button className="button button--primary" type="submit" disabled={!text.trim() || Boolean(question)}>
              Отправить
            </button>
          </form>

          {messages.length > 0 && (
            <button className="chat__clear" type="button" onClick={() => setMessages([])}>
              Очистить историю
            </button>
          )}
        </section>
      )}

      <button
        className="button button--primary chat__toggle"
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <ChatIcon />
        <span className="chat__toggle-text">{isOpen ? 'Закрыть чат' : 'Чат'}</span>
      </button>
    </div>
  );
}
