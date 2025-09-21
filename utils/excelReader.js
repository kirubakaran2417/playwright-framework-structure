const XLSX = require('xlsx');

exports.readExcelData = (filePath, sheetName) => {
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(sheet);
};