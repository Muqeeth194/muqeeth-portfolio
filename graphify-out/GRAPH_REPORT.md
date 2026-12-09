# Graph Report - muqeeth-portfolio  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 592 nodes · 1217 edges · 55 communities (31 shown, 24 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 16,693 input · 3,247 output

## Graph Freshness
- Built from commit: `bd1d6678`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Hero and Alert Dialog Components
- App Layout and Routing
- Package Dependencies
- Projects and Card Components
- Toast Notification Components
- Dev Dependencies and ESLint Config
- Alert Badge and Navigation Menu
- Package Config and UI Dependencies
- Avatar Menubar and Utility
- Input Sheet and Sidebar Components
- App TypeScript Configuration
- Form Components with Radix UI
- Command Palette and Dialog
- Components Configuration
- Node TypeScript Configuration
- Root TypeScript Configuration
- Chart Components
- Context Menu Components
- Dropdown Menu Components
- Sheet and Sidebar Components
- Table Components
- Vite Configuration and Plugins
- NPM Scripts
- Breadcrumb Components
- Drawer Components
- Select Components
- Tailwind CSS Configuration
- Sidebar and Tooltip Components
- Separator Components
- Input OTP Components
- Accordion Components
- Sidebar State Management
- Collapsible Components
- Skeleton Loading Components
- Sidebar Provider and Mobile Hook
- GitHub Pages Deployment
- React Hook Form Resolvers
- Radix UI Accordion Dependency
- Radix UI Alert Dialog Dependency
- Radix UI Avatar Dependency
- Radix UI Checkbox Dependency
- Radix UI Context Menu Dependency
- Radix UI Hover Card Dependency
- Radix UI Navigation Menu Dependency
- Radix UI Scroll Area Dependency
- Radix UI Select Dependency
- Radix UI Slider Dependency
- Radix UI Switch Dependency
- Radix UI Toggle Group Dependency
- Radix UI Tooltip Dependency
- React Resizable Panels Dependency
- TanStack React Query Dependency
- Zod Validation Dependency

## God Nodes (most connected - your core abstractions)
1. `cn()` - 226 edges
2. `react` - 52 edges
3. `lucide-react` - 28 edges
4. `compilerOptions` - 19 edges
5. `Button` - 16 edges
6. `compilerOptions` - 14 edges
7. `class-variance-authority` - 12 edges
8. `App()` - 10 edges
9. `FeaturedProjects()` - 9 edges
10. `Projects()` - 9 edges

## Surprising Connections (you probably didn't know these)
- `AlertDialogFooter()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `AlertDialogHeader()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/alert-dialog.tsx → src/lib/utils.ts
- `Pagination()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/pagination.tsx → src/lib/utils.ts
- `PaginationEllipsis()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/pagination.tsx → src/lib/utils.ts
- `CommandShortcut()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/command.tsx → src/lib/utils.ts

## Import Cycles
- None detected.

## Communities (55 total, 24 thin omitted)

### Community 0 - "Hero and Alert Dialog Components"
Cohesion: 0.06
Nodes (36): react, Hero(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader() (+28 more)

### Community 1 - "App Layout and Routing"
Cohesion: 0.10
Nodes (24): lucide-react, react-helmet-async, react-router-dom, App(), queryClient, PostCard(), GlobalBackground(), SiteFooter() (+16 more)

### Community 2 - "Package Dependencies"
Cohesion: 0.06
Nodes (33): dependencies, lucide-react@^0.462.0, next-themes@^0.3.0, @radix-ui/react-aspect-ratio@^1.1.7, @radix-ui/react-menubar@^1.1.15, @radix-ui/react-popover@^1.1.14, @radix-ui/react-progress@^1.1.7, @radix-ui/react-radio-group@^1.3.7 (+25 more)

### Community 3 - "Projects and Card Components"
Cohesion: 0.12
Nodes (24): FeaturedProjects(), Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle (+16 more)

### Community 4 - "Toast Notification Components"
Cohesion: 0.11
Nodes (27): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+19 more)

### Community 5 - "Dev Dependencies and ESLint Config"
Cohesion: 0.09
Nodes (25): devDependencies, autoprefixer@^10.4.21, eslint@^9.32.0, @eslint/js@^9.32.0, eslint-plugin-react-hooks@^5.2.0, eslint-plugin-react-refresh@^0.4.20, globals@^15.15.0, postcss@^8.5.6 (+17 more)

### Community 6 - "Alert Badge and Navigation Menu"
Cohesion: 0.10
Nodes (21): class-variance-authority@^0.7.1, class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps (+13 more)

### Community 7 - "Package Config and UI Dependencies"
Cohesion: 0.08
Nodes (23): clsx@^2.1.1, cmdk@^1.1.1, date-fns@^3.6.0, embla-carousel-react@^8.6.0, input-otp@^1.4.2, @radix-ui/react-dialog@^1.1.14, @radix-ui/react-dropdown-menu@^2.1.15, react-day-picker@^8.10.1 (+15 more)

### Community 8 - "Avatar Menubar and Utility"
Cohesion: 0.15
Nodes (20): Avatar, AvatarFallback, AvatarImage, Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel (+12 more)

### Community 9 - "Input Sheet and Sidebar Components"
Cohesion: 0.09
Nodes (17): Input, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader (+9 more)

### Community 10 - "App TypeScript Configuration"
Cohesion: 0.10
Nodes (20): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleDetection (+12 more)

### Community 11 - "Form Components with Radix UI"
Cohesion: 0.15
Nodes (16): @radix-ui/react-label@^2.1.7, @radix-ui/react-slot@^1.2.3, @radix-ui/react-label, @radix-ui/react-slot, FormControl, FormDescription, FormFieldContext, FormFieldContextValue (+8 more)

### Community 12 - "Command Palette and Dialog"
Cohesion: 0.13
Nodes (16): Command, CommandDialog(), CommandDialogProps, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList (+8 more)

### Community 13 - "Components Configuration"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 14 - "Node TypeScript Configuration"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 15 - "Root TypeScript Configuration"
Cohesion: 0.17
Nodes (11): compilerOptions, allowJs, baseUrl, noImplicitAny, noUnusedLocals, noUnusedParameters, paths, skipLibCheck (+3 more)

### Community 16 - "Chart Components"
Cohesion: 0.27
Nodes (10): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 17 - "Context Menu Components"
Cohesion: 0.20
Nodes (9): ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut(), ContextMenuSubContent (+1 more)

### Community 18 - "Dropdown Menu Components"
Cohesion: 0.20
Nodes (9): DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut(), DropdownMenuSubContent (+1 more)

### Community 19 - "Sheet and Sidebar Components"
Cohesion: 0.24
Nodes (9): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants (+1 more)

### Community 20 - "Table Components"
Cohesion: 0.22
Nodes (8): Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow

### Community 21 - "Vite Configuration and Plugins"
Cohesion: 0.25
Nodes (6): lovable-tagger@^1.1.9, vite@^5.4.19, @vitejs/plugin-react-swc@^3.11.0, lovable-tagger, vite, @vitejs/plugin-react-swc

### Community 22 - "NPM Scripts"
Cohesion: 0.25
Nodes (8): scripts, build, build:dev, deploy, dev, lint, predeploy, preview

### Community 23 - "Breadcrumb Components"
Cohesion: 0.25
Nodes (7): Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 24 - "Drawer Components"
Cohesion: 0.29
Nodes (6): DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 25 - "Select Components"
Cohesion: 0.32
Nodes (7): SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger

### Community 26 - "Tailwind CSS Configuration"
Cohesion: 0.29
Nodes (6): tailwindcss-animate@^1.0.7, tailwindcss@^3.4.17, @tailwindcss/typography@^0.5.16, tailwindcss, tailwindcss-animate, @tailwindcss/typography

### Community 27 - "Sidebar and Tooltip Components"
Cohesion: 0.29
Nodes (6): SidebarMenuButton, sidebarMenuButtonVariants, SidebarRail, SidebarTrigger, useSidebar(), TooltipContent

### Community 28 - "Separator Components"
Cohesion: 0.40
Nodes (4): @radix-ui/react-separator@^1.1.7, @radix-ui/react-separator, Separator, SidebarSeparator

### Community 29 - "Input OTP Components"
Cohesion: 0.40
Nodes (4): InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 30 - "Accordion Components"
Cohesion: 0.50
Nodes (3): AccordionContent, AccordionItem, AccordionTrigger

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `Avatar Menubar and Utility` to `Hero and Alert Dialog Components`, `Projects and Card Components`, `Toast Notification Components`, `Alert Badge and Navigation Menu`, `Input Sheet and Sidebar Components`, `Form Components with Radix UI`, `Command Palette and Dialog`, `Chart Components`, `Context Menu Components`, `Dropdown Menu Components`, `Sheet and Sidebar Components`, `Table Components`, `Breadcrumb Components`, `Drawer Components`, `Select Components`, `Sidebar and Tooltip Components`, `Separator Components`, `Input OTP Components`, `Accordion Components`, `Skeleton Loading Components`, `Sidebar Provider and Mobile Hook`?**
  _High betweenness centrality (0.338) - this node is a cross-community bridge._
- **Should `Hero and Alert Dialog Components` be split into smaller, more focused modules?**
  _Cohesion score 0.0602322206095791 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Hero and Alert Dialog Components` to `App Layout and Routing`, `Package Dependencies`, `Projects and Card Components`, `Toast Notification Components`, `Alert Badge and Navigation Menu`, `Package Config and UI Dependencies`, `Avatar Menubar and Utility`, `Input Sheet and Sidebar Components`, `Form Components with Radix UI`, `Command Palette and Dialog`, `Chart Components`, `Context Menu Components`, `Dropdown Menu Components`, `Sheet and Sidebar Components`, `Table Components`, `Breadcrumb Components`, `Drawer Components`, `Select Components`, `Sidebar and Tooltip Components`, `Separator Components`, `Input OTP Components`, `Accordion Components`, `Sidebar Provider and Mobile Hook`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Should `App Layout and Routing` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `App Layout and Routing` to `Hero and Alert Dialog Components`, `Package Dependencies`, `Projects and Card Components`, `Toast Notification Components`, `Alert Badge and Navigation Menu`, `Package Config and UI Dependencies`, `Avatar Menubar and Utility`, `Input Sheet and Sidebar Components`, `Command Palette and Dialog`, `Context Menu Components`, `Dropdown Menu Components`, `Sheet and Sidebar Components`, `Breadcrumb Components`, `Select Components`, `Input OTP Components`, `Accordion Components`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.058823529411764705 - nodes in this community are weakly interconnected._
- **Should `Projects and Card Components` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._