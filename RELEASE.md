# 0.2 Preview · Release checklist

Distribute a copy of index.html. Renaming the file does not affect the app. Use fictional data in demos and reports.

## Automated checks

- Run `node --test test.mjs`. The JavaScript suite uses element substitutes for UI state and does not render the layout.
- Run `python -m unittest` for the legacy CLI.
- Verify the distributed file against `sha256sum index.html`.

## Pending manual sign-off

- [ ] Open the saved HTML offline in Edge, Chrome and Firefox. Check for script errors and unexpected network requests.
- [ ] Try the README example in both languages. Switch languages with unsaved text. Check keyboard navigation and narrow windows.
- [ ] Import malformed input. Confirm existing edits survive. Test replacement cancellation.
- [ ] Save each output, inspect its content and reimport the editable JSON. Check the manual copy fallback if clipboard access is denied.
- [ ] Verify no user data is bundled. Publish only after owner approval.
