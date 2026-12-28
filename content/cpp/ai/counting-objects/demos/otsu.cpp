#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int count_groups(const cv::Mat& black_white) {
    cv::Mat labels;
    return cv::connectedComponents(black_white, labels, 8, CV_32S) - 1;
}

int main() {
    cv::Mat dim(12, 20, CV_8UC1, cv::Scalar(20));
    cv::circle(dim, cv::Point(4, 4), 3, cv::Scalar(100), cv::FILLED);
    cv::circle(dim, cv::Point(14, 6), 4, cv::Scalar(100), cv::FILLED);
    cv::Mat fixed;
    cv::Mat chosen;
    cv::threshold(dim, fixed, 127, 255, cv::THRESH_BINARY);
    double limit = cv::threshold(dim, chosen, 0, 255, cv::THRESH_BINARY | cv::THRESH_OTSU);
    std::cout << "dim photo, limit 127:   " << count_groups(fixed) << " coins\n";
    std::cout << "dim photo, Otsu " << limit << ": " << count_groups(chosen) << " coins\n";
    return 0;
}
