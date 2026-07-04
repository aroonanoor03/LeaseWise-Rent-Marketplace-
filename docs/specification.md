# LeaseWise – Rental Marketplace Backend Specification

**Role:** Senior Backend Engineer (10+ years experience), Python Architect
**Tech Stack:** FastAPI + PostgreSQL + SQLAlchemy + Alembic + JWT + Cloud Storage

---

# 1. Authentication & User System
- Email + Password sign-up
- Login with JWT tokens (Access + Refresh)
- Forget/Reset password
- Roles: `admin`, `renter`, `lister`
- KYC/Verification fields
- User activity logs & Security logs

# 2. Listings Module
- Create/Edit/Soft-delete listings
- Multiple images
- Categories & Nested categories
- Availability schedule
- Pricing (Day/Week/Month), Security deposit
- Delivery/Pickup options
- Auto-generated slug

# 3. Categories Module
- CRUD Categories
- Nested categories (parent-child)
- Category images & Custom fields

# 4. Booking & Availability Engine
- Check availability (prevent double booking)
- Pricing Logic: Per day/week/month
- Auto-calculate: Delivery fee (Maps API), Insurance, Platform fee, Taxes, Security deposit
- Statuses: `pending`, `approved`, `rejected`, `active`, `completed`, `cancelled`, `refunded`

# 5. Payments & Finance Engine
- Platform fee, Lister earnings, Insurance fee logic
- Payout ledger & Withdrawal tracking
- Transaction recording & Refunds
- Future: Stripe/PayPal integration

# 6. Delivery/Pickup System
- Delivery/Pickup toggle
- Charge per km & Max radius (Maps API)
- Admin default rates

# 7. Handover Checklist
- Condition photos (timestamped) at Start & Return
- Dispute triggering on mismatch

# 8. Damage/Issue Reporting
- Renter/Lister can report damage/missing parts/late return
- Admin dispute review

# 9. Messaging Module
- Real-time chat (after booking approved)
- Message persistence

# 10. Reviews & Ratings
- 2-way rating (Renter <-> Lister)
- Item rating
- Admin moderation

# 11. Admin Panel Backend
- **Users**: View, Suspend, Reset PW, Verify
- **Listings**: Approve/Reject, Feature, Edit
- **Bookings**: History, Disputes, Cancel, Fee adjustment
- **Finance**: Revenue reports, Profit analysis (Platform/Insurance/Delivery), Lister earnings, CSV Export
- **Analytics**: User growth, Booking stats, Top categories/listers, Peak hours

# 12. Notifications System
- Email, In-app, Push
- Triggers: Booking status changes, Payments, Messages, Disputes

# 13. Search & Filters
- Keyword, Category, Location, Price, Date, Ratings, Delivery
- Sorting: Price, Newest, Best rated

# 14. Database (PostgreSQL)
- Tables: Users, Listings, Categories, Images, Bookings, Payments, Payouts, Notifications, Reviews, Messages, Disputes, Availability, Logs, Settings

---

# Folder Structure
```
app/
│── main.py
│── config.py
│── database.py
│── core/
│   ├── security.py
│   ├── jwt.py
│── models/
│── schemas/
│── routers/
│── services/
│── utils/
│── migrations/ (Alembic)
```
