#include <opencv2/core.hpp>
#include <opencv2/imgproc.hp>
#include <iostream>

int main() {
    cv::Mat plate(3, 3, CV_8UC1, cv::Scalar(100));
    cv::Mat lines;
    cv::Canny(plate, lines, 50, 150);
    std::cout << cv::countNonZero(lines) << "\n";
    return 0;
}
