# FairNest — Project Specification

## 1. Problem

Household chores can be unevenly distributed, forgotten, or difficult to coordinate. Families and roommates need a simple way to share responsibilities and see who is responsible for each chore.

## 2. Product Goal

Build a tool that helps people living together organize chores, distribute responsibilities through manual assignment or automatic rotation, and track completion without placing the entire management burden on one person.

## 3. Target Users

- Families.
- Roommates.
- Other people sharing a household.

Each registered user can belong to one household at a time.

## 4. Roles and Permissions

| Capability | Admin | Member |
| --- | --- | --- |
| Manage household and members | Yes | No |
| Create, edit, delete and assign chores | Yes | No |
| Configure recurrence and rotation | Yes | No |
| View assigned chores | Yes | Yes (own chores) |
| Update assigned chore status | Yes | Yes (own chores) |

The admin can add members without accounts and record their progress on their behalf. Registered members can join using an invite code.

## 5. Core Features

### Household and Membership

- Create a household.
- Join an existing household using an invite code.
- Allow the admin to manage members, including manually added members without accounts.

### Chore Management

- Create, edit and delete one-time or recurring chores.
- Assign chores manually to household members.
- Set due dates so that overdue chores can be identified.

### Recurrence and Rotation

- Support recurring chores.
- Support automatic assignment rotation configurable per recurring chore.
- Allow the admin to choose weekly or monthly rotation intervals.
- Rotate responsibilities among household members rather than using fairness scores.

Example: A weekly recurring chore can rotate among three members: Alice, Bob, Carol, then Alice again. A different chore can rotate monthly.

### Completion and Overdue Handling

- Chore status: Pending → In Progress → Completed.
- Identify incomplete chores that have passed their due date as overdue.
- Keep an overdue chore assigned to its responsible member unless the admin manually reassigns it.
- Retain basic completion history, including who completed the chore and when.

### Dashboard

- Show current, upcoming and overdue chores relevant to the user's role.
- Provide access to basic completion history.
- Do not send external or in-app notifications in the MVP.

## 6. MVP Scope

The MVP should deliver a usable household management workflow: create or join a household, add members, configure chores, distribute responsibilities, update progress, identify overdue chores and review completion history.

Implement manual assignment before automatic rotation. Rotation is a core product goal; its detailed behavior and final MVP task priority will be confirmed during feature specification.

## 7. Out of Scope for the MVP

- Multiple household memberships per user.
- Fairness scores, points or gamification.
- Advanced analytics and performance reports.
- Email, push or in-app notifications.
- A separate chore completion approval workflow.

## 8. High-Level Success Criteria

- An admin can create a household and add both registered and manually managed members.
- The admin can create one-time and recurring chores and assign them.
- Chore responsibility can rotate at a configured interval.
- Members can see and update their assigned chores.
- Overdue chores remain assigned unless manually reassigned.
- Completed chores are recorded with their completion time and responsible member.
- Users cannot access or modify another household's data without authorization.

## 9. Decisions to Refine During Task Grooming

- Supported recurrence frequencies and the relationship between recurrence and rotation intervals.
- Rotation order, eligible members and behavior when membership changes.
- What happens when a new occurrence becomes due while the previous occurrence is incomplete.
- Invite code lifecycle and manually added member account linking, if needed.
- Exact visibility rules for household and personal completion history.
- Exact authentication and account lifecycle requirements.
- Feature-level acceptance criteria, validation rules and edge cases.

## 10. Next Steps

1. Review this product specification.
2. Agree on the technology stack and architecture in architecture.md.
3. Create the task backlog in tasks.md.
4. Set up the GitHub repository and issues.
5. Bootstrap the project and establish agent instructions and the development process.

Technology and implementation details are intentionally not selected in this specification.
