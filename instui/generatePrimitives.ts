export const generatePrimitives = (collection, key?: string) => {
  const value = key ? collection[key] : collection;
  if (typeof value === "object" && !value.value && !value.type) {
    return Object.keys(value).reduce((acc, key) => {
      return { ...acc, [key]: generatePrimitives(value, key) };
    }, {});
  }

  if (!isNaN(Number(value.value))) {
    return Number(value.value);
  }

  return value.value;
};

const generateTypeData = (primitives, key?: string) => {
  const value = key ? primitives[key] : primitives;
  if (typeof value === "object" && !value.value && !value.type) {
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
  if (!isNaN(Number(value))) {
    return "number, ";
  }

  return `${typeof value}, `;
};

export const generateType = (primitives, key?: string) => {
  const typeData = generateTypeData(primitives, key);

  return `{${typeData}}`;
};
export default generatePrimitives;
