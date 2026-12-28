#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <algorithm>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    int rows = 0;
    int cols = 0;
    std::cin >> rows >> cols;
    cv::Mat photo(rows, cols, CV_8UC1);
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            int value = 0;
            std::cin >> value;
            photo.at<uchar>(r, c) = static_cast<uchar>(value);
        }
    }
    cv::Mat shapes;
    cv::threshold(photo, shapes, 127, 255, cv::THRESH_BINARY);
    std::vector<std::vector<cv::Point>> outlines;
    cv::findContours(shapes, outlines, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    std::sort(outlines.begin(), outlines.end(), [](const auto& a, const auto& b) {
        cv::Rect ra = cv::boundingRect(a);
        cv::Rect rb = cv::boundingRect(b);
        return ra.x != rb.x ? ra.x < rb.x : ra.y < rb.y;
    });
    std::cout << std::fixed << std::setprecision(1);
    std::cout << "Shapes: " << outlines.size() << "\n";
    for (std::size_t i = 0; i < outlines.size(); ++i) {
        cv::Rect box = cv::boundingRect(outlines[i]);
        std::cout << "Shape " << i + 1 << ": " << box.width << "x" << box.height << " at (" << box.x << ", " << box.y
                  << "), area " << cv::contourArea(outlines[i]) << ", pixels " << cv::countNonZero(shapes(box)) << "\n";
    }
    return 0;
}
