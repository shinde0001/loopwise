#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat strip = (cv::Mat_<uchar>(1, 5) << 10, 20, 30, 40, 50);
    cv::Mat soft;
    cv::blur(strip, soft, cv::Size(3, 1));
    for (int c = 0; c < soft.cols; ++c) {
        std::cout << static_cast<int>(soft.at<uchar>(0, c)) << " ";
    }
    std::cout << "\n";
    return 0;
}
