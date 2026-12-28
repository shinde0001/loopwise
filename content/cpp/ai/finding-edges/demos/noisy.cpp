#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat plate(9, 9, CV_8UC1, cv::Scalar(120));
    plate.at<uchar>(4, 4) = 250;

    cv::Mat raw;
    cv::Mat clean;
    cv::Mat middle;
    cv::Canny(plate, raw, 50, 150);
    cv::medianBlur(plate, middle, 3);
    cv::Canny(middle, clean, 50, 150);
    std::cout << "edge pixels, raw photo:    " << cv::countNonZero(raw) << "\n";
    std::cout << "edge pixels, after median: " << cv::countNonZero(clean) << "\n";
    return 0;
}
