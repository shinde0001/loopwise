#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat strength = (cv::Mat_<uchar>(1, 6) << 5, 40, 120, 121, 200, 255);
    cv::Mat edges;
    cv::threshold(strength, edges, 120, 255, cv::THRESH_BINARY);
    for (int c = 0; c < edges.cols; ++c) {
        std::cout << static_cast<int>(edges.at<uchar>(0, c)) << " ";
    }
    std::cout << "\n";
    return 0;
}
