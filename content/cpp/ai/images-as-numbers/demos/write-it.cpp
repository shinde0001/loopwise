#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>

int main() {
    cv::Mat part = cv::Mat::zeros(6, 10, CV_8UC1);
    cv::rectangle(part, cv::Point(1, 1), cv::Point(8, 4), cv::Scalar(180), cv::FILLED);
    part.at<uchar>(3, 5) = 31;
    part.at<uchar>(3, 6) = 31;

    cv::Mat plate = part(cv::Rect(1, 1, 8, 4));
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "whole picture: " << cv::mean(part)[0] << "\n";
    std::cout << "plate only:    " << cv::mean(plate)[0] << "\n";
    return 0;
}
