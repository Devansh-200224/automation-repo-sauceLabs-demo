import rows from './testdata.json';

import type { LoginRole } from '@support/credentials';

/**
 * One row per test case, projected from the "Test Data" tab of the test-case
 * workbook. The sheet is the source of truth; this file mirrors it minus the
 * App URL / Login User / Login Password columns, which live in the
 * environment (see .env.example).
 *
 * Sheet column          -> field
 * ---------------------------------------------
 * Data Set              -> dataSet
 * Login Role            -> loginRole
 * First Name            -> firstName
 * Last Name             -> lastName
 * Postal Code           -> postalCode
 * Product 1             -> product1
 * Product 2             -> product2
 * Sort Option           -> sortOption
 * First Listed Product  -> firstListedProduct
 * Last Listed Product   -> lastListedProduct
 * Item Total            -> itemTotal
 * Tax Amount            -> taxAmount
 * Order Total           -> orderTotal
 */
export interface TestData {
  readonly dataSet: string;
  readonly loginRole: LoginRole;
  readonly firstName?: string;
  readonly lastName?: string;
  readonly postalCode?: string;
  readonly product1?: string;
  readonly product2?: string;
  readonly sortOption?: string;
  readonly firstListedProduct?: string;
  readonly lastListedProduct?: string;
  readonly itemTotal?: string;
  readonly taxAmount?: string;
  readonly orderTotal?: string;
}

const data = rows as Record<string, TestData>;

/** Test data for one test case, by its Case Ref (e.g. "SD-CHK-06"). */
export function testData(caseRef: string): TestData {
  const row = data[caseRef];
  if (!row) {
    throw new Error(
      `No test data for ${caseRef}. Add a row to the "Test Data" tab and regenerate src/data/testdata.json.`
    );
  }
  return row;
}

/** A required field, with a message that names what to provision. */
export function requiredValue<K extends keyof TestData>(
  row: TestData,
  field: K
): NonNullable<TestData[K]> {
  const value = row[field];
  if (value === undefined || value === '') {
    throw new Error(`Test data ${row.dataSet} has no "${String(field)}" value.`);
  }
  return value as NonNullable<TestData[K]>;
}
