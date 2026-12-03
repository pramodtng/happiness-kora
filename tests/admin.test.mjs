import assert from "node:assert/strict";
import { test } from "node:test";
import { verifyStaffSession } from "../lib/supabase/verify-staff-session.mjs";
import { saveEnquiryStatus } from "../app/admin/(staff)/enquiries/save-status.mjs";
import { orderSavedPhotos } from "../app/admin/(staff)/gallery-order.mjs";
import { contentListHref, filterContentList } from "../app/admin/(staff)/content-list-query.mjs";

test("content lists combine name search and publication status", () => {
  const calls = [];
  const query = { ilike: (...args) => calls.push(args), eq: (...args) => calls.push(args) };
  assert.deepEqual(filterContentList(query, "title", { q: " Paro_10% ", status: "draft" }), { search: "Paro_10%", publication: "draft" });
  assert.deepEqual(calls, [["title", "%Paro\\_10\\%%"], ["published", false]]);
  calls.length = 0;
  assert.deepEqual(filterContentList(query, "name", { q: ["Paro", "Thimphu"], status: "invalid" }), { search: "", publication: "" });
  assert.deepEqual(calls, []);
  assert.equal(contentListHref("/admin/itineraries", { search: "Paro & Thimphu", publication: "draft" }, true), "/admin/itineraries?q=Paro+%26+Thimphu&status=draft&saved=1");
});

test("gallery edits reorder and remove only photos already saved on the record", () => {
  const photos = [{ url: "cover", formats: { small: { url: "small" } } }, { url: "second" }, { url: "third" }];
  assert.deepEqual(orderSavedPhotos(photos, "[2,0]"), [photos[2], photos[0]]);
  assert.deepEqual(orderSavedPhotos(photos, "[]"), []);
  for (const invalid of [null, "invalid", "[1,1]", "[3]", '["0"]']) {
    assert.equal(orderSavedPhotos(photos, invalid), null);
  }
});

function authSession(role, aal, claimsError = null) {
  const user = { app_metadata: { role } };
  return {
    async getUser() {
      return { data: { user } };
    },
    async getClaims() {
      return { data: { claims: { aal } }, error: claimsError };
    },
  };
}

test("staff access requires the staff role and verified MFA claims", async () => {
  assert.match(
    (await verifyStaffSession(authSession("staff", "aal1"))).error,
    /authenticator/,
  );
  assert.match(
    (await verifyStaffSession(authSession("visitor", "aal2"))).error,
    /Staff access/,
  );
  assert.match(
    (
      await verifyStaffSession(
        authSession("staff", "aal2", new Error("Invalid claims")),
      )
    ).error,
    /authenticator/,
  );
  assert.equal(
    (await verifyStaffSession(authSession("staff", "aal2"))).user.app_metadata
      .role,
    "staff",
  );
});

test("a stale enquiry update cannot overwrite the current status", async () => {
  const id = "10000000-0000-0000-0000-000000000000";
  let current = "new";
  const supabase = {
    from(table) {
      assert.equal(table, "travel_enquiries");
      return {
        update({ status }) {
          const filters = {};
          return {
            eq(column, value) {
              filters[column] = value;
              return this;
            },
            select() {
              return this;
            },
            async maybeSingle() {
              assert.equal(filters.id, id);
              if (current !== filters.status) return { data: null };
              current = status;
              return { data: { id } };
            },
          };
        },
      };
    },
  };

  assert.deepEqual(
    await saveEnquiryStatus(supabase, id, "new", "in_progress"),
    { saved: true },
  );
  assert.match(
    (await saveEnquiryStatus(supabase, id, "new", "closed")).error,
    /enquiry changed/,
  );
  assert.match(
    (await saveEnquiryStatus(supabase, id, "in_progress", "invalid")).error,
    /valid enquiry status/,
  );
  assert.equal(current, "in_progress");
});
