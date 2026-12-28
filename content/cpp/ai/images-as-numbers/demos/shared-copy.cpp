#include <opencv2/core.hpp>
#include <iostream>

int main() {
    cv::Mat part = cv::Mat(2, 2, CV_8UC1, cv::Scalar(100));
    cv::Mat same = part;
    cv::Mat copy = part.clone();

    same.at<uchar>(0, 0) = 0;
    std::cout << "part: " << static_cast<int>(part.at<uchar>(0, 0)) << "\n";
    std::cout << "same: " << static_cast<int>(same.at<uchar>(0, 0)) << "\n";
    std::cout << "copy: " << static_cast<int>(copy.at<uchar>(0, 0)) << "\n";
    return 0;
}
