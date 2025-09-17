# SAT Study App (CapyBot) Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from educational platforms like Khan Academy and Notion, combined with modern AI chat interfaces like ChatGPT. This approach prioritizes clarity, learning-focused interactions, and trust-building through clean, professional design.

## Core Design Principles
- **Educational Clarity**: Clean, distraction-free interface that promotes focus and learning
- **AI-Friendly**: Chat-based interaction model that feels conversational yet professional
- **Progress-Oriented**: Visual feedback systems that motivate continued learning

## Color Palette
**Primary Colors:**
- Brand Blue: 220 85% 60% (for primary actions and CapyBot branding)
- Deep Blue: 220 90% 45% (for headers and emphasis)

**Secondary Colors:**
- Success Green: 140 70% 50% (for correct answers and positive feedback)
- Warning Orange: 25 85% 60% (for areas needing attention)
- Neutral Gray: 220 10% 95% (for backgrounds and subtle elements)

**Background Colors:**
- Light Background: 220 15% 98%
- Card Background: 0 0% 100%
- Chat Background: 220 20% 96%

## Typography
**Font Families:**
- Primary: Inter (clean, readable for educational content)
- Monospace: JetBrains Mono (for code-like question formatting)

**Hierarchy:**
- Headers: 24px-32px, font-weight-600
- Body text: 16px, font-weight-400
- Captions: 14px, font-weight-500

## Layout System
**Spacing Units:** Consistent use of Tailwind units 2, 4, 6, and 8 (8px, 16px, 24px, 32px)
- Component padding: p-4 or p-6
- Section margins: my-6 or my-8
- Element spacing: gap-4 or gap-6

## Component Library

### Core Components
**Chat Interface:**
- Conversational bubbles with distinct styling for user vs CapyBot
- User messages: right-aligned, blue background
- CapyBot responses: left-aligned, white background with subtle border
- Input area: clean text input with send button

**Question Analysis Display:**
- Structured cards showing question breakdown
- Step-by-step reasoning with numbered lists
- Answer highlight with explanation
- Logic pattern identification section

**Score Dashboard:**
- Progress cards showing Math/English performance
- Circular progress indicators
- Recent activity timeline
- Achievement badges for milestones

**Navigation:**
- Simple top navigation with CapyBot branding
- Minimal sidebar for future study modes (placeholder state)
- Breadcrumb navigation for question history

### Data Displays
- Clean tables for question history
- Card-based layouts for score summaries
- Timeline components for progress tracking

### Forms
- Single-focus question input textarea
- File upload area for question images
- Settings forms for user preferences

## Interaction Patterns
- **Question Submission**: Large, prominent textarea with clear "Analyze Question" button
- **AI Response**: Animated typing indicator followed by structured response
- **Navigation**: Smooth transitions between question analysis and dashboard views
- **Feedback**: Subtle success states and loading indicators

## Images
**No Hero Image Required**: This is a utility-focused educational app where the chat interface and question analysis take center stage.

**Supporting Graphics:**
- CapyBot mascot icon (friendly capybara illustration for branding)
- Educational icons for different question types (math symbols, reading icons)
- Progress visualization graphics (charts, completion badges)
- Placeholder illustrations for empty states

## Visual Hierarchy
- **Primary Focus**: Question input and AI analysis responses
- **Secondary**: Score tracking and progress metrics
- **Tertiary**: Navigation and account settings

The design should feel trustworthy and academically focused, avoiding gamification elements that might distract from serious SAT preparation while maintaining enough visual interest to keep students engaged.