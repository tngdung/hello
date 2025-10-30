# TypeScript Types Reference

Complete reference for TypeScript types, interfaces, and type definitions used in the application.

---

## Table of Contents

1. [Core Data Types](#core-data-types)
2. [Component Props Types](#component-props-types)
3. [Router Types](#router-types)
4. [Ionic Event Types](#ionic-event-types)
5. [Utility Types](#utility-types)
6. [Type Guards](#type-guards)
7. [Type Examples](#type-examples)

---

## Core Data Types

### Message

The primary data structure representing a message in the inbox.

**Location:** `src/data/messages.ts`

```typescript
interface Message {
  fromName: string;   // Sender's full name
  subject: string;    // Message subject line
  date: string;       // Human-readable date string
  id: number;         // Unique message identifier
  read?: boolean;     // Optional read status flag
}
```

#### Usage

```typescript
import { Message } from '@/data/messages';

// Creating a message
const message: Message = {
  id: 1,
  fromName: 'John Doe',
  subject: 'Meeting Tomorrow',
  date: '10:30 AM'
};

// With read status
const readMessage: Message = {
  id: 2,
  fromName: 'Jane Smith',
  subject: 'Project Update',
  date: 'Yesterday',
  read: true
};
```

#### Type Properties

| Property | Type | Required | Default | Description |
|----------|------|----------|---------|-------------|
| `id` | `number` | ✅ Yes | - | Unique identifier |
| `fromName` | `string` | ✅ Yes | - | Sender name |
| `subject` | `string` | ✅ Yes | - | Subject line |
| `date` | `string` | ✅ Yes | - | Display date |
| `read` | `boolean` | ❌ No | `undefined` | Read status |

---

## Component Props Types

### MessageListItem Props

**Component:** `src/components/MessageListItem.vue`

```typescript
interface MessageListItemProps {
  message?: Message;
}
```

#### Usage in Template

```vue
<template>
  <MessageListItem :message="messageObject" />
</template>

<script lang="ts">
import { Message } from '@/data/messages';

export default {
  data(): { messageObject: Message } {
    return {
      messageObject: {
        id: 1,
        fromName: 'Test',
        subject: 'Test',
        date: 'Today'
      }
    };
  }
};
</script>
```

#### TypeScript Component Definition

```typescript
import { defineComponent, PropType } from 'vue';
import { Message } from '@/data/messages';

export default defineComponent({
  props: {
    message: {
      type: Object as PropType<Message>,
      required: false
    }
  }
});
```

---

## Router Types

### Route Record

**From:** `vue-router`

```typescript
import { RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/home',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/message/:id',
    component: ViewMessagePage
  }
];
```

### Route Location

```typescript
interface RouteLocation {
  path: string;
  name?: string;
  params: Record<string, string | string[]>;
  query: Record<string, string | string[]>;
  hash: string;
  meta: Record<string, any>;
}
```

#### Usage

```typescript
import { useRoute } from 'vue-router';

export default {
  setup() {
    const route = useRoute();
    
    // Accessing route properties
    const messageId: string = route.params.id as string;
    const numericId: number = parseInt(messageId, 10);
    
    return { messageId, numericId };
  }
};
```

### Router Instance

```typescript
interface Router {
  currentRoute: Ref<RouteLocationNormalizedLoaded>;
  push(to: RouteLocationRaw): Promise<NavigationFailure | void>;
  replace(to: RouteLocationRaw): Promise<NavigationFailure | void>;
  back(): void;
  forward(): void;
  go(delta: number): void;
  beforeEach(guard: NavigationGuard): () => void;
  afterEach(hook: NavigationHook): () => void;
}
```

#### Usage

```typescript
import { useRouter } from 'vue-router';

export default {
  setup() {
    const router = useRouter();
    
    const navigateToMessage = (id: number): Promise<void> => {
      return router.push(`/message/${id}`);
    };
    
    return { navigateToMessage };
  }
};
```

---

## Ionic Event Types

### Custom Event

Used by Ionic components for event handling.

```typescript
interface CustomEvent<T = any> extends Event {
  detail: T;
  target: EventTarget | null;
}
```

### Refresh Event

**Used in:** Pull-to-refresh functionality

```typescript
interface RefresherCustomEvent extends CustomEvent {
  detail: {
    complete(): void;  // Call to end refresh animation
  };
}
```

#### Usage

```typescript
methods: {
  refresh(ev: CustomEvent): void {
    // Perform refresh logic
    setTimeout(() => {
      ev.detail.complete();
    }, 2000);
  }
}
```

### Input Event

**Used in:** Search bars, input fields

```typescript
interface InputCustomEvent extends CustomEvent {
  detail: {
    value: string;  // Input value
  };
}
```

#### Usage

```typescript
methods: {
  handleInput(ev: CustomEvent): void {
    const searchQuery: string = ev.detail.value;
    console.log(`Searching for: ${searchQuery}`);
  }
}
```

---

## Utility Types

### Common TypeScript Utility Types

#### Partial<T>

Makes all properties optional.

```typescript
// Original type
interface Message {
  id: number;
  fromName: string;
  subject: string;
  date: string;
}

// Partial type
type PartialMessage = Partial<Message>;

// Usage - all properties optional
const partialMsg: PartialMessage = {
  fromName: 'John'
  // Other properties optional
};
```

#### Pick<T, K>

Creates type with subset of properties.

```typescript
// Pick only id and subject
type MessagePreview = Pick<Message, 'id' | 'subject'>;

const preview: MessagePreview = {
  id: 1,
  subject: 'Hello'
  // fromName and date not included
};
```

#### Omit<T, K>

Creates type excluding specified properties.

```typescript
// Omit id when creating new messages
type NewMessage = Omit<Message, 'id'>;

const newMsg: NewMessage = {
  fromName: 'John Doe',
  subject: 'New Message',
  date: 'Today'
  // id not required
};
```

#### Required<T>

Makes all properties required.

```typescript
type RequiredMessage = Required<Message>;

// Now 'read' is required
const msg: RequiredMessage = {
  id: 1,
  fromName: 'John',
  subject: 'Test',
  date: 'Today',
  read: true  // Must be provided
};
```

---

## Type Guards

### Message Type Guard

```typescript
function isMessage(obj: any): obj is Message {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.id === 'number' &&
    typeof obj.fromName === 'string' &&
    typeof obj.subject === 'string' &&
    typeof obj.date === 'string'
  );
}
```

#### Usage

```typescript
const data: unknown = fetchData();

if (isMessage(data)) {
  // TypeScript knows data is Message here
  console.log(data.fromName);
} else {
  console.error('Invalid message format');
}
```

### Array Type Guard

```typescript
function isMessageArray(arr: any): arr is Message[] {
  return Array.isArray(arr) && arr.every(isMessage);
}
```

#### Usage

```typescript
const data: unknown = fetchMessages();

if (isMessageArray(data)) {
  // TypeScript knows data is Message[]
  data.forEach(msg => console.log(msg.subject));
}
```

---

## Type Examples

### Function Return Types

```typescript
// Explicit return type
function getMessageById(id: number): Message | undefined {
  return messages.find(m => m.id === id);
}

// Array return type
function getAllMessages(): Message[] {
  return messages;
}

// Promise return type
async function fetchMessages(): Promise<Message[]> {
  const response = await fetch('/api/messages');
  return response.json();
}

// Void return type
function deleteMessage(id: number): void {
  console.log(`Deleting message ${id}`);
}
```

### Component Data Types

```typescript
// Options API
export default {
  data(): {
    messages: Message[];
    loading: boolean;
    error: string | null;
  } {
    return {
      messages: [],
      loading: false,
      error: null
    };
  }
};
```

### Computed Property Types

```typescript
import { computed, Ref } from 'vue';
import { Message } from '@/data/messages';

// Explicitly typed computed
const unreadCount: ComputedRef<number> = computed(() => {
  return messages.value.filter(m => !m.read).length;
});

// Inferred type
const hasUnread = computed(() => unreadCount.value > 0);
// Type: ComputedRef<boolean>
```

### Ref Types

```typescript
import { ref, Ref } from 'vue';
import { Message } from '@/data/messages';

// Explicit type
const messages: Ref<Message[]> = ref([]);

// Inferred type
const loading = ref(false);
// Type: Ref<boolean>

// Union type
const status: Ref<'loading' | 'success' | 'error'> = ref('loading');
```

### Event Handler Types

```typescript
interface MessageListComponent {
  methods: {
    handleRefresh(ev: CustomEvent): void;
    handleSearch(ev: InputCustomEvent): void;
    handleClick(message: Message): void;
    handleDelete(id: number): Promise<void>;
  };
}
```

### Generic Types

```typescript
// Generic function
function findById<T extends { id: number }>(
  items: T[],
  id: number
): T | undefined {
  return items.find(item => item.id === id);
}

// Usage
const message = findById<Message>(messages, 5);
```

### Union Types

```typescript
// Loading state
type LoadingState = 'idle' | 'loading' | 'success' | 'error';

const state: LoadingState = 'loading';

// Message or error
type MessageResult = Message | { error: string };

function getMessageResult(id: number): MessageResult {
  const message = getMessage(id);
  
  if (message) {
    return message;
  }
  
  return { error: 'Message not found' };
}
```

### Intersection Types

```typescript
// Combine multiple types
type Timestamped = {
  createdAt: Date;
  updatedAt: Date;
};

type MessageWithTimestamp = Message & Timestamped;

const msg: MessageWithTimestamp = {
  id: 1,
  fromName: 'John',
  subject: 'Test',
  date: 'Today',
  createdAt: new Date(),
  updatedAt: new Date()
};
```

### Type Assertions

```typescript
// Type assertion (use sparingly)
const element = document.getElementById('app') as HTMLDivElement;

// Const assertion
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000
} as const;

// config.apiUrl is type "https://api.example.com" (literal)
// config is readonly
```

---

## Advanced Patterns

### Discriminated Unions

```typescript
type Success = {
  status: 'success';
  data: Message[];
};

type Error = {
  status: 'error';
  error: string;
};

type Loading = {
  status: 'loading';
};

type ApiResponse = Success | Error | Loading;

function handleResponse(response: ApiResponse): void {
  switch (response.status) {
    case 'success':
      // TypeScript knows response.data exists
      console.log(response.data);
      break;
    case 'error':
      // TypeScript knows response.error exists
      console.error(response.error);
      break;
    case 'loading':
      console.log('Loading...');
      break;
  }
}
```

### Mapped Types

```typescript
// Make all properties readonly
type ReadonlyMessage = {
  readonly [K in keyof Message]: Message[K];
};

// Make all properties nullable
type NullableMessage = {
  [K in keyof Message]: Message[K] | null;
};

// Convert to getters
type MessageGetters = {
  [K in keyof Message as `get${Capitalize<K>}`]: () => Message[K];
};
```

### Conditional Types

```typescript
// Extract array element type
type ElementType<T> = T extends (infer U)[] ? U : never;

type MessageType = ElementType<Message[]>;
// Type: Message

// Check if type is optional
type IsOptional<T, K extends keyof T> = 
  undefined extends T[K] ? true : false;

type ReadIsOptional = IsOptional<Message, 'read'>;
// Type: true
```

---

## Type Best Practices

### 1. Prefer Interfaces for Objects

```typescript
// Good - Interface
interface Message {
  id: number;
  subject: string;
}

// OK - Type alias
type Message = {
  id: number;
  subject: string;
};
```

### 2. Use Type Inference

```typescript
// Good - Let TypeScript infer
const messages = getMessages();

// Unnecessary - Explicit type when inferred
const messages: Message[] = getMessages();
```

### 3. Avoid `any`

```typescript
// Bad
function processData(data: any) {
  return data.value;
}

// Good
function processData(data: unknown) {
  if (isMessage(data)) {
    return data.subject;
  }
}
```

### 4. Use Union Types for Constants

```typescript
// Bad
let status: string = 'loading';

// Good
let status: 'loading' | 'success' | 'error' = 'loading';
```

### 5. Generic Constraints

```typescript
// Bad - Too generic
function getId<T>(item: T): any {
  return item.id;  // Error: property 'id' doesn't exist
}

// Good - Constrained generic
function getId<T extends { id: number }>(item: T): number {
  return item.id;  // OK
}
```

---

## Type Configuration

### tsconfig.json

Key TypeScript compiler options for this project:

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "esnext",
    "strict": true,
    "jsx": "preserve",
    "moduleResolution": "node",
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "forceConsistentCasingInFileNames": true,
    "useDefineForClassFields": true,
    "sourceMap": true,
    "baseUrl": ".",
    "types": ["webpack-env", "jest"],
    "paths": {
      "@/*": ["src/*"]
    },
    "lib": ["esnext", "dom", "dom.iterable", "scripthost"]
  }
}
```

#### Key Options Explained

- **`strict: true`** - Enables all strict type checking options
- **`noImplicitAny`** - Error on expressions with implied `any` type
- **`strictNullChecks`** - `null` and `undefined` have their own types
- **`strictFunctionTypes`** - Stricter function parameter checking
- **`paths`** - Path mapping for `@/` imports

---

## Resources

- **[TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)** - Official TypeScript docs
- **[Vue 3 TypeScript Guide](https://vuejs.org/guide/typescript/overview.html)** - Vue + TypeScript
- **[Ionic Vue Types](https://ionicframework.com/docs/vue/overview)** - Ionic component types

---

**Last Updated:** 2025-10-30  
**Version:** 1.0.0
