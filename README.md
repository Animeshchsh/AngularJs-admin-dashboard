## Admin Dashboard 2014 (AngularJS 1.3)

Classic single-page admin dashboard built with the authentic 2014 AngularJS enterprise stack: AngularJS 1.3, UI-Router, Bootstrap 3, jQuery 1.11, Font Awesome 4 and Morris.js charts.

### Overview

This project is a hash-based admin SPA featuring:

- **Dashboard**: KPI stats, Morris.js line & donut charts, recent activity feed.
- **Users**: User management table with search/filter and Bootstrap modal editing (mocked).
- **Reports**: Multiple Morris.js charts with a simple date range filter.
- **Settings**: Basic application settings persisted in `localStorage`.

All data is loaded via AngularJS `$http` calls from JSON files in `data/`, simulating a backend API.

### Tech Stack (2014)

- **AngularJS**: 1.3.x
- **Angular UI-Router**: 0.2.x (hash-based state routing)
- **Bootstrap**: 3.2
- **jQuery**: 1.11
- **Font Awesome**: 4.x
- **Morris.js + Raphael.js** for charts
- **Grunt**: concat, uglify, LESS, watch
- **Bower**: front-end dependency management
- **JavaScript**: ES5 only (no ES6 modules or transpilers)

### Folder Structure

```text
project/
 ├── index.html
 ├── bower.json
 ├── Gruntfile.js
 ├── package.json
 ├── app/
 │   ├── app.js
 │   ├── routes.js
 │   ├── controllers/
 │   ├── services/
 │   ├── directives/
 │   └── templates/
 ├── data/
 ├── css/
 ├── js/
 └── README.md
```

### Installation

1. **Prerequisites (2014 style)**

   - Node.js + npm
   - Git
   - `grunt-cli` and `bower` installed globally:

   ```bash
   npm install -g grunt-cli bower
   ```

2. **Install Node dev dependencies**

   ```bash
   npm install
   ```

3. **Install Bower front-end packages**

   ```bash
   bower install
   ```

   This will create `bower_components/` with Angular, Bootstrap, jQuery, etc.

### Build & Development

- **Build (concat + uglify)**:

  ```bash
  grunt
  ```

  Outputs:

  - `dist/js/app.concat.js`
  - `dist/js/app.min.js`
  - `dist/css/app.concat.css`

- **Watch for changes (dev mode)**:

  ```bash
  grunt dev
  ```

  Rebuilds concatenated JS/CSS on file changes.

> Note: You can serve the project with any static HTTP server (Apache, nginx, `http-server`, etc.). Just point the server root to the `project/` directory.

### Running the App

1. Serve the `project/` folder over HTTP.
2. Open `http://localhost:PORT/index.html#/dashboard` in your browser.
3. Navigate via the sidebar or top navbar to Dashboard, Users, Reports and Settings.

### Browser Support

- **Desktop**: IE10+, latest Chrome, Firefox, Safari (as of 2014)
- **Mobile**: Modern mobile browsers (Bootstrap 3 responsive layout)

### AngularJS Architecture Notes

- **Module**: Single root module `adminApp` declared in `app/app.js`.
- **Routing**: `app/routes.js` uses UI-Router states:

  - `dashboard` → `/dashboard`
  - `users` → `/users`
  - `reports` → `/reports`
  - `settings` → `/settings`
  - Default route redirects to `/dashboard`.

- **Controllers**:

  - `DashboardController`: Loads stats and activity from `data/stats.json` and renders Morris.js charts.
  - `UsersController`: Loads `data/users.json`, provides search/filter and edit modal.
  - `ReportsController`: Loads `data/reports.json` and initializes multiple charts.
  - `SettingsController`: Persists settings in `localStorage`.

- **Services**:

  - `UserService`: Wraps `$http` calls related to users and provides simple in-memory cache hooks.
  - `ReportService`: Wraps `$http` calls for reports.

- **Directives**:

  - `sidebarToggle`: Classic jQuery-free directive that toggles the sidebar open/closed state via `$rootScope`.

- **Templates**:

  - Located in `app/templates/`, each state has its own HTML view.

This codebase intentionally mirrors typical 2014 AngularJS enterprise practices: no ES6 modules, no Webpack, no TypeScript, and a Grunt + Bower toolchain.

### Screenshots

- Dashboard: `screenshots/dashboard.png` (placeholder)
- Users: `screenshots/users.png` (placeholder)
- Reports: `screenshots/reports.png` (placeholder)

Add screenshots by placing images in a top-level `screenshots/` folder and updating the paths above.


