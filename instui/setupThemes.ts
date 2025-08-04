import fs from "fs";
import createFile from "./utils/createFile.js";
import { generatePrimitives, generateType } from "./generatePrimitives.js";
import generateSemantics, {
  generateSemanticsType,
} from "./generateSemantics.js";
import generateComponent, {
  generateComponentType,
} from "./generateComponents.js";

const rawData = fs.readFileSync("tokens.json");
const input = JSON.parse(rawData.toString());
// transform to an object for easier handling
export const transformThemes = (themes) =>
  themes.reduce((acc, theme) => {
    const tokenSets = Object.keys(theme.selectedTokenSets).reduce(
      (acc, tokenSet) => {
        if (tokenSet.includes("primitives")) {
          return { ...acc, primitives: tokenSet };
        }
        if (tokenSet.includes("semantic")) {
          return { ...acc, semantic: tokenSet };
        }
        if (theme.selectedTokenSets[tokenSet] === "enabled") {
          return { ...acc, components: [...acc.components, tokenSet] };
        }
        return acc;
      },
      { primitives: "", semantic: "", components: [] }
    );

    return { ...acc, [theme.name]: tokenSets };
  }, {});

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const setupThemes = (targetPath) => {
  const themeData = transformThemes(input["$themes"]);

  Object.keys(themeData).forEach((theme) => {
    const themePath = `${targetPath}/${theme}`;
    fs.rmSync(themePath, { recursive: true, force: true });
    fs.mkdirSync(themePath, { recursive: true });

    // primitives
    const primitives = generatePrimitives(input[themeData[theme].primitives]);
    const primitiveTypes = generateType(primitives);

    const primitivesFileContent = `
          export type Primitives = ${primitiveTypes}

          const primitives: Primitives = ${JSON.stringify(primitives)}
          export default primitives
          `;

    createFile(`${themePath}/primitives.ts`, primitivesFileContent);

    // semantics
    const semantics = generateSemantics(input[themeData[theme].semantic]);
    const semanticsTypes = generateSemanticsType(
      input[themeData[theme].semantic]
    );
    const semanticsFileContent = `
        import primitives from "./primitives.js"
        import type {Primitives} from "./primitives.js"

        export type Semantics = ${semanticsTypes}

        const semantics: Semantics = {${semantics}}
        export default semantics
          `;
    createFile(`${themePath}/semantics.ts`, semanticsFileContent);

    //components
    themeData[theme].components.forEach((componentpath) => {
      const componentName =
        componentpath.split("/")[componentpath.split("/").length - 1];

      const component = generateComponent(input[componentpath][componentName]);
      const componentTypes = generateComponentType(
        input[componentpath][componentName]
      );

      const componentFileContent = `
        import semantics from "../semantics.js"
        import type {Semantics} from "../semantics.js"

        type ${capitalize(componentName)} = ${componentTypes}

        const ${componentName}: ${capitalize(componentName)} = {${component}}
        export default ${componentName}
          `;

      createFile(
        `${themePath}/components/${componentName}.ts`,
        componentFileContent
      );
    });

    //index file
    const componentImports = themeData[theme].components
      .map((componentpath) => {
        const componentName =
          componentpath.split("/")[componentpath.split("/").length - 1];

        return `import ${componentName} from "./components/${componentName}"`;
      })
      .join("\n");
    const componentNames = themeData[theme].components
      .map(
        (componentpath) =>
          componentpath.split("/")[componentpath.split("/").length - 1]
      )
      .join(",\n");
    const indexFileContent = `
      import primitives from "./primitives";
      import semantics from "./semantics";
      ${componentImports}

      const theme = {
        primitives,
        semantics,
        components: {
          ${componentNames}
        },
      };

      export default theme
      `;
    createFile(`${themePath}/index.ts`, indexFileContent);
  });

  // export index.ts
  const themeImports = Object.keys(themeData)
    .map((theme) => `import ${theme} from "./${theme}"`)
    .join("\n");
  const themeExports = Object.keys(themeData)
    .map((theme) => theme)
    .join(",\n");

  const exportIndexFileContent = `
    ${themeImports}
    export {
      ${themeExports}
    }
  `;
  createFile(`${targetPath}/index.ts`, exportIndexFileContent);
};

export default setupThemes;
