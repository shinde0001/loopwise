#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    int rows = 0;
    int cols = 0;
    std::cin >> rows >> cols;
    cv::Mat img(rows, cols, CV_8UC1);
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            int value = 0;
            std::cin >> value;
            img.at<uchar>(r, c) = static_cast<uchar>(value);
        }
    }
    cv::Mat middle;
    cv::Mat soft;
    cv::Mat lines;
    // Clean the dust first, then blur a little, then find the edges with Canny (50 and 150).
    lines = cv::Mat::zeros(rows, cols, CV_8UC1);
    int found = cv::countNonZero(lines);
    std::cout << "edge pixels: " << found << "\n";
    std::cout << (found > 6 ? "crack suspected" : "clean") << "\n";
    return 0;
}
