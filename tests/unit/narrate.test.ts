import { expect, it } from "vitest";
import { narrate } from "../../src/components/Machine";
import { runner } from "../../src/lib/runner";

const say = async (code: string) => {
  const t = await runner.trace({ language: "c", code, stdin: "" });
  return t.steps.map((_, i) => narrate(t.steps, i, t.stdout)).join("\n");
};

it("names the place of an array or table that changed", async () => {
  const s = await say(`int main(void) {
    int a[3] = {1, 2, 3};
    int t[2][2] = {{1, 2}, {3, 4}};
    a[1] = 9;
    t[1][0] = 7;
    return 0;
}`);
  expect(s).toContain("a[1] changed from 2 to 9.");
  expect(s).toContain("t[1][0] changed from 3 to 7.");
});

it("says where a pointer points, and never shows a raw address", async () => {
  const s = await say(`int main(void) {
    int left = 1;
    int right = 2;
    int *p = &left;
    p = &right;
    *p = 5;
    return 0;
}`);
  expect(s).toContain("p now points to left.");
  expect(s).toContain("p now points to right.");
  expect(s).toContain("right changed from 2 to 5.");
  expect(s).not.toContain("0x");
});

it("keeps two variables with the same name apart", async () => {
  const s = await say(`int main(void) {
    int fee = 2;
    {
        int fee = 0;
        fee = 7;
        fee = fee + 1;
    }
    fee = 3;
    return fee;
}`);
  expect(s).toContain("fee changed from 0 to 7.");
  expect(s).toContain("fee changed from 2 to 3.");
  expect(s).not.toContain("from 2 to 0");
});
