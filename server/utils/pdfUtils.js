import fs from "fs";
import axios from "axios";
import pdfjsLib from "pdfjs-dist/legacy/build/pdf.js"; 
// import * as pdfjsLib from "pdfjs-dist/build/pdf.node.js";

// Set worker to null to disable the need for worker in Node.js
pdfjsLib.GlobalWorkerOptions.workerSrc = null;

export const extractTextFromPDF = async (filePathOrUrl) => {
  try {
    let fileData;
    if (filePathOrUrl.startsWith("http")) {
      const response = await axios.get(filePathOrUrl, { responseType: "arraybuffer" });
      fileData = new Uint8Array(response.data);
    } else {
      fileData = new Uint8Array(fs.readFileSync(filePathOrUrl));
    }
    const pdf = await pdfjsLib.getDocument({ data: fileData }).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items.map((item) => item.str).join(" ");
      text += strings + "\n";
    }

    return text;
  } catch (err) {
    console.error("❌ PDF extraction failed:", err);
    throw err;
  }
};
