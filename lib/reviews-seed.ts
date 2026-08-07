import type { Review } from "./review-helpers";

export const seedReviews: Review[] = [
  {
    id: "1",
    gameId: "1",
    userId: null,
    anonymousHandle: "anonymous-482910",
    score: 5,
    body: "A timeless classic — the time-travel mechanics still hold up.",
    createdAt: "2024-01-10T12:00:00.000Z",
    modifiedAt: "2024-01-10T12:00:00.000Z",
  },
  {
    id: "2",
    gameId: "1",
    userId: null,
    anonymousHandle: "anonymous-118273",
    score: 4,
    body: "Great story, a bit slow in the middle act.",
    createdAt: "2024-02-05T09:30:00.000Z",
    modifiedAt: "2024-02-05T09:30:00.000Z",
  },
  {
    id: "3",
    gameId: "2",
    userId: null,
    anonymousHandle: "anonymous-773455",
    score: 5,
    body: "Tight controls and a beautiful, moody world.",
    createdAt: "2024-03-01T18:15:00.000Z",
    modifiedAt: "2024-03-01T18:15:00.000Z",
  },
];
