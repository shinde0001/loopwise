import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { runner } from "@/lib/runner";

const cpp = (code: string) => runner.run({ language: "cpp", code, stdin: "" });
const hasEigen = existsSync("/usr/include/eigen3/Eigen/Dense");
const hasCv = existsSync("/usr/include/opencv4/opencv2/core.hpp");

describe("C++ Eigen and OpenCV in the sandbox", () => {
  it.skipIf(!hasEigen)("runs a tiny Eigen program", async () => {
    const r = await cpp(`#include <Eigen/Dense>
#include <iostream>
int main() {
  Eigen::Matrix2d A; A << 2, 0, 0, 4;
  Eigen::Vector2d b(2, 8);
  std::cout << A.colPivHouseholderQr().solve(b).transpose() << "\\n" << A * A << "\\n";
}`);
    expect({ s: r.status, e: r.stderr, d: r.diagnostics?.slice(0, 3) }).toEqual({ s: "ok", e: "", d: [] });
    expect(r.stdout).toBe("1 2\n 4  0\n 0 16\n");
  }, 90_000);

  it.skipIf(!hasCv)("runs a tiny OpenCV program: Mat 3x3 and a blur", async () => {
    const r = await cpp(`#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>
int main() {
  cv::Mat m = (cv::Mat_<uchar>(3, 3) << 0, 0, 0, 0, 90, 0, 0, 0, 0);
  cv::Mat b; cv::blur(m, b, cv::Size(3, 3));
  std::cout << m.rows << "x" << m.cols << " " << cv::format(b, cv::Formatter::FMT_CSV) << "\\n";
  std::cout << (int)b.at<uchar>(1, 1) << " " << cv::sum(m)[0] << "\\n";
}`);
    expect({ s: r.status, e: r.stderr, d: r.diagnostics?.slice(0, 3) }).toEqual({ s: "ok", e: "", d: [] });
    expect(r.stdout).toBe("3x3  40,  20,  40\n 20,  10,  20\n 40,  20,  40\n\n10 90\n");
  }, 120_000);
});
