export default function ComplexDashboardLayout({
  children,
  users,
  revenue,
  notifications,
  login,
}: {
  children: React.ReactNode,
  users: React.ReactNode,
  revenue: React.ReactNode,
  notifications: React.ReactNode,
  login: React.ReactNode,
}) {
  const isLoggedIn = true;

  return isLoggedIn ? (
    <div>
      <div>{children}</div>
      <div style={{ display: "flex" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>{users}</div>
          <div>{revenue}</div>
        </div>
        <div style={{ display: "flex", flex: 1 }}>{notifications}</div>
      </div>
    </div>
  ) : (
    login
  )
}

/*
Parallel routes
 * slots are used to define multiple sections in a layout that can be filled with different content.
 * slots are not tied to specific URL segments, allowing for more flexible and dynamic layouts.
 * each slots must have its own folder with @ prefix
 * each slots must defined in layout.tsx as props
 * each slots can have its own page.tsx to define the content
 * each slots can be accessed via URL using (for example):
 * children is a slot that doesn't need its own folder, accessed via /complex-dashboard
 */

/*
Parallel routes benefits:
* parallel routes are great for splitting a layout into manageable slots (especially when different teams work on different parts)
* Independent route handling
* Sub-navigation
*/

/*
Independent route handling
* Each slot in layout can have its own routing logic and state management such as data fetching, loading states, and error handling.
* This granular control is particularly useful in scenarios where different sections of the page load at varying speeds or encounter unique errors.
*/

/*
Sub-navigation
* Each slot can essentially function as a mini-application within the larger layout, complete with its own navigation and state.
* Users can interact with each section separately, applying filters, sorting data, or navigating through pages without affecting other parts.
*/