import { serverSideFunction } from "@/utils/server-utils";
// import { clientSideFunction } from "@/utils/client-util";
// import ImageSlider from "@/components/ImageSlider";

export default function ServerRoutePage() {
  const result = serverSideFunction();
  return <h1>Server Route: {result}</h1>;
}

// export default function ServerRoutePage() {
//   const result = serverSideFunction();
//   return (
//     <>
//       <h1>Server Route: {result}</h1>
//       <ImageSlider />
//     </>
//   );
// }

// export default function ServerRoutePage() {
//   const result = clientSideFunction();
//   return <h1>Server Route: {result}</h1>;
// }
