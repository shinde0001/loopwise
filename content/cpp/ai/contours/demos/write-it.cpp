#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>
#include <vector>

int main() {
    cv::Mat shapes = cv::Mat::zeros(12, 12, CV_8UC1);
    cv::rectangle(shapes, cv::Point(1, 1), cv::Point(5, 3), cv::Scalar(255), cv::FILLED);
    cv::rectangle(shapes, cv::Point(3, 6), cv::Point(10, 10), cv::Scalar(255), cv::FILLED);

    std::vector<std::vector<cv::Point>> outlines;
    cv::findContours(shapes, outlines, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    double total = 0.0;
    for (const auto& outline : outlines) {
        total += cv::contourArea(outline);
    }
    std::cout << "outlines: " << outlines.size() << "\n";
    std::cout << "sum of the areas: " << total << "\n";
    std::cout << "white pixels: " << cv::countNonZero(shapes) << "\n";
    return 0;
}
