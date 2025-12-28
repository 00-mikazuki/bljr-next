import "server-only";

export const serverSideFunction = () => {
  console.log(
    `use multiple libraries,
       use environment variables,
       interact with a database,
       process confidential information`
  );
  return "server result";
};

/*
Simulated server-side utility function that performs operations
that should only run on the server, such as accessing environment
variables or interacting with a database.
server-only directive ensures this file is only included in server bundles.
If tried to be imported in a client component, it will throw an error.
*/
