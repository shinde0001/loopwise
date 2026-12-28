#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    cv::Mat shapes = cv::Mat::zeros(7, 7, CV_8UC1);
    cv::rectangle(shapes, cv::Point(1, 1), cv::Point(5, 5), cv::Scalar(255), cv::FILLED);

    std::vector<std::vector<cv::Point>> outlines;
    cv::findContours(shapes, outlines, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    cv::Mat drawn = cv::Mat::zeros(7, 7, CV_8UC1);
    cv::drawContours(drawn, outlines, 0, cv::Scalar(255), 1);
    for (int r = 0; r < drawn.rows; ++r) {
        for (int c = 0; c < drawn.cols; ++c) {
            std::cout << (drawn.at<uchar>(r, c) > 0 ? '#' : '.');
        }
        std::cout << "\n";
    }
    std::cout << "area " << cv::contourArea(outlines[0]) << ", pixels " << cv::countNonZero(shapes) << "\n";
    return 0;
}
