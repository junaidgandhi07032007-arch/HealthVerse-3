# HealthVerse React Syllabus Lab

Open the original site and select **React Lab** in the navigation, or visit `/react-lab`. The existing HealthVerse pages are retained.

## Covered in the lab
- Tabs, dropdown, modal, toast notifications
- Registration validation
- Search, filter, sort, pagination and list-style/infinite-list demonstration
- Fetch API with loading, success, error and retry (GitHub public API)
- Movie-search workflow demonstration (live OMDb data requires an API key)
- CRUD add/read/update/delete
- Debouncing concept and implementation guidance
- React.memo, useMemo, useCallback, lazy loading and code splitting examples
- Unit, integration and UI testing concepts
- Environment variables, production build, Vercel/Netlify deployment, capstone/code review/debugging checklist

## Run
```bash
npm install
npm run dev
```
Open the localhost URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```
Deploy with build command `npm run build` and output directory `dist`.

## Testing
Testing concepts and sample React Testing Library assertion are shown in the UI. This starter project does not include a configured Jest runner; add Jest/Babel or use Vitest with React Testing Library before claiming automated tests pass.

## Environment variables
Vite client variables use the `VITE_` prefix. Do not put private secrets in client-side variables.
