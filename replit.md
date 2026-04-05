# Workspace

## Overview

This project is a pnpm workspace monorepo using TypeScript, designed to manage the KKH Booking System. It comprises a React + Vite frontend (`artifacts/web`) and an Express 5 API server (`artifacts/api-server`).

The system streamlines various booking-related operations, including:
- **Booking Management**: A multi-stage approval workflow for new bookings, editing existing bookings, and managing booking drafts.
- **User and Permissions Management**: Role-based access control integrated with Google Sheets and a dedicated database, along with a user registration and approval process.
- **Reporting and Analytics**: Dashboards, expiry reports, and activity logs for comprehensive oversight.
- **Customer Relationship Management (CRM)**: An inquiry module for managing the sales pipeline, including tour calendars and agent assignment.
- **Third-Party Integrations**: Seamless integration with Google Sheets, Google Drive, WhatsApp (Interakt), and external APIs for services like insurance (Asego) and hotel quotations (AI-powered parsing).
- **Communication and Alerts**: Notice board for internal communication and WhatsApp notifications for critical events like new registrations, approvals, and rejections.

The project aims to provide a robust, efficient, and scalable platform for KKH's travel booking and operational needs, enhancing both internal workflows and customer service.

## User Preferences

I want iterative development. Ask before making major changes. I prefer detailed explanations.

## System Architecture

The project is structured as a pnpm monorepo.

**Core Technologies:**
- **Monorepo Tool**: pnpm workspaces
- **Node.js**: v24
- **TypeScript**: v5.9
- **API Framework**: Express v5
- **Database**: PostgreSQL with Drizzle ORM
- **Frontend**: React with Vite
- **Validation**: Zod (v4) and `drizzle-zod`
- **API Codegen**: Orval (from OpenAPI spec)
- **Bundler**: esbuild (for CJS bundle)
- **UI/UX**: The frontend (`artifacts/web`) includes components like `BookingWizard`, `PassengerCard`, `SheetsPanel`, `EditForm`, `Dashboard` (using Recharts), `ExpiryReport`, `TodaysBookings`, `ActivityLog`, `NoticeBanner`, `TourCalendar`, `InquiryModule`, `InsurancePage`, `MyHotelQuotes`, `NewHotelQuote`, `HotelQuoteView`, and `HotelQuoteImageCard`. The design incorporates badges for status indications, warning banners for quality checks or duplicates, and a multi-step UI for complex workflows like insurance.

**Monorepo Structure:**
- `artifacts/`: Contains deployable applications (e.g., `api-server`).
- `lib/`: Houses shared libraries (e.g., `api-spec`, `api-client-react`, `api-zod`, `db`).
- `scripts/`: Utility scripts for various tasks.

**TypeScript & Composite Projects:**
- All packages extend `tsconfig.base.json` with `composite: true`.
- Root `tsconfig.json` lists all packages as project references for correct cross-package type resolution and build order (`tsc --build --emitDeclarationOnly`).

**Key Features & Implementations:**

**Booking Workflow:**
- **New Booking:** Multi-stage approval process (Sales → Accounts → Admin) with WhatsApp alerts and database persistence (`pending_bookings`). Permissions are role-based.
- **Editing Existing:** Search functionality leading to an `EditForm` with Google Drive upload integration.
- **Draft Auto-save:** Utilizes `lib/draft-storage.ts` for saving progress on form changes.

**User and Permissions:**
- **Authentication**: Google OAuth with role-based permissions stored in `role_permissions` and `managed_users` tables, falling back to Google Sheets (`Revamp Sheet`).
- **User Registration**: New users register via a dedicated flow with document uploads to Google Drive, WhatsApp notifications, and Super Admin approval.
- **Permission Management**: Super Admins can manage roles and permissions through API endpoints for `role-permissions`, `managed-users`, and `user-overrides`.

**Reporting and Alerts:**
- **Dashboard**: Visualizes bookings, edits, and staff activity using Recharts.
- **Expiry Report**: Generates a CSV of passport expiry statuses from multiple sheets.
- **Today's Bookings**: Displays passengers departing today.
- **Activity Log**: Provides a full audit trail with filters.
- **Notice Board**: Displays priority-sorted notices fetched from `/api/notices`, with user acknowledgment/dismissal and admin management features.
- **Passport Expiry/Image Quality**: Utilities (`lib/passport-utils.ts`, `lib/image-quality.ts`) provide warnings.

**CRM (Inquiry Module):**
- **Inquiry Pipeline**: Create, assign, action, and transfer inquiries using `inquiries` and `inquiry_actions` database tables.
- **Tour Calendar**: Displays tour departures, merging data from `pending_bookings`, `tour_schedule`, and `itinerary_vault`. Includes month/list views, region filters, and admin schedule management.
- **Multi-branch System**: Inquiries are assigned based on branch, with specific viewing permissions for system admins, branch managers, and regular staff.

**API Server (`artifacts/api-server`):**
- **Routes**: Organised by domain (sheets, drive, logs, passport, auth, inquiry, insurance, hotel-quotes).
- **Database Tables**: `activity_logs`, `inquiries`, `inquiry_actions`, `notices`, `notice_reads`, `managed_users`, `role_permissions`, `user_permission_overrides`, `user_registrations`, `insurance_policies`, `hotel_quotes`.
- **Google Sheets Interaction**: Uses `getUncachableGoogleSheetsClient` to ensure fresh data.

## External Dependencies

- **Google Services**:
    - **Google OAuth**: For user authentication.
    - **Google Sheets API**: For primary data storage and configuration (e.g., "Revamp Sheet" with Users, Sales, Destinations tabs; specific sheets for Americas & Asia, Africa, Europe, Aus & NZ).
    - **Google Drive API**: For document uploads (e.g., user registrations, EditForm attachments) and file previews.
- **WhatsApp (Interakt API)**: For sending notifications (e.g., new registrations, approval/rejection alerts, booking stage changes).
- **Asego (ICICI Lombard) External B2B API**: For insurance policy issuance and plan fetching.
- **Open-Meteo Archive API**: For fetching historical temperature data (3-year average) for hotel quotation module.
- **OpenAI API (GPT-4o-mini, GPT-4o)**: For AI-powered hotel data extraction (single hotel parsing, bulk table parsing from images). Configured via `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL`.
- **PostgreSQL Database**: Persistent data storage, managed by Drizzle ORM.