#include <opencv2/core.hpp>
#include <iostream>

int main() {
    cv::Mat part = cv::Mat(1, 3, CV_8UC1, cv::Scalar(200));
    part.at<uchar>(0, 2) = 40;

    cv::Mat brighter = part + 100;
    int plain = 200 + 100;
    std::cout << "int:  " << plain << "\n";
    std::cout << "Mat:  ";
    for (int c = 0; c < brighter.cols; ++c) {
        std::cout << static_cast<int>(brighter.at<uchar>(0, c)) << " ";
    }
    std::cout << "\n";
    std::cout << "cast: " << static_cast<int>(static_cast<uchar>(plain)) << "\n";
    return 0;
}
