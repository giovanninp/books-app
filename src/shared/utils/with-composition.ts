export const withComposition = <
  R extends React.ElementType,
  NK extends string,
  NC extends Record<NK, React.ElementType>,
>(
  RootComponent: R,
  nested: NC,
) => {
  return Object.assign(RootComponent, nested);
};
