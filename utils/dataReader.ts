import fs from 'fs';

export function readTestData<T>(filePath: string): any {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data) as T;
    } catch (error) {
        throw new Error(`Error reading test data from ${filePath}: ${error}`);
    }
}
