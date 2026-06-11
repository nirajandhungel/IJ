import React from "react";
import { BUSINESSES } from "../../data/mockData";
import Tasks from "../tasks/Tasks";

const BIZ = BUSINESSES.find(b => b.id === "b2")!;

export default function FacTasks() {
  return <Tasks businessId={BIZ.id} embedded />;
}
