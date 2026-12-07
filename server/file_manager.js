//Create file_manager.js:

const  fs = require("fs/promises");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const  ask = (question) =>
    new Promise(resolve =>rl.question(question, resolve));


async function fileManager() {
    while (true) {
        console.log("\n===== FILE MANAGEMENT SYSTEM =====");
        console.log("1. Create / Write File");
        console.log("2. Read File");
        console.log("3. Append File");
        console.log("4. Rename File");
        console.log("5. Copy File");
        console.log("6. Delete File");
        console.log("7. List Files");
        console.log("8. File Information");
        console.log("9. Create Directory");
        console.log("0. Exit");

const  choice = await ask("Enter your choice: ");
        try {
            let filename, content, newname;
            switch (choice) {
                case "1":
                    filename = await ask("Enter filename: ");
                    content = await ask("Enter content: ");
                    await fs.writeFile(filename, content);
                    console.log("File created/written successfully");
                    break;

                case "2":
                    filename = await ask("Enter filename: ");
                    content = await fs.readFile(filename, "utf8");
                    console.log("\nFile Content:\n" + content);
                    break;

                case "3":
                    filename = await ask("Enter filename: ");
                    newcontent = await ask("Enter additional content: ");
                    await fs.appendFile(filename, "\n" + newcontent);
                    console.log("Content appended successfully");
                    break;

                case "4":
                    filename = await ask("Current filename: ");
                    newname = await ask("New filename: ");
                    await fs.rename(filename, newname);
                    console.log("File renamed successfully");
                    break;

                case "5":

                    filename = await ask("Source filename: ");
                    newname = await ask("Destination filename: ");
                    await fs.copyFile(filename, newname);
                    console.log("File copied successfully");
                    break;

                case "6":
                    filename = await ask("Enter filename to delete: ");
                    await fs.unlink(filename);
                    console.log("File deleted successfully");
                    break;

                case "7":
                    filename = await ask("Enter directory path: ");
     const  files = await fs.readdir(filename);
                    console.log("\nDirectory contents:");
	     files.forEach(file => console.log(file));
                    break;
                case "8":
                    filename = await ask("Enter filename: ");
     const  stats = await fs.stat(filename);
                    console.log("Size:", stats.size, "bytes");
                    console.log("Is File:", stats.isFile());
                    console.log("Is Directory:", stats.isDirectory());
                    console.log("Modified:", stats.mtime);
                    break;

                case "9":
                    filename = await ask("Enter directory name: ");
                    await fs.mkdir(filename, { recursive: true });
                    console.log("Directory created successfully");
                    break;

                case "0":
                    console.log("Exiting File Manager");
    rl.close();
                    return;
                default:
                    console.log("Invalid choice");
            }
        }
        catch (error) {
            console.log("Error:", error.message);
        }
   }
}
fileManager(); //function calling statement

//Run:
//node file_manager.js
