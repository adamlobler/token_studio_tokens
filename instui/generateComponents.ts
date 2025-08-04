const isReference = (expression) =>
  expression[0] === "{" && expression[expression.length - 1] === "}";

const formatComponent = (collection, key?: string) => {
  const value = key ? collection[key] : collection;
  if (typeof value === "object" && !value.value && !value.type) {
    return Object.keys(value).reduce((acc, key) => {
      return { ...acc, [key]: formatComponent(value, key) };
    }, {});
  }
  return value.value;
};

const formatReference = (reference) => {
  const referenceArr = reference.slice(1, -1).split(".");
  const lastElement = referenceArr[referenceArr.length - 1];

  if (!isNaN(Number(lastElement))) {
    return `semantics.${referenceArr.slice(0, -1).join(".")}[${lastElement}],\n`;
  }
  return `semantics.${reference.slice(1, -1)},\n`;
};

export const resolveReferences = (semantics, key?: string) => {
  const value = key ? semantics[key] : semantics;
  if (typeof value === "object") {
    return Object.keys(value).reduce((acc, key, index) => {

      if (typeof value[key] === "object") {
        return (
          acc +
          `"${key}": {${resolveReferences(value, key)}}${index + 1 === Object.keys(value).length ? "" : ",\n"}`
        );
      }
      return acc + `"${key}": ${resolveReferences(value, key)}`;
    }, "");
  }
  if (isReference(value)) {
      return formatReference(value);
    }
    
  if (!isNaN(Number(value))) {
    return `${value},\n`;
  }

  return `"${value}",\n`;
};

export const resolveTypeReferences = (semantics, key?: string) => {
  const value = key ? semantics[key] : semantics;
  if (typeof value === "object") {
    return Object.keys(value).reduce((acc, key, index) => {
      if (typeof value[key] === "object") {
        return (
          acc +
          `"${key}": {${resolveTypeReferences(value, key)}}${index + 1 === Object.keys(value).length ? "" : ",\n"}`
        );
      }
      return acc + `"${key}": ${resolveTypeReferences(value, key)}`;
    }, "");
  }

  if (isReference(value)) {
    return `Semantics${value
      .slice(1, -1)
      .split(".")
      .map((val) => `['${val}']`)
      .join("")}, `;
  }

  if (!isNaN(Number(value))) {
    return "number, ";
  }
  return `${typeof value}, `;
};

const generateComponent = (data) => {
  const formattedSemantic = formatComponent(data);
  
  return resolveReferences(formattedSemantic)
};

export const generateComponentType = (data) => {
  const formattedSemantic = formatComponent(data);

  return `{${resolveTypeReferences(formattedSemantic)}}`;
};

export default generateComponent;
