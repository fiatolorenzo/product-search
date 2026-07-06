This is a small product discovery interface built with React + Vite. It allows users to search and browse a dataset of ~4,000 home goods products through a fast, client-side search experience.

**Built within a ~1 hour time box as specified in the assignment**

**What I built**
A single-page application that:
- Fetches a remote product dataset
- Allows real-time search across multiple fields (title, brand, category, tags)
- Displays results in a responsive grid layout with images and product details
- Handles loading states, error states, and missing or invalid data

**Key decisions**
- Client-side search: Chose to filter data in memory for simplicity and responsiveness, avoiding backend complexity.
- Search flexibility: Search runs across multiple fields (title, brand, category, tags) to improve product discoverability.
- Result limiting: Limited initial results to improve readability and performance, focusing on scanability over bulk display.
- Defensive data handling: Added safeguards for missing images and invalid prices to prevent UI breakage.
- Simple UI structure: Prioritized clarity and usability over visual complexity given the time constraint.
  
**Tradeoffs**
Given more time, I would:
- Add pagination or “Load more” for larger result sets
- Improve relevance ranking for search results
- Add better accessibility (keyboard navigation, focus states)
