# Component Reference Guide

Detailed reference for all Vue components in the application.

---

## Table of Contents

1. [MessageListItem](#messagelistitem)
2. [HomePage](#homepage)
3. [ViewMessagePage](#viewmessagepage)
4. [App (Root Component)](#app-root-component)

---

## MessageListItem

### Overview

A reusable list item component that displays a message summary with sender information, subject, preview text, and read status indicator.

### File Location
`src/components/MessageListItem.vue`

### Component Signature

```typescript
{
  name: 'MessageListItem',
  props: {
    message?: Message
  },
  methods: {
    isIos(): boolean
  }
}
```

### Props

#### `message` (optional)

- **Type:** `Object (Message)`
- **Required:** No
- **Default:** `undefined`
- **Description:** The message object to display

**Message Interface:**
```typescript
interface Message {
  fromName: string;   // Sender name
  subject: string;    // Message subject
  date: string;       // Display date
  id: number;         // Unique ID
  read?: boolean;     // Read status
}
```

### Methods

#### `isIos()`

Detects if the app is running on iOS platform.

**Returns:** `boolean`

**Usage:**
```typescript
if (this.isIos()) {
  // Show iOS-specific UI elements
}
```

### Visual Features

#### Read Status Indicator
- **Unread:** Blue dot on the left
- **Read:** Gray/transparent dot

#### Date Display
- Right-aligned next to sender name
- Shows chevron icon on iOS only

#### Text Truncation
- Subject and preview text truncate with ellipsis
- Ensures content fits within item bounds

### Usage Examples

#### Basic Usage

```vue
<template>
  <ion-list>
    <MessageListItem :message="message" />
  </ion-list>
</template>

<script lang="ts">
import MessageListItem from '@/components/MessageListItem.vue';
import { getMessage } from '@/data/messages';

export default {
  components: { MessageListItem },
  data() {
    return {
      message: getMessage(0)
    };
  }
};
</script>
```

#### Multiple Messages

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

#### With Custom Actions

```vue
<template>
  <ion-item-sliding v-for="message in messages" :key="message.id">
    <MessageListItem :message="message" />
    
    <ion-item-options side="end">
      <ion-item-option color="danger" @click="deleteMessage(message)">
        Delete
      </ion-item-option>
    </ion-item-options>
  </ion-item-sliding>
</template>
```

### Styling

#### CSS Custom Properties

The component uses these Ionic CSS custom properties:

- `--ion-color-primary`: Unread message dot color
- `--padding-start`: Left padding of the item
- `--inner-padding-end`: Right padding of the item

#### Customization Example

```vue
<template>
  <MessageListItem :message="message" class="custom-message" />
</template>

<style scoped>
.custom-message {
  --ion-color-primary: #ff6b6b;
}

.custom-message ion-label h2 {
  color: #2c3e50;
  font-size: 18px;
}
</style>
```

### Accessibility

- Uses semantic HTML structure
- Proper heading hierarchy (h2, h3)
- ARIA labels from Ionic components
- Keyboard navigation support via `routerLink`

### Platform Differences

| Feature | iOS | Android |
|---------|-----|---------|
| Chevron Icon | ✅ Shown | ❌ Hidden |
| Back Button Text | "Inbox" | None |
| Note Margin | 8px | 14px |

---

## HomePage

### Overview

The main inbox view that displays a list of all messages with pull-to-refresh functionality and collapsible header.

### File Location
`src/views/HomePage.vue`

### Component Signature

```typescript
{
  name: 'HomePage',
  data(): {
    messages: Message[]
  },
  methods: {
    refresh(ev: CustomEvent): void
  }
}
```

### Data Properties

#### `messages`

- **Type:** `Message[]`
- **Description:** Array of all messages loaded from data store
- **Initialization:** Calls `getMessages()` on component creation

### Methods

#### `refresh(ev: CustomEvent)`

Handles the pull-to-refresh gesture.

**Parameters:**
- `ev` (CustomEvent): Ionic refresh event object

**Behavior:**
1. Waits 3 seconds (simulated async operation)
2. Calls `ev.detail.complete()` to hide refresh indicator

**Example Enhancement:**

```typescript
async refresh(ev: CustomEvent) {
  try {
    // Reload data
    this.messages = getMessages();
    
    // Show success message
    console.log('Messages refreshed');
  } catch (error) {
    console.error('Refresh failed:', error);
  } finally {
    ev.detail.complete();
  }
}
```

### Features

#### Pull-to-Refresh
Drag down from the top to refresh message list

```vue
<ion-refresher slot="fixed" @ionRefresh="refresh($event)">
  <ion-refresher-content></ion-refresher-content>
</ion-refresher>
```

#### Collapsible Header
Large title that shrinks when scrolling (iOS-style)

```vue
<ion-header collapse="condense">
  <ion-toolbar>
    <ion-title size="large">Inbox</ion-title>
  </ion-toolbar>
</ion-header>
```

#### Message List
Displays all messages using MessageListItem component

```vue
<ion-list>
  <MessageListItem 
    v-for="message in messages" 
    :key="message.id" 
    :message="message" 
  />
</ion-list>
```

### Usage Examples

#### Navigate to HomePage

```typescript
// Using router
import { useRouter } from 'vue-router';

const router = useRouter();
router.push('/home');

// Or by name
router.push({ name: 'Home' });
```

#### Extend with Search

```vue
<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Inbox</ion-title>
      </ion-toolbar>
      <ion-toolbar>
        <ion-searchbar 
          v-model="searchText" 
          @ionInput="filterMessages"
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
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
export default {
  data() {
    return {
      messages: getMessages(),
      searchText: '',
      filteredMessages: []
    };
  },
  mounted() {
    this.filteredMessages = this.messages;
  },
  methods: {
    filterMessages(ev: CustomEvent) {
      const query = ev.detail.value.toLowerCase();
      this.filteredMessages = this.messages.filter(m => 
        m.fromName.toLowerCase().includes(query) ||
        m.subject.toLowerCase().includes(query)
      );
    }
  }
};
</script>
```

### Route Configuration

```typescript
{
  path: '/home',
  name: 'Home',
  component: HomePage
}
```

---

## ViewMessagePage

### Overview

Displays the full content of a single message with sender information, back navigation, and platform-aware UI elements.

### File Location
`src/views/ViewMessagePage.vue`

### Component Signature

```typescript
{
  name: 'ViewMessagePage',
  data(): {
    personCircle: string,
    getBackButtonText(): string
  },
  setup(): {
    message: Message | undefined
  }
}
```

### Setup (Composition API)

Uses Vue 3 Composition API to retrieve message from route parameters.

```typescript
setup() {
  const route = useRoute();
  const message = getMessage(parseInt(route.params.id as string, 10));
  return { message };
}
```

**Returns:**
- `message`: The message object or undefined if not found

### Data Properties

#### `personCircle`

- **Type:** `string`
- **Value:** Ionicons person-circle icon
- **Usage:** Displayed as sender avatar

#### `getBackButtonText()`

- **Type:** `Function`
- **Returns:** `string`
- **Behavior:** Returns "Inbox" on iOS, empty string on other platforms

### Features

#### Back Navigation

```vue
<ion-back-button 
  :text="getBackButtonText()" 
  default-href="/"
></ion-back-button>
```

#### Sender Information

Displays sender name, date, and recipient with icon:

```vue
<ion-item>
  <ion-icon :icon="personCircle" color="primary"></ion-icon>
  <ion-label class="ion-text-wrap">
    <h2>
      {{ message.fromName }}
      <span class="date">
        <ion-note>{{ message.date }}</ion-note>
      </span>
    </h2>
    <h3>To: <ion-note>Me</ion-note></h3>
  </ion-label>
</ion-item>
```

#### Message Content

Subject and body with proper padding:

```vue
<div class="ion-padding">
  <h1>{{ message.subject }}</h1>
  <p>{{ message.body }}</p>
</div>
```

### Usage Examples

#### Navigate to Message

```typescript
// Using router
import { useRouter } from 'vue-router';

const router = useRouter();
const messageId = 5;

router.push(`/message/${messageId}`);
```

#### With Route Guard

```typescript
// In router/index.ts
router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/message/')) {
    const id = parseInt(to.params.id as string, 10);
    const message = getMessage(id);
    
    if (!message) {
      // Redirect if message doesn't exist
      next('/home');
    } else {
      next();
    }
  } else {
    next();
  }
});
```

#### Mark as Read on View

```vue
<script lang="ts">
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { getMessage } from '@/data/messages';

export default {
  setup() {
    const route = useRoute();
    const messageId = parseInt(route.params.id as string, 10);
    const message = getMessage(messageId);
    
    onMounted(() => {
      // Mark message as read when viewed
      if (message && !message.read) {
        message.read = true;
      }
    });
    
    return { message };
  }
};
</script>
```

### Route Configuration

```typescript
{
  path: '/message/:id',
  component: ViewMessagePage
}
```

**URL Examples:**
- `/message/0` - View first message
- `/message/5` - View message with ID 5

### Styling

Custom scoped styles for:
- Transparent background for message item
- Proper spacing and margins
- Icon sizing (42px)
- Bold subject line
- Line height for readability

---

## App (Root Component)

### Overview

The root application component that provides the basic Ionic app structure and router outlet.

### File Location
`src/App.vue`

### Component Signature

```typescript
{
  name: 'App',
  components: {
    IonApp,
    IonRouterOutlet
  }
}
```

### Template Structure

```vue
<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>
```

### Purpose

- **IonApp:** Root Ionic container that provides platform detection and styling
- **IonRouterOutlet:** Router view that renders matched route components

### Usage

The App component is automatically used in `main.ts`:

```typescript
import { createApp } from 'vue';
import App from './App.vue';

const app = createApp(App)
  .use(IonicVue)
  .use(router);

router.isReady().then(() => {
  app.mount('#app');
});
```

---

## Component Testing

### Unit Testing Example

```typescript
import { mount } from '@vue/test-utils';
import MessageListItem from '@/components/MessageListItem.vue';

describe('MessageListItem', () => {
  it('renders message information', () => {
    const message = {
      id: 1,
      fromName: 'Test User',
      subject: 'Test Subject',
      date: 'Today',
      read: false
    };
    
    const wrapper = mount(MessageListItem, {
      props: { message }
    });
    
    expect(wrapper.text()).toContain('Test User');
    expect(wrapper.text()).toContain('Test Subject');
  });
  
  it('shows unread indicator', () => {
    const message = {
      id: 1,
      fromName: 'Test',
      subject: 'Test',
      date: 'Today',
      read: false
    };
    
    const wrapper = mount(MessageListItem, {
      props: { message }
    });
    
    expect(wrapper.find('.dot-unread').exists()).toBe(true);
  });
});
```

---

## Best Practices

### 1. Always Provide Keys

```vue
<!-- Good -->
<MessageListItem 
  v-for="message in messages" 
  :key="message.id" 
  :message="message" 
/>

<!-- Bad -->
<MessageListItem 
  v-for="message in messages" 
  :message="message" 
/>
```

### 2. Check for Undefined

```typescript
// Good
if (message) {
  displayMessage(message);
}

// Bad
displayMessage(message); // Might be undefined!
```

### 3. Use Computed Properties

```typescript
// Good
computed: {
  unreadCount() {
    return this.messages.filter(m => !m.read).length;
  }
}

// Bad - recalculates on every access
methods: {
  getUnreadCount() {
    return this.messages.filter(m => !m.read).length;
  }
}
```

### 4. Platform-Specific Code

```typescript
// Good - Reactive to platform
const isIos = () => {
  return window.Ionic?.mode === 'ios';
};

// Use in template
<ion-icon v-if="isIos()" :icon="chevronForward"></ion-icon>
```

---

## Additional Resources

- **[API Documentation](./API_DOCUMENTATION.md)** - Complete API reference
- **[Quick Reference](./QUICK_REFERENCE.md)** - Quick lookup guide
- **[Ionic Vue Components](https://ionicframework.com/docs/vue/overview)** - Official Ionic docs
- **[Vue 3 Guide](https://vuejs.org/guide/introduction.html)** - Vue documentation

---

**Last Updated:** 2025-10-30  
**Version:** 1.0.0
