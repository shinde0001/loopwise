#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    cv::Mat photo = cv::Mat::zeros(10, 14, CV_8UC1);
    cv::rectangle(photo, cv::Point(1, 1), cv::Point(4, 4), cv::Scalar(220), cv::FILLED);
    cv::rectangle(photo, cv::Point(7, 6), cv::Point(12, 8), cv::Scalar(180), cv::FILLED);
    photo.at<uchar>(8, 2) = 255;

    cv::Mat shapes;
    cv::threshold(photo, shapes, 127, 255, cv::THRESH_BINARY);

    std::vector<std::vector<cv::Point>> outlines;
    cv::findContours(shapes, outlines, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    std::sort(outlines.begin(), outlines.end(), [](const auto& a, const auto& b) {
        return cv::boundingRect(a).x < cv::boundingRect(b).x;
    });

    std::cout << "outlines: " << outlines.size() << "\n";
    for (std::size_t i = 0; i < outlines.size(); ++i) {
        cv::Rect box = cv::boundingRect(outlines[i]);
        std::cout << "shape " << i + 1 << ": box " << box.width << "x" << box.height
                  << " at column " << box.x << ", row " << box.y
                  << ", corners " << outlines[i].size()
                  << ", area " << cv::contourArea(outlines[i])
                  << ", length " << cv::arcLength(outlines[i], true)
                  << ", pixels " << cv::countNonZero(shapes(box)) << "\n";
    }
    return 0;
}
