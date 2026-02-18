# Angular Material Setup Guide

## Overview
This dashboard project has been enhanced with Angular Material components for a modern, accessible UI.

## Installation
Angular Material is already installed in the project. Dependencies include:
- `@angular/material`: ^19.2.19
- `@angular/cdk`: ^19.2.19

## Key Components Configured

### 1. **App Configuration** (`app.config.ts`)
- Added `provideAnimations()` provider for Material animations
- This is required for Material components like dialogs, tooltips, and transitions

### 2. **Navbar Component** (`navbar.component.ts`)
**Modules:**
- MatToolbarModule - Horizontal navigation bar
- MatIconModule - Material icons
- MatButtonModule - Material buttons
- MatMenuModule - Dropdown menus
- MatBadgeModule - Notification badges
- MatDividerModule - Visual separators

**Features:**
- Notification badge with count
- User profile dropdown menu
- Notifications dropdown
- Sticky header positioning

### 3. **Sidenav Component** (`sidenav.component.ts`)
**Modules:**
- MatSidenavModule - Side navigation container
- MatListModule - Navigation list items
- MatIconModule - Icons for menu items
- MatDividerModule - Visual separators

**Features:**
- Responsive side navigation
- Material list items with icons
- Navigation routing integration
- Dark theme styling

### 4. **App Component** (`app.component.ts`)
- Imports all Material modules
- Integrates navbar and sidenav
- Sets up routing outlet

### 5. **Global Styles** (`styles.scss`)
**Theme Configuration:**
```scss
$primary-color: #2196F3;     // Blue
$accent-color: #FF9800;       // Orange
$warn-color: #F44336;         // Red
$background-color: #040418;   // Dark
$text-color: #525f7f;         // Light gray
```

**Theme:** Cyan-Orange prebuilt theme from Angular Material

## Material Modules Available

### Common Modules to Use

```typescript
// Forms
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';

// Data Display
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Navigation
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatTabsModule } from '@angular/material/tabs';
import { MatStepperModule } from '@angular/material/stepper';

// Popups & Modals
import { MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';

// Buttons & Indicators
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
```

## Usage Examples

### Adding a Material Table to a Component

```typescript
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule],
  template: `
    <table mat-table [dataSource]="dataSource">
      <!-- Column definitions -->
      <ng-container matColumnDef="name">
        <th mat-header-cell *matHeaderCellDef>Name</th>
        <td mat-cell *matCellDef="let element">{{ element.name }}</td>
      </ng-container>
      
      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>
    <mat-paginator [pageSizeOptions]="[5, 10, 25]"></mat-paginator>
  `
})
export class DashboardComponent {
  dataSource = [];
  displayedColumns = ['name'];
}
```

### Adding a Material Form

```typescript
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <mat-form-field appearance="fill">
      <mat-label>Enter name</mat-label>
      <input matInput placeholder="John Doe">
    </mat-form-field>
    <button mat-raised-button color="primary">Submit</button>
  `
})
export class FormComponent {}
```

### Adding a Material Dialog

```typescript
import { MatDialogModule, MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule]
})
export class ExampleComponent {
  constructor(private dialog: MatDialog) {}
  
  openDialog() {
    this.dialog.open(DialogContentComponent);
  }
}
```

## Theming

### Custom Theme
To create a custom theme, modify `src/styles.scss`:

```scss
// Define your colors
$my-primary: mat.define-palette($mat-blue);
$my-accent: mat.define-palette($mat-orange);
$my-warn: mat.define-palette($mat-red);

// Create theme
$my-theme: mat.define-light-theme((
  color: (
    primary: $my-primary,
    accent: $my-accent,
    warn: $my-warn
  )
));

// Include theme
@include mat.all-component-colors($my-theme);
```

## Material Icons

Material Design Icons are available through `MatIconModule`. Use the `mat-icon` component:

```html
<mat-icon>home</mat-icon>
<mat-icon>settings</mat-icon>
<mat-icon>notifications</mat-icon>
<mat-icon>account_circle</mat-icon>
```

Visit [Material Icons](https://fonts.google.com/icons) for a complete list of available icons.

## Responsive Design

Material components are responsive by default. Use breakpoints in your SCSS:

```scss
@media (max-width: 768px) {
  .sidenav-container {
    width: 200px; // Reduce width on mobile
  }
}
```

## CDK (Component Dev Kit)

CDK provides utilities for building custom components:

```typescript
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { CdkDragDrop, copyArrayItem, moveItemInArray } from '@angular/cdk/drag-drop';
```

## Best Practices

1. **Use Standalone Components** - All components are standalone for better tree-shaking
2. **Import Only Used Modules** - Don't import all Material modules, only what you need
3. **Use Material Icons** - Consistent icon library across the app
4. **Follow Material Design Principles** - Spacing, colors, typography
5. **Accessibility** - Material components have built-in ARIA support
6. **Animations** - Use `@angular/platform-browser/animations` for smooth transitions

## Documentation

- [Angular Material Official Docs](https://material.angular.io)
- [Material Design Guidelines](https://material.io/design)
- [Component API Reference](https://material.angular.io/components)

## Troubleshooting

### Missing animations
Ensure `provideAnimations()` is included in `app.config.ts`

### Icons not showing
Verify Material Icons font is loaded in `angular.json` or use MatIconModule with MatIcon registry

### Styling conflicts
Use the Material theme properly and avoid overriding Material component internals

## File Structure

```
src/
├── app/
│   ├── app.config.ts              (Configuration with animations)
│   ├── app.component.ts            (Main component with Material modules)
│   ├── app.component.html          (Template with Material container)
│   ├── app.component.scss          (Component styles)
│   └── layout/
│       ├── navbar/                 (Material toolbar navbar)
│       └── sidenav/                (Material sidenav navigation)
└── styles.scss                     (Global Material theme)
```

## Next Steps

1. Import Material modules in your page components
2. Add Material components to your templates
3. Customize colors and fonts in `styles.scss`
4. Test responsive behavior on different screen sizes
5. Add Material dialogs, snackbars, and other interactive components

