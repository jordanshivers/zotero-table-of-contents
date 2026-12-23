# Changelog

## 1.3.1

- Support Zotero 11 while retaining compatibility with Zotero 7 through 10.
- Show dialogs in the window containing the PDF, even after moving its tab.

## 1.3.0

- Works with Zotero 7, 8 and 9 as well as 10.
- Fix the sidebar updating in place after an edit: 1.2.0 always fell back to
  reloading the PDF.

## 1.2.0

- Save the headings Zotero detects into the PDF so they can be edited. Adding
  or editing an entry in a PDF that only has detected headings now asks
  whether to keep them.
- Select text in the PDF and right-click it to add an outline item with that
  title, pointing at that spot.
- Edits update the sidebar in place instead of reloading the PDF.

## 1.1.2

- Zotero can now find and install updates to the plug-in automatically.

## 1.1.1

- Keep highlights on the right entries when the list is expanded, collapsed,
  or filtered.

## 1.1.0

- Select several entries with Cmd/Ctrl-click or Shift-click, then right-click
  to move, nest, or delete them together.

## 1.0.1

- Fix a "can't access dead object" error when switching between PDFs.

## 1.0.0

- Add entries for the current page from a button in the contents sidebar.
- Right-click an entry to rename it, point it to the current page, add an
  entry below or inside it, move it up or down, nest it, move it out a level,
  or delete it with its sub-entries.
- Edit bookmarks that were already in the PDF in the same way.
- Save an original and a previous copy of the PDF before each edit, and check
  the new file before replacing the old one.
