const { globSync } = require('glob');
const { readFileSync, writeFileSync } = require('fs');

// File system support
const readFile = (path) => ({ path, content: readFileSync(path).toString() });
const writeFile = ({ path, content }) => writeFileSync(path, content);

// Fix methods
const fixTilde = ({ path, content }) => {
  return {
    path,
    content: content.replace(/(([\"\'])~@)/gm, '$2@')
  };
};

module.exports = () => {
  console.log('Fixing the foundation.');

  globSync('./node_modules/@lely/foundation/**/*.scss').map(readFile).map(fixTilde).map(writeFile);

  console.log("Applied the foundation's @forward rules.");
};
