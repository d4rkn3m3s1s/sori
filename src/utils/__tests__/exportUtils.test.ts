
import { generateCSVContent, ExportData } from '../exportUtils';

const data: ExportData = {
  title: 'Test CSV',
  headers: ['Name', 'Description', 'Location'],
  rows: [
    ['Simple', 'No commas here', 'New York'],
    ['Comma', 'Contains, a comma', 'Los Angeles'],
    ['Quote', 'Contains "quotes"', 'Chicago'],
    ['Mixed', 'Contains, commas "and" quotes', 'Houston']
  ]
};

const expectedRow2 = 'Comma,"Contains, a comma",Los Angeles';
const expectedRow3 = 'Quote,"Contains ""quotes""",Chicago';
const expectedRow4 = 'Mixed,"Contains, commas ""and"" quotes",Houston';

const runTest = () => {
    const csvContent = generateCSVContent(data);

    console.log('Generated CSV Content:\n' + csvContent);

    let passed = true;

    if (!csvContent.includes(expectedRow2)) {
        console.error(`❌ FAIL: Expected row to be escaped: ${expectedRow2}`);
        passed = false;
    } else {
        console.log(`✅ PASS: Row 2 escaped correctly.`);
    }

    if (!csvContent.includes(expectedRow3)) {
        console.error(`❌ FAIL: Expected row to be escaped: ${expectedRow3}`);
        passed = false;
    } else {
         console.log(`✅ PASS: Row 3 escaped correctly.`);
    }

    if (!csvContent.includes(expectedRow4)) {
        console.error(`❌ FAIL: Expected row to be escaped: ${expectedRow4}`);
        passed = false;
    } else {
         console.log(`✅ PASS: Row 4 escaped correctly.`);
    }

    if (passed) {
        console.log('All tests passed!');
    } else {
        console.log('Tests failed!');
    }
}

runTest();
