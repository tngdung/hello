# API Documentation

Comprehensive documentation for the Ionic Vue Message Inbox application.

## Table of Contents

1. [Overview](#overview)
2. [Data Layer](#data-layer)
3. [Components](#components)
4. [Views](#views)
5. [Router Configuration](#router-configuration)
6. [Application Setup](#application-setup)
7. [Usage Examples](#usage-examples)

---

## Overview

This is an Ionic Vue 3 application built with TypeScript that provides a message inbox interface. The application demonstrates:

- Message listing with pull-to-refresh functionality
- Individual message viewing
- Responsive design with iOS and Android platform adaptations
- Vue 3 Composition API and Options API usage

**Technology Stack:**
- Vue 3.2.21
- Ionic Vue 6.0.0
- TypeScript 4.3.5
- Vue Router 4.0.12
- Capacitor 3.6.0

---

## Data Layer

### Module: `src/data/messages.ts`

The data layer provides message data management and retrieval functions.

#### Interfaces

##### `Message`

Represents a single message object.

```typescript
interface Message {
  fromName: string;  // Sender's name
  subject: string;   // Message subject line
  date: string;      // Display date (e.g., "9:32 AM", "Yesterday")
  id: number;        // Unique message identifier
  read?: boolean;    // Optional: Read status indicator
}
```

**Properties:**
- `fromName` (string): The name of the message sender
- `subject` (string): The subject line of the message
- `date` (string): Human-readable date/time string
- `id` (number): Unique identifier for the message
- `read` (boolean, optional): Indicates whether the message has been read

#### Functions

##### `getMessages(): Message[]`

Retrieves all messages from the data store.

**Returns:** `Message[]` - Array of all message objects

**Usage Example:**

```typescript
import { getMessages } from '@/data/messages';

const allMessages = getMessages();
console.log(`Total messages: ${allMessages.length}`);
```

**Use Cases:**
- Displaying the inbox message list
- Getting message count
- Filtering or searching through messages

---

##### `getMessage(id: number): Message | undefined`

Retrieves a single message by its ID.

**Parameters:**
- `id` (number): The unique identifier of the message

**Returns:** `Message | undefined` - The message object if found, otherwise undefined

**Usage Example:**

```typescript
import { getMessage } from '@/data/messages';

const message = getMessage(3);
if (message) {
  console.log(`From: ${message.fromName}`);
  console.log(`Subject: ${message.subject}`);
} else {
  console.log('Message not found');
}
```

**Use Cases:**
- Viewing a specific message
- Validating message existence
- Retrieving message details for operations

---

## Components

### Component: `MessageListItem`

**File:** `src/components/MessageListItem.vue`

A list item component that displays a summary of a message in the inbox view.

#### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `message` | `Object (Message)` | No | The message object to display |

#### Component Interface

```typescript
interface MessageListItem {
  name: 'MessageListItem';
  props: {
    message?: Message;
  };
  methods: {
    isIos(): boolean;
  };
}
```

#### Methods

##### `isIos(): boolean`

Determines if the application is running on iOS platform.

**Returns:** `boolean` - True if running on iOS, false otherwise

**Internal Usage:**
- Conditionally displays the chevron forward icon on iOS
- Adapts UI elements based on platform

#### Features

- **Visual Read Indicator:** Displays a blue dot for unread messages
- **Platform Adaptation:** Shows chevron icon on iOS only
- **Router Integration:** Navigates to message detail when clicked
- **Responsive Layout:** Text truncation for long message previews

#### Usage Example

```vue
<template>
  <ion-list>
    <MessageListItem 
      v-for="message in messages" 
      :key="message.id" 
      :message="message" 
    />
  </ion-list>
</template>

<script lang="ts">
import MessageListItem from '@/components/MessageListItem.vue';
import { getMessages } from '@/data/messages';

export default {
  components: { MessageListItem },
  data() {
    return {
      messages: getMessages()
    };
  }
};
</script>
```

#### Styling

The component includes scoped styles for:
- Custom padding and margins
- Unread message indicator (blue dot)
- Date/time display alignment
- Text overflow handling
- Responsive spacing

**CSS Custom Properties:**
- `--ion-color-primary`: Used for unread message indicator

---

## Views

### View: `HomePage`

**File:** `src/views/HomePage.vue`

The main inbox view that displays a list of all messages with pull-to-refresh functionality.

#### Component Interface

```typescript
interface HomePage {
  name: 'HomePage';
  data(): {
    messages: Message[];
  };
  methods: {
    refresh(ev: CustomEvent): void;
  };
}
```

#### Data Properties

| Property | Type | Description |
|----------|------|-------------|
| `messages` | `Message[]` | Array of all messages to display |

#### Methods

##### `refresh(ev: CustomEvent): void`

Handles the pull-to-refresh gesture.

**Parameters:**
- `ev` (CustomEvent): The Ionic refresh event object

**Behavior:**
- Simulates a 3-second refresh delay
- Calls `ev.detail.complete()` to end the refresh animation

**Usage:**

```vue
<ion-refresher slot="fixed" @ionRefresh="refresh($event)">
  <ion-refresher-content></ion-refresher-content>
</ion-refresher>
```

#### Features

- **Message List Display:** Shows all messages using MessageListItem component
- **Pull-to-Refresh:** Allows users to refresh the message list
- **Collapsible Header:** Large title that collapses on scroll (iOS-style)
- **Fullscreen Content:** Utilizes full device screen including safe areas

#### Usage Example

```vue
<!-- HomePage is used as a route component -->
<template>
  <router-view />
</template>
```

**Programmatic Navigation:**

```typescript
import { useRouter } from 'vue-router';

const router = useRouter();
router.push('/home');
```

#### Route Configuration

```typescript
{
  path: '/home',
  name: 'Home',
  component: HomePage
}
```

---

### View: `ViewMessagePage`

**File:** `src/views/ViewMessagePage.vue`

Displays the full content of a single message with sender information.

#### Component Interface

```typescript
interface ViewMessagePage {
  name: 'ViewMessagePage';
  data(): {
    personCircle: string;
    getBackButtonText(): string;
  };
  setup(): {
    message: Message | undefined;
  };
}
```

#### Setup (Composition API)

The component uses Vue 3's Composition API in the `setup()` function:

**Returns:**
- `message` (Message | undefined): The message object retrieved from route params

**Implementation:**

```typescript
setup() {
  const route = useRoute();
  const message = getMessage(parseInt(route.params.id as string, 10));
  return { message };
}
```

#### Data Properties

| Property | Type | Description |
|----------|------|-------------|
| `personCircle` | `string` | Ionicons icon for user avatar |
| `getBackButtonText` | `Function` | Returns platform-specific back button text |

#### Methods

##### `getBackButtonText(): string`

Determines the back button text based on the platform.

**Returns:** 
- `"Inbox"` on iOS
- `""` (empty string) on Android/other platforms

**Platform Detection:**

```typescript
getBackButtonText: () => {
  const win = window as any;
  const mode = win && win.Ionic && win.Ionic.mode;
  return mode === 'ios' ? 'Inbox' : '';
}
```

#### Features

- **Route Parameters:** Extracts message ID from URL
- **Message Display:** Shows sender name, date, subject, and content
- **Back Navigation:** Platform-aware back button
- **User Avatar:** Displays person icon for sender
- **Conditional Rendering:** Shows content only when message exists

#### Usage Example

**Programmatic Navigation:**

```typescript
import { useRouter } from 'vue-router';

const router = useRouter();
const messageId = 5;

// Navigate to specific message
router.push(`/message/${messageId}`);
```

**Template Usage:**

```vue
<!-- Using router-link -->
<ion-item :routerLink="`/message/${message.id}`">
  {{ message.subject }}
</ion-item>
```

#### Route Configuration

```typescript
{
  path: '/message/:id',
  component: ViewMessagePage
}
```

**Route Parameters:**
- `id` (string): The message ID as a URL parameter

---

## Router Configuration

### Module: `src/router/index.ts`

Configures the application's routing using Vue Router and Ionic Vue Router.

#### Routes

| Path | Name | Component | Description |
|------|------|-----------|-------------|
| `/` | - | - | Redirects to `/home` |
| `/home` | `Home` | `HomePage` | Main inbox view |
| `/message/:id` | - | `ViewMessagePage` | Individual message view |

#### Router Instance

```typescript
const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});
```

**Configuration:**
- **History Mode:** HTML5 history mode using `createWebHistory`
- **Base URL:** Uses `process.env.BASE_URL` for deployment flexibility

#### Usage Examples

##### Basic Navigation

```typescript
import { useRouter } from 'vue-router';

const router = useRouter();

// Navigate to home
router.push('/home');
router.push({ name: 'Home' });

// Navigate to specific message
router.push(`/message/3`);

// Navigate back
router.back();
```

##### Navigation with Route Guards

```typescript
router.beforeEach((to, from, next) => {
  // Add authentication or validation logic
  if (to.path.startsWith('/message/')) {
    const messageId = parseInt(to.params.id as string);
    const message = getMessage(messageId);
    
    if (!message) {
      // Redirect to home if message doesn't exist
      next('/home');
    } else {
      next();
    }
  } else {
    next();
  }
});
```

##### Using Route Parameters in Components

```typescript
import { useRoute } from 'vue-router';

export default {
  setup() {
    const route = useRoute();
    
    // Access route parameters
    const messageId = route.params.id;
    
    // Watch for route changes
    watch(() => route.params.id, (newId) => {
      console.log(`Message ID changed to: ${newId}`);
    });
    
    return { messageId };
  }
};
```

##### Template Router Links

```vue
<!-- Using routerLink prop (Ionic way) -->
<ion-item :routerLink="`/message/${message.id}`">
  {{ message.subject }}
</ion-item>

<!-- Using router-link component (Vue way) -->
<router-link :to="`/message/${message.id}`">
  {{ message.subject }}
</router-link>

<!-- Named route navigation -->
<ion-button :routerLink="{ name: 'Home' }">
  Go to Home
</ion-button>
```

---

## Application Setup

### Module: `src/main.ts`

The application entry point that initializes Vue, Ionic, and the router.

#### Initialization Sequence

```typescript
const app = createApp(App)
  .use(IonicVue)
  .use(router);
  
router.isReady().then(() => {
  app.mount('#app');
});
```

**Steps:**
1. Create Vue application instance with root component
2. Register Ionic Vue plugin
3. Register Vue Router
4. Wait for router to be ready
5. Mount application to DOM element `#app`

#### CSS Imports

The application imports essential Ionic CSS:

**Core CSS (Required):**
```typescript
import '@ionic/vue/css/core.css';
```

**Base CSS (Required):**
```typescript
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';
```

**Optional Utility CSS:**
```typescript
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/display.css';
```

**Custom Theme:**
```typescript
import './theme/variables.css';
```

#### Plugin Configuration

##### IonicVue Plugin

The `IonicVue` plugin provides:
- Ionic component registration
- Platform detection
- Hardware back button handling
- Status bar management
- Keyboard behavior

**Custom Configuration Example:**

```typescript
import { IonicVue } from '@ionic/vue';

const app = createApp(App);

app.use(IonicVue, {
  mode: 'md',  // Force Material Design mode
  animated: true,  // Enable animations
});
```

---

## Usage Examples

### Complete Feature Examples

#### Example 1: Adding a New Message to the Inbox

```typescript
// src/data/messages.ts
const messages: Message[] = [
  // ... existing messages
];

// Add new function to add messages
export const addMessage = (message: Omit<Message, 'id'>): Message => {
  const newMessage: Message = {
    ...message,
    id: messages.length,
  };
  messages.push(newMessage);
  return newMessage;
};

// Usage in component
import { addMessage } from '@/data/messages';

const newMessage = addMessage({
  fromName: 'John Doe',
  subject: 'Meeting Tomorrow',
  date: 'Just now',
  read: false
});
```

#### Example 2: Filtering Unread Messages

```vue
<template>
  <ion-list>
    <ion-list-header>
      <ion-label>Unread Messages</ion-label>
    </ion-list-header>
    <MessageListItem 
      v-for="message in unreadMessages" 
      :key="message.id" 
      :message="message" 
    />
  </ion-list>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import { getMessages } from '@/data/messages';
import MessageListItem from '@/components/MessageListItem.vue';

export default defineComponent({
  components: { MessageListItem },
  setup() {
    const messages = getMessages();
    
    const unreadMessages = computed(() => 
      messages.filter(m => m.read === false)
    );
    
    return { unreadMessages };
  }
});
</script>
```

#### Example 3: Search Functionality

```vue
<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Search Messages</ion-title>
      </ion-toolbar>
      <ion-toolbar>
        <ion-searchbar 
          v-model="searchQuery" 
          @ionInput="handleSearch"
          placeholder="Search by name or subject"
        ></ion-searchbar>
      </ion-toolbar>
    </ion-header>
    
    <ion-content>
      <ion-list>
        <MessageListItem 
          v-for="message in filteredMessages" 
          :key="message.id" 
          :message="message" 
        />
        <ion-item v-if="filteredMessages.length === 0">
          <ion-label>No messages found</ion-label>
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, 
         IonSearchbar, IonList, IonItem, IonLabel } from '@ionic/vue';
import { getMessages } from '@/data/messages';
import MessageListItem from '@/components/MessageListItem.vue';

export default defineComponent({
  components: {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonSearchbar, IonList, IonItem, IonLabel, MessageListItem
  },
  setup() {
    const messages = getMessages();
    const searchQuery = ref('');
    
    const filteredMessages = computed(() => {
      const query = searchQuery.value.toLowerCase().trim();
      
      if (!query) return messages;
      
      return messages.filter(m => 
        m.fromName.toLowerCase().includes(query) ||
        m.subject.toLowerCase().includes(query)
      );
    });
    
    const handleSearch = (event: CustomEvent) => {
      searchQuery.value = event.detail.value;
    };
    
    return { searchQuery, filteredMessages, handleSearch };
  }
});
</script>
```

#### Example 4: Message Actions (Delete, Archive)

```vue
<template>
  <ion-item-sliding>
    <MessageListItem :message="message" />
    
    <ion-item-options side="end">
      <ion-item-option color="danger" @click="deleteMessage(message.id)">
        <ion-icon slot="icon-only" :icon="trash"></ion-icon>
      </ion-item-option>
      <ion-item-option color="primary" @click="archiveMessage(message.id)">
        <ion-icon slot="icon-only" :icon="archive"></ion-icon>
      </ion-item-option>
    </ion-item-options>
  </ion-item-sliding>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonItemSliding, IonItemOptions, IonItemOption, IonIcon } from '@ionic/vue';
import { trash, archive } from 'ionicons/icons';
import MessageListItem from '@/components/MessageListItem.vue';

export default defineComponent({
  components: {
    IonItemSliding, IonItemOptions, IonItemOption, 
    IonIcon, MessageListItem
  },
  props: {
    message: Object
  },
  setup() {
    const deleteMessage = (id: number) => {
      // Implement delete logic
      console.log(`Deleting message ${id}`);
    };
    
    const archiveMessage = (id: number) => {
      // Implement archive logic
      console.log(`Archiving message ${id}`);
    };
    
    return { trash, archive, deleteMessage, archiveMessage };
  }
});
</script>
```

#### Example 5: Loading State with Skeleton Screens

```vue
<template>
  <ion-list>
    <!-- Show skeleton while loading -->
    <ion-item v-if="loading" v-for="n in 5" :key="n">
      <ion-thumbnail slot="start">
        <ion-skeleton-text animated></ion-skeleton-text>
      </ion-thumbnail>
      <ion-label>
        <h3><ion-skeleton-text animated style="width: 80%"></ion-skeleton-text></h3>
        <p><ion-skeleton-text animated style="width: 60%"></ion-skeleton-text></p>
      </ion-label>
    </ion-item>
    
    <!-- Show actual messages when loaded -->
    <MessageListItem 
      v-else
      v-for="message in messages" 
      :key="message.id" 
      :message="message" 
    />
  </ion-list>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue';
import { IonList, IonItem, IonLabel, IonThumbnail, IonSkeletonText } from '@ionic/vue';
import { getMessages } from '@/data/messages';
import MessageListItem from '@/components/MessageListItem.vue';

export default defineComponent({
  components: {
    IonList, IonItem, IonLabel, IonThumbnail, 
    IonSkeletonText, MessageListItem
  },
  setup() {
    const messages = ref([]);
    const loading = ref(true);
    
    onMounted(async () => {
      // Simulate async loading
      setTimeout(() => {
        messages.value = getMessages();
        loading.value = false;
      }, 1000);
    });
    
    return { messages, loading };
  }
});
</script>
```

#### Example 6: Marking Messages as Read

```typescript
// Add to src/data/messages.ts
export const markAsRead = (id: number): boolean => {
  const message = messages.find(m => m.id === id);
  if (message) {
    message.read = true;
    return true;
  }
  return false;
};

// Usage in ViewMessagePage
import { markAsRead } from '@/data/messages';

export default defineComponent({
  setup() {
    const route = useRoute();
    const messageId = parseInt(route.params.id as string, 10);
    const message = getMessage(messageId);
    
    // Mark as read when viewing
    onMounted(() => {
      if (messageId) {
        markAsRead(messageId);
      }
    });
    
    return { message };
  }
});
```

#### Example 7: Custom Refresh Logic

```typescript
// HomePage.vue - Enhanced refresh
methods: {
  async refresh(ev: CustomEvent) {
    try {
      // Fetch new messages from API
      // const newMessages = await fetchMessagesFromAPI();
      
      // Update local data
      this.messages = getMessages();
      
      // Show success message
      const toast = await toastController.create({
        message: 'Messages refreshed',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
      
    } catch (error) {
      console.error('Refresh failed:', error);
      
      const toast = await toastController.create({
        message: 'Failed to refresh messages',
        duration: 2000,
        color: 'danger'
      });
      await toast.present();
      
    } finally {
      ev.detail.complete();
    }
  }
}
```

#### Example 8: Route Guards for Message Validation

```typescript
// src/router/index.ts
import { getMessage } from '@/data/messages';

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
});

// Add navigation guard
router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/message/')) {
    const messageId = parseInt(to.params.id as string, 10);
    
    if (isNaN(messageId)) {
      // Invalid ID format
      next('/home');
      return;
    }
    
    const message = getMessage(messageId);
    if (!message) {
      // Message not found
      next('/home');
      return;
    }
  }
  
  next();
});

export default router;
```

---

## Best Practices

### 1. Type Safety

Always use TypeScript interfaces for data structures:

```typescript
import { Message } from '@/data/messages';

// Good
const message: Message = {
  id: 1,
  fromName: 'John Doe',
  subject: 'Hello',
  date: 'Today'
};

// Bad - no type checking
const message = {
  id: 1,
  name: 'John Doe'  // Wrong property name, no error!
};
```

### 2. Component Composition

Break down complex components into smaller, reusable pieces:

```typescript
// Good - Reusable MessageListItem
<MessageListItem :message="message" />

// Bad - Inline everything
<ion-item>
  <!-- 50 lines of template code -->
</ion-item>
```

### 3. Reactive Data Management

Use Vue 3's Composition API for complex state:

```typescript
import { ref, computed, watch } from 'vue';

const messages = ref([]);
const searchQuery = ref('');

const filteredMessages = computed(() => 
  messages.value.filter(m => 
    m.subject.includes(searchQuery.value)
  )
);

watch(searchQuery, (newQuery) => {
  console.log(`Searching for: ${newQuery}`);
});
```

### 4. Error Handling

Always handle potential errors and edge cases:

```typescript
const message = getMessage(id);

if (!message) {
  // Handle missing message
  router.push('/home');
  return;
}

// Proceed with message
displayMessage(message);
```

### 5. Platform Awareness

Use Ionic's platform detection for adaptive UIs:

```typescript
import { getPlatform } from '@ionic/vue';

const isIos = getPlatform() === 'ios';
const isAndroid = getPlatform() === 'android';
```

---

## Additional Resources

### Official Documentation

- [Vue 3 Documentation](https://vuejs.org/)
- [Ionic Framework Documentation](https://ionicframework.com/docs)
- [Ionic Vue Documentation](https://ionicframework.com/docs/vue/overview)
- [Vue Router Documentation](https://router.vuejs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

### Development Commands

```bash
# Install dependencies
npm install

# Serve development build
npm run serve

# Build for production
npm run build

# Run unit tests
npm run test:unit

# Run e2e tests
npm run test:e2e

# Lint code
npm run lint
```

### Project Structure

```
src/
├── App.vue                  # Root component
├── main.ts                  # Application entry point
├── components/              # Reusable components
│   └── MessageListItem.vue
├── views/                   # Page components
│   ├── HomePage.vue
│   └── ViewMessagePage.vue
├── data/                    # Data layer
│   └── messages.ts
├── router/                  # Routing configuration
│   └── index.ts
└── theme/                   # Custom styles
    └── variables.css
```

---

**Last Updated:** 2025-10-30  
**Version:** 1.0.0  
**Maintainer:** Development Team
