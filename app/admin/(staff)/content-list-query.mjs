export function readContentListFilters(params) {
  const search =
    typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const publication =
    params.status === "published" || params.status === "draft"
      ? params.status
      : "";
  return { search, publication };
}

export function filterContentList(query, column, params) {
  const { search, publication } = readContentListFilters(params);
  if (search) query.ilike(column, `%${search.replace(/[\\%_]/g, "\\$&")}%`);
  if (publication) query.eq("published", publication === "published");
  return { search, publication };
}

export function contentListHref(path, { search, publication }, saved = false) {
  const params = new URLSearchParams();
  if (search) params.set("q", search);
  if (publication) params.set("status", publication);
  if (saved) params.set("saved", "1");
  return params.size ? `${path}?${params}` : path;
}
