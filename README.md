# AI-First CRM HCP Module

A production-ready enterprise CRM system for Healthcare Professional (HCP) interactions with AI-powered assistance.

## Features

- **Authentication System**: Secure login with JWT tokens and session persistence
- **Dashboard**: Overview of all HCP interactions with filtering and pagination
- **Log Interaction**: Two-mode interaction logging:
  - Structured Form: Direct data entry with validation
  - AI Assistant: Conversational interface with automatic data extraction
- **Interaction Management**: View, edit, and track all HCP interactions
- **Settings**: User preferences and theme customization
- **Notifications**: Real-time feedback for user actions
- **Responsive Design**: Mobile-friendly interface with dark mode support

## Tech Stack

- **Frontend**: Next.js 16 with App Router
- **State Management**: Redux Toolkit + Redux Persist
- **Form Validation**: React Hook Form + Zod
- **API Communication**: Axios with JWT interceptors
- **UI Components**: shadcn/ui with Tailwind CSS
- **Icons**: Lucide React

## Project Structure

```
app/
├── (auth)/
│   ├── login/          # Login page
│   └── layout.tsx      # Auth layout
├── dashboard/
│   ├── page.tsx        # Main dashboard
│   ├── layout.tsx      # Dashboard layout
│   └── settings/       # Settings page
├── interactions/
│   ├── new/            # Create interaction
│   └── [id]/           # View interaction detail
└── layout.tsx          # Root layout

components/
├── features/           # Feature-specific components
│   ├── Sidebar.tsx
│   ├── Navbar.tsx
│   ├── DashboardFilters.tsx
│   ├── InteractionsTable.tsx
│   ├── StructuredFormTab.tsx
│   ├── AIAssistantTab.tsx
│   └── ...
├── ui/                 # UI components
│   └── button.tsx
└── providers/          # Context providers
    ├── ReduxProvider.tsx
    ├── AuthProvider.tsx
    └── ErrorBoundary.tsx

store/
├── store.ts           # Redux store configuration
├── hooks.ts           # Redux hooks
└── slices/            # Redux slices
    ├── authSlice.ts
    ├── interactionSlice.ts
    ├── hcpSlice.ts
    ├── chatSlice.ts
    ├── dashboardSlice.ts
    └── uiSlice.ts

services/
├── api.ts             # Axios instance with interceptors

types/
└── index.ts           # Shared TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended package manager)

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local

# Run development server
pnpm dev
```

The application will be available at `http://localhost:3000`.

## Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Redux Store

The Redux store is configured with the following slices:

- **auth**: User authentication and session management
- **interaction**: HCP interactions CRUD operations
- **hcp**: Healthcare provider list management
- **chat**: AI assistant chat state
- **dashboard**: Dashboard filters and pagination
- **ui**: UI state (sidebar, theme, notifications)

## API Integration

The application uses Axios for API communication with the following features:

- **Request Interceptor**: Automatically adds JWT token to requests
- **Response Interceptor**: Handles 401 errors and token refresh
- **Error Handling**: Centralized error management

### Mock API Endpoints

The following endpoints are mocked for development:

- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/hcps` - Get all healthcare providers
- `GET /api/interactions` - Get interactions (paginated)
- `POST /api/interactions` - Create interaction
- `PUT /api/interactions/:id` - Update interaction
- `DELETE /api/interactions/:id` - Delete interaction

## Theming

The application uses Tailwind CSS v4 with the following design tokens:

- **Colors**: Primary, secondary, muted, destructive, etc.
- **Spacing**: 8px base unit with scaling
- **Typography**: Max 2 font families (body and monospace)
- **Radius**: Customizable border radius with 0.625rem base

## Development Guidelines

### Adding New Features

1. Create Redux slices for state management
2. Create feature components in `components/features/`
3. Add API service methods in `services/`
4. Create pages in `app/` directory
5. Use shadcn/ui components for consistency

### Form Validation

Use React Hook Form with Zod schemas:

```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

const { register, handleSubmit } = useForm({
  resolver: zodResolver(schema),
})
```

### Error Handling

- Use the `addNotification` action for user-facing errors
- Log errors to console in development
- Implement retry logic in API calls
- Use the ErrorBoundary for critical errors

## Testing

Mock data is provided for development and testing. To implement real API calls:

1. Replace mock responses in Redux thunks
2. Update API interceptor logic
3. Test error scenarios

## Deployment

### Production Build

```bash
pnpm build
pnpm start
```

### Environment Setup

Set appropriate environment variables for production:

```env
NEXT_PUBLIC_API_URL=https://api.example.com
NODE_ENV=production
```

## Support

For issues or questions, refer to:

- [Next.js Documentation](https://nextjs.org/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [React Hook Form Documentation](https://react-hook-form.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
