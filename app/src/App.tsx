import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { MantineProvider, AppShell } from "@mantine/core";
// import { useDisclosure } from "@mantine/hooks";
// import { NavbarSearch } from "./components/NavBar";
import { HeaderTabs } from "./components/Header";

import "@mantine/core/styles.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Hello World!!!!!</div>,
  },
]);

function App() {
  // const [opened, { toggle }] = useDisclosure();

  return (
    <MantineProvider>
      <AppShell
        // header={{ height: 104 }}
        // footer={{ height: 60 }}
        // navbar={{
        //   width: 300,
        //   breakpoint: "sm",
        //   collapsed: { mobile: !opened },
        // }}
        // aside={{
        //   width: 300,
        //   breakpoint: "md",
        //   collapsed: { desktop: false, mobile: true },
        // }}
        padding="md"
      >
        <HeaderTabs />
        {/*<NavbarSearch />*/}
        <AppShell.Main>
          <RouterProvider router={router} />
        </AppShell.Main>
        {/*<AppShell.Aside p="md">Aside</AppShell.Aside>*/}
        {/*<AppShell.Footer p="md">Footer</AppShell.Footer>*/}
      </AppShell>
    </MantineProvider>
  );
}

export default App;
