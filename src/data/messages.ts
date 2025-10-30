/**
 * Represents a message in the inbox
 * @interface Message
 * @property {string} fromName - The name of the message sender
 * @property {string} subject - The subject line of the message
 * @property {string} date - Human-readable date/time (e.g., "9:32 AM", "Yesterday")
 * @property {number} id - Unique identifier for the message
 * @property {boolean} [read] - Optional flag indicating if the message has been read
 */
export interface Message {
  fromName: string;
  subject: string;
  date: string;
  id: number;
  read?: boolean;
}

/**
 * In-memory message data store
 * @type {Message[]}
 */
const messages: Message[] = [
  {
    fromName: 'Matt Chorsey',
    subject: 'New event: Trip to Vegas',
    date: '9:32 AM',
    id: 0
  },
  {
    fromName: 'Lauren Ruthford',
    subject: 'Long time no chat',
    date: '6:12 AM',
    id: 1
  },
  {
    fromName: 'Jordan Firth',
    subject: 'Report Results',
    date: '4:55 AM',
    id: 2

  },
  {
    fromName: 'Bill Thomas',
    subject: 'The situation',
    date: 'Yesterday',
    id: 3
  },
  {
    fromName: 'Joanne Pollan',
    subject: 'Updated invitation: Swim lessons',
    date: 'Yesterday',
    id: 4
  },
  {
    fromName: 'Andrea Cornerston',
    subject: 'Last minute ask',
    date: 'Yesterday',
    id: 5
  },
  {
    fromName: 'Moe Chamont',
    subject: 'Family Calendar - Version 1',
    date: 'Last Week',
    id: 6
  },
  {
    fromName: 'Kelly Richardson',
    subject: 'Placeholder Headhots',
    date: 'Last Week',
    id: 7
  }
];

/**
 * Retrieves all messages from the data store
 * @returns {Message[]} Array of all message objects
 * @example
 * const allMessages = getMessages();
 * console.log(`Total messages: ${allMessages.length}`);
 */
export const getMessages = () => messages;

/**
 * Retrieves a single message by its unique identifier
 * @param {number} id - The unique identifier of the message to retrieve
 * @returns {Message | undefined} The message object if found, undefined otherwise
 * @example
 * const message = getMessage(3);
 * if (message) {
 *   console.log(`From: ${message.fromName}`);
 * }
 */
export const getMessage = (id: number) => messages.find(m => m.id === id);