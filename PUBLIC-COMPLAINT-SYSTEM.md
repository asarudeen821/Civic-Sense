# Public Complaint System - How It Works

## Overview
All complaints/issues reported by any user are **publicly visible to everyone** until they are resolved.

## Key Features

### 1. Public Visibility
- **All users can see all complaints** regardless of who reported them
- Complaints remain visible until status changes to "Resolved"
- No authentication required to view complaints
- Real-time updates for all users

### 2. Complaint Statuses
- **Pending**: Newly reported, awaiting assignment
- **In Progress**: Being worked on by authorities
- **Resolved**: Issue has been fixed (may be hidden from active view)

### 3. User Roles & Permissions

#### Citizens (All Users)
- ✅ View all public complaints
- ✅ Report new complaints
- ✅ Upvote/Support existing complaints
- ✅ Add comments to complaints
- ✅ Track complaint progress
- ✅ See who reported each issue
- ✅ View resolution timeline

#### Staff
- ✅ All citizen permissions
- ✅ Update complaint status
- ✅ Assign complaints to departments
- ✅ Add official responses
- ✅ Mark complaints as resolved

#### Admin
- ✅ All staff permissions
- ✅ Manage users
- ✅ View analytics
- ✅ Generate reports
- ✅ System configuration

### 4. Complaint Information Visible to All
Each complaint shows:
- Category (Pothole, Traffic Light, Garbage, etc.)
- Description
- Location (Map + Address)
- Priority Level (Critical, Major, Minor)
- Status (Pending, In Progress, Resolved)
- Reporter Name
- Report Date & Time
- Number of Upvotes/Support
- Comments from community
- Assigned Department (if any)
- Estimated Resolution Time (if available)
- Actual Resolution Date (when resolved)

### 5. Community Engagement
- Users can upvote complaints to show support
- Higher upvotes = Higher priority
- Users can add comments with additional information
- Users can track progress of any complaint
- Notifications when complaints in their area are updated

## How to Use

### For Citizens:
1. **View Complaints**: Open the map or dashboard to see all active complaints
2. **Report New Complaint**: Click "Report Issue" and fill in details
3. **Support Complaints**: Click upvote on complaints you want prioritized
4. **Add Information**: Comment on complaints with additional details
5. **Track Progress**: Monitor status updates on any complaint

### For Staff/Admin:
1. **Review Complaints**: See all pending complaints
2. **Assign to Department**: Assign complaints to appropriate teams
3. **Update Status**: Change status as work progresses
4. **Resolve**: Mark as resolved when fixed
5. **Communicate**: Add official updates for transparency

## API Endpoints

### Public Endpoints (No Auth Required)
- `GET /api/issues` - Get all public complaints
- `GET /api/issues?status=Pending,In Progress` - Filter by status
- `POST /api/issues` - Report new complaint
- `POST /api/issues/:id/upvote` - Support a complaint
- `POST /api/issues/:id/comments` - Add comment

### Protected Endpoints (Auth Required)
- `PUT /api/issues/:id` - Update complaint (Staff/Admin)
- `DELETE /api/issues/:id` - Delete complaint (Admin only)

## Benefits of Public System

1. **Transparency**: Everyone sees what's being reported and fixed
2. **Accountability**: Authorities are accountable to public
3. **Community Engagement**: Citizens can support important issues
4. **Avoid Duplicates**: Users can see if issue already reported
5. **Priority Management**: Popular issues get more attention
6. **Trust Building**: Open system builds public trust

## Privacy Considerations

- Reporter names are shown (builds accountability)
- Exact locations are shown (necessary for fixing issues)
- Users can report anonymously if needed
- Personal contact info is NOT shown publicly
- Only issue-related information is visible

## Starting the System

1. **Start Backend Server**:
   - Double-click `START-SERVER.bat`
   - Or run: `cd backend && node test-server.js`
   - Server runs on http://localhost:5000

2. **Start Frontend**:
   - Run: `cd frontend && npm start`
   - Opens on http://localhost:3000

3. **Access the System**:
   - No login required to view complaints
   - Login required to report/comment/upvote

## Technical Implementation

The system ensures public visibility by:
- No authentication required for GET /api/issues
- All complaints have `visibility: 'public'` flag
- Frontend displays all complaints on map and lists
- Real-time updates via Socket.IO
- Complaints only hidden when status = 'Resolved'
- Optional: Show resolved complaints in archive

## Future Enhancements

- [ ] Real-time notifications for nearby complaints
- [ ] Email alerts for complaint updates
- [ ] SMS notifications for critical issues
- [ ] Mobile app for easier reporting
- [ ] Photo/video evidence upload
- [ ] Complaint verification system
- [ ] Reward system for active reporters
- [ ] Integration with government systems
