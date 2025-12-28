"use client";
// import { serverSideFunction } from "@/utils/server-utils";
import { clientSideFunction } from "@/utils/client-util";
// import { useTheme } from "@/components/theme-provider";

// export default function ClientRoutePage() {
//   const result = serverSideFunction();
//   return <h1>Client Route: {result}</h1>;
// }

// export default function SimpleSlider() {
//   const theme = useTheme();
//   return <h1>Client Route: {theme.colors.primary}</h1>;
// }

export default function SimpleSlider() {
  const result = clientSideFunction();
  return <h1>Client Route: {result}</h1>;
}
