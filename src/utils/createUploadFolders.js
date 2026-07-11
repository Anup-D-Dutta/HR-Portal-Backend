const fs = require("fs");
const path = require("path");

const folders = [
  "src/uploads/profile",
  "src/uploads/resumes",
  "src/uploads/documents",
  "src/uploads/payslips",
  "src/uploads/temp"
];

const createUploadFolders = () => {

  folders.forEach(folder => {

    const folderPath =
      path.join(process.cwd(), folder);

    if (
      !fs.existsSync(folderPath)
    ) {
      fs.mkdirSync(
        folderPath,
        { recursive: true }
      );

      console.log(
        `Created: ${folder}`
      );
    }
  });
};

module.exports =
createUploadFolders;