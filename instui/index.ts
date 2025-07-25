/*
 * The MIT License (MIT)
 *
 * Copyright (c) 2015 - present Instructure, Inc.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import setupThemes from "./setupThemes.js";

//Primitives
// const PRIMITIVES_FILE_PATH = "output/primitives.ts";
// const PRIMITIVES_TYPE_FILE_PATH = "types/primitives.d.ts";

// const primitives = generatePrimitives(input.primitives);
// const primitiveTypes = generateType(primitives);

// const primitiveFileContent = `
// const primitives = ${JSON.stringify(primitives)}
// export default primitives
// `;

// const primitiveTypesContent = `
// type Primitives = ${primitiveTypes}
// export default Primitives
// `;

// createFile(PRIMITIVES_FILE_PATH, primitiveFileContent);
// createFile(PRIMITIVES_TYPE_FILE_PATH, primitiveTypesContent);

//
//Semantics
setupThemes("output");
