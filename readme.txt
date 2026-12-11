=== PrymeOperator ===
Requires at least: 6.4
Tested up to: 6.8
Requires PHP: 8.1
Stable tag: 0.2.3
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Secure file operator for WordPress: server file manager, media library folders and reversible, audited operations.

== Description ==

PrymeOperator brings the server file manager and the media library organiser into one plugin, without elFinder. Every path is confined to an allowed root folder, every action is recorded in an audit log, and destructive operations will be reversible.

== Changelog ==

= 0.2.3 =
* Fix: with a folders plugin that already pushes the list to make room for its sidebar (such as Wakoo's folders), the list no longer leaves an empty space between the sidebar and the table: that offset is taken off our own.
* Fix: the folders sidebar no longer covers the Screen Options panel when it is open.

= 0.2.2 =
* The folders sidebar on Posts, Pages and Media now follows the page as you scroll, with its own scroll when it is taller than the window.

= 0.2.1 =
* Fix: on Posts, Pages and Media, a folders sidebar floated to the left no longer pushes the bulk-actions row and the table below it. Disable with the `prymeoperator_fix_list_layout` filter.

= 0.2.0 =
* Full file manager: upload in chunks, create, rename, copy, move, duplicate, ZIP, chmod, search, properties.
* Folder tree, list and grid views, context menu, drag and drop, keyboard shortcuts, dark theme.
* Trash with undo, file versions, PHP syntax check and automatic rollback when a change breaks the site.
* Dashboard, filterable activity log, settings page and access for other roles.
* Spanish translation.

= 0.1.0 =
* Secure core: path jail, permission guard, encrypted secrets.
* Read-only server explorer with file preview.
* Audit log.
