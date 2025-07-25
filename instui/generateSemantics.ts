const isReference = (expression) =>
  expression[0] === "{" && expression[expression.length - 1] === "}";

const formatSemantic = (collection, key?: string) => {
  const value = key ? collection[key] : collection;
  if (typeof value === "object" && !value.value && !value.type) {
    return Object.keys(value).reduce((acc, key) => {
      return { ...acc, [key]: formatSemantic(value, key) };
    }, {});
  }
  return value.value;
};

const formatReference = (reference) => {
  const referenceArr = reference.slice(1, -1).split(".");
  const lastElement = referenceArr[referenceArr.length - 1];

  if (!isNaN(Number(lastElement))) {
    return `primitives.${referenceArr.slice(0, -1).join(".")}[${lastElement}],\n`;
  }
  return `primitives.${reference.slice(1, -1)},\n`;
};

export const resolveReferences = (semantics, key?: string) => {
  const value = key ? semantics[key] : semantics;
  if (typeof value === "object" && !value.value && !value.type) {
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
    return `Primitives${value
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

export const generateTypeData = (semantics, key?: string) => {
  const value = key ? semantics[key] : semantics;

  if (typeof value === "object") {
    return Object.keys(value).reduce((acc, key, index) => {
      if (typeof value[key] === "object") {
        return (
          acc +
          `${key}: {${generateTypeData(value, key)}}${index + 1 === Object.keys(value).length ? "" : ", "}`
        );
      }
      return acc + `${key}: ${generateTypeData(value, key)}`;
    }, "");
  }

  if (isReference(value)) {
    return `Primitives${value
      .slice(1, -1)
      .split(".")
      .map((val) => `['${val}']`)
      .join("")}, `;
  }
  return `${typeof value}, `;
};

const generateSemantics = (data) => {
  const formattedSemantic = formatSemantic(data);

  return resolveReferences(formattedSemantic);
};

export const generateSemanticsType = (data) => {
  const formattedSemantic = formatSemantic(data);

  return `{${resolveTypeReferences(formattedSemantic)}}`;
};

export default generateSemantics;
