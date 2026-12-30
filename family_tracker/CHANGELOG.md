## 1.9.1
- **House** opens on **Systems**, now the first sub-tab, the same way Garage opens on its vehicles.

## 1.9.0
- House → Systems: each item can have a **photo**, shown as a thumbnail on its card and larger when you open it.

## 1.8.0
- House → Systems: **Appliances** is split into **Major appliances** and **Small appliances**, listed around **Heating & cooling** at the top of the page. Items still marked **Appliances** keep working; edit them to move them.

## 1.7.0
- **Vehicle appointments.** Each vehicle page has an **Appointments** section: add a date, an optional time, what it's for, where, and notes.
- Upcoming appointments are listed in a new **Appointments** block on Overview. A past appointment stays there for 14 days marked **Log it**.
- **✓ Log** on an appointment opens the service form filled in from it, and removes the appointment once the entry is saved.
- Appointments in the due window show up in the due sensors and reminders. They appear on the calendar feed as timed, one-hour events with the location, or as all-day events when no time is set.

## 1.6.0
- **Sync mileage from Home Assistant.** A vehicle's Maintenance panel has a new **Sync mileage from HA** field: enter an odometer sensor (for example `sensor.r1t_odometer`). Once a day (and when the app starts) HouseKeeper reads it and updates the vehicle's current mileage. It converts km to miles and never lowers the value. The field shows when it last synced.

## 1.5.9
- Reminders, the due sensors and the calendar feed now label house items **House** instead of **Home**, matching the tab. Calendar event IDs are unchanged, so existing events update in place.

## 1.5.8
- Rename the **Home** tab to **House** (and its Overview tile, back button and due-list label) so it is not mistaken for navigation home.
- House: the **Appliances** sub-tab is now **Systems** and lists all house equipment (appliances, HVAC, water heater, electrical, …) grouped by area; the separate "Systems & equipment" section at the bottom of the task list is gone. The first sub-tab is now just **Tasks**.

## 1.5.7
- Fix the Python deprecation warning for `datetime.utcnow()` (now timezone-aware internally; timestamps are unchanged).

## 1.5.6
- **Snooze single checklist items.** Each unfinished item on every seasonal checklist has a 💤 button: snooze it for 1, 3, 7, 14, 30 or any number of days up to 180. A snoozed item is greyed out with "💤 until …"; **↩︎** unsnoozes it, and checking it off clears the snooze.
- When every unfinished item on a list is snoozed, the whole list counts as snoozed until the first item comes back (off Overview, the due sensors and reminders; on the calendar on that day). Lists and cards show how many items are snoozed.
- **Unsnooze** on a list now also clears its item snoozes; reopening a season clears them too.

## 1.5.5
- **Snooze seasonal checklists.** **💤 Snooze…** on a checklist (or the 💤 on its Overview row) postpones it for 1, 3, 7, 14, 30 or any number of days up to 180.
- While snoozed, a list is hidden from Overview, the due sensors and reminders, sits in a new *Snoozed* group on the Seasonal tab, and shows on the calendar on the day it comes back. **Unsnooze** ends it early; marking the list done or reopening it clears the snooze.
- A snooze past the usual 60-day overdue window still brings the list back for 60 days after the snooze ends.

## 1.5.4
- A supply or tool can be linked to **several tasks** in a project: the item form has a task checklist, and **Link an existing project item** in a task adds that task without removing the others.
- Unlinking from one task leaves the other links; deleting a task or heading only removes those links.
- Items saved with a single task by earlier versions keep working.

## 1.5.3
- Non-admin Home Assistant users can now open HouseKeeper from the sidebar (`panel_admin: false`). Everyone in the household can view and update projects, tasks and lists.

## 1.5.2
- Add supplies and tools straight from a task: **🧰+** on each task row opens the item form with the task preselected.
- The task editor lists its supplies & tools, can link an existing project item, unlink items, and add a new one.
- Task 🧰 chip shows how many items are still to buy.

## 1.5.1
- Header shows the app version in small print next to the name.

## 1.5.0
- New **Projects** tab: Project → Heading → Task → Subtask, with status, target date, budget and notes.
- Tasks: due date, assigned person, estimated/actual cost, notes and a link; subtasks roll up into their task.
- **Supplies & tools** per project with Need/Have, buy links, inventory linking, and a **What to buy** list across open projects.
- **⚙ Settings → People** list for task assignment.
- Dated project tasks feed Overview, due sensors, reminders and the calendar; new `sensor.family_tracker_shopping` lists items to buy.

## 1.4.1
- Name styled **HouseKeeper** (capital K) everywhere it's shown.
- GitHub repository renamed to `bniemeyer/housekeeper-ha` (the old URL redirects, so existing installs keep updating). Links and the "Add repository" badge updated.

## 1.4.0
- Renamed to **HouseKeeper**, "Maintenance for home, garage & gear" (app name, sidebar panel, header with tagline, sensor friendly names, notifications, calendar name, docs).
- No migration needed: the app slug (`family_tracker`), your data, `sensor.family_tracker_*` entity IDs, the `family_tracker_reminder` event and the backup file format are unchanged.

## 1.3.2
- Quick-buy: parts with a link show a 🛒 Buy button in the Garage and Home parts lists and on each vehicle's parts panel; appliance cards show 🛒 part links.

## 1.3.1
- Appliances moved under Home: Home now has Tasks & systems | Appliances | Parts & supplies, like Garage. No separate top-level tab.

## 1.3.0
- New **Appliances** tab (Appliances | Parts & supplies), like Garage. Equipment in the Appliances and HVAC areas moves there; Home keeps tasks and other house systems.
- Parts & supplies for appliances share the parts list: tag items to an appliance or "Household / general", with appliance categories and order links shown on each appliance card.
- Garage parts list now shows only vehicle and shop parts.

## 1.2.1
- Settings shows the correct app version.

## 1.2.0
- New **Frosted Glass** look matching the Home Assistant Frosted Glass themes (wallpaper, frosted cards, steel-blue accent, system font).
- Settings → Appearance: choose Frosted Glass or Classic, and Auto / Light / Dark. The choice applies to everyone using the tracker.

## 1.0.0
- First release: Garage, Parts & tools, Home maintenance, Seasonal checklists, HA sensors, notifications, calendar feed, backup/import.
