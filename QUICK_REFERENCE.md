# Quick Reference Guide

Quick access to commonly used APIs, components, and functions in the Ionic Vue Message Inbox application.

## 📚 Data API

### Import
```typescript
import { getMessages, getMessage } from '@/data/messages';
```

### Get All Messages
```typescript
const messages = getMessages(); // Message[]
```

### Get Single Message
```typescript
const message = getMessage(5); // Message | undefined
```

### Message Interface
```typescript
interface Message {
  fromName: string;
  subject: string;
  date: string;
  id: number;
  read?: boolean;
}
```

---

## 🧩 Components

### MessageListItem

**Import:**
```typescript
import MessageListItem from '@/components/MessageListItem.vue';
```

**Usage:**
```vue
<MessageListItem :message="message" />
```

**Props:**
- `message` (Object): Message object to display

---

## 🎯 Views

### HomePage - Message Inbox

**Route:** `/home`

**Features:**
- Displays all messages
- Pull-to-refresh
- Auto-navigation on click

**Usage:**
```typescript
router.push('/home');
```

### ViewMessagePage - Message Detail

**Route:** `/message/:id`

**Features:**
- Shows full message content
- Back navigation
- Sender information

**Usage:**
```typescript
router.push(`/message/${messageId}`);
```

---

## 🛣️ Router

### Import
```typescript
import { useRouter } from 'vue-router';
```

### Navigation
```typescript
const router = useRouter();

// Navigate to home
router.push('/home');

// Navigate to message
router.push(`/message/3`);

// Go back
router.back();
```

### Route Parameters
```typescript
import { useRoute } from 'vue-router';

const route = useRoute();
const id = route.params.id;
```

---

## 🔧 Common Patterns

### Display Message List
```vue
<ion-list>
  <MessageListItem 
    v-for="message in messages" 
    :key="message.id" 
    :message="message" 
  />
</ion-list>
```

### Filter Messages
```typescript
const unreadMessages = messages.filter(m => !m.read);
const todayMessages = messages.filter(m => m.date.includes('AM') || m.date.includes('PM'));
```

### Search Messages
```typescript
const search = (query: string) => {
  return messages.filter(m => 
    m.fromName.toLowerCase().includes(query.toLowerCase()) ||
    m.subject.toLowerCase().includes(query.toLowerCase())
  );
};
```

### Navigate to Message
```vue
<!-- In template -->
<ion-item :routerLink="`/message/${message.id}`">
  {{ message.subject }}
</ion-item>

<!-- In script -->
router.push(`/message/${message.id}`);
```

---

## 🎨 Ionic Components Used

### Common Imports
```typescript
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonNote,
  IonIcon,
  IonButton,
  IonBackButton,
  IonButtons,
  IonRefresher,
  IonRefresherContent
} from '@ionic/vue';
```

---

## 📱 Platform Detection

### Check iOS
```typescript
const isIos = () => {
  const win = window as any;
  return win && win.Ionic && win.Ionic.mode === 'ios';
};
```

### Import Ionic Platform
```typescript
import { getPlatform } from '@ionic/vue';

const platform = getPlatform(); // 'ios' | 'android' | 'web'
```

---

## 🎭 Vue 3 Patterns

### Composition API
```typescript
import { ref, computed, onMounted } from 'vue';

export default {
  setup() {
    const messages = ref([]);
    const loading = ref(true);
    
    const messageCount = computed(() => messages.value.length);
    
    onMounted(() => {
      messages.value = getMessages();
      loading.value = false;
    });
    
    return { messages, loading, messageCount };
  }
};
```

### Options API
```typescript
export default {
  data() {
    return {
      messages: []
    };
  },
  computed: {
    messageCount() {
      return this.messages.length;
    }
  },
  mounted() {
    this.messages = getMessages();
  }
};
```

---

## 🚀 Development Commands

```bash
# Start dev server
npm run serve

# Build for production
npm run build

# Run tests
npm run test:unit
npm run test:e2e

# Lint code
npm run lint
```

---

## 📖 Full Documentation

For complete documentation with detailed examples, see **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**

---

**Tip:** Keep this file open for quick reference while developing!
