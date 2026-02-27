import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { ScheduleVideos } from "./components/ScheduleVideos";
import { Venue } from "./components/Venue";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: ScheduleVideos },
      { path: "venue", Component: Venue },
    ],
  },
]);
