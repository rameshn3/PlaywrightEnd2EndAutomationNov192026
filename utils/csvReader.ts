import fs from 'fs';
import {parse} from 'csv-parse/sync';
import path from 'path/win32';

export function readCSVData<T>(filePath: string): T[] {

    const absolutePath = path.resolve(process.cwd(), filePath);
    const fileContent = fs.readFileSync(absolutePath, 'utf8');
    const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        bom: true
    });

    console.log('CSV parsed records:', records);

    return records as T[];
}