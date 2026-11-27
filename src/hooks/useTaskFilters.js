import { useMemo, useState } from "react";
import {
  filterAndSortTasks,
  getTaskCounts,
} from "../utils/taskUtils.js";

function useTaskFilters(tasks) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, { search, status, priority, sortOrder }),
    [tasks, search, status, priority, sortOrder],
  );
  const taskCounts = useMemo(() => getTaskCounts(tasks), [tasks]);
  const hasActiveFilters = Boolean(
    search.trim() ||
      status !== "all" ||
      priority !== "all" ||
      sortOrder !== "newest",
  );

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setPriority("all");
    setSortOrder("newest");
  }

  return {
    search,
    status,
    priority,
    sortOrder,
    visibleTasks,
    taskCounts,
    hasActiveFilters,
    setSearch,
    setStatus,
    setPriority,
    setSortOrder,
    clearFilters,
  };
}

export default useTaskFilters;
