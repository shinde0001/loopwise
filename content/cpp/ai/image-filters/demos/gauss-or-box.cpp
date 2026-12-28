#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat spike = cv::Mat::zeros(1, 9, CV_8UC1);
    spike.at<uchar>(0, 4) = 240;
    cv::Mat box;
    cv::Mat gauss;
    cv::blur(spike, box, cv::Size(5, 1));
    cv::GaussianBlur(spike, gauss, cv::Size(5, 1), 0);
    std::cout << "box:   ";
    for (int c = 0; c < box.cols; ++c) std::cout << static_cast<int>(box.at<uchar>(0, c)) << " ";
    std::cout << "\ngauss: ";
    for (int c = 0; c < gauss.cols; ++c) std::cout << static_cast<int>(gauss.at<uchar>(0, c)) << " ";
    std::cout << "\n";
    return 0;
}
