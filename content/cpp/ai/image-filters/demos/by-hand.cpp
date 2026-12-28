#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat plate(5, 9, CV_8UC1, cv::Scalar(120));
    plate.at<uchar>(2, 4) = 250;

    int sum = 0;
    for (int r = 1; r <= 3; ++r) {
        for (int c = 3; c <= 5; ++c) {
            sum += plate.at<uchar>(r, c);
        }
    }
    cv::Mat soft;
    cv::blur(plate, soft, cv::Size(3, 3));
    std::cout << "sum of the 3x3 square: " << sum << "\n";
    std::cout << "sum / 9: " << sum / 9.0 << "\n";
    std::cout << "blur says: " << static_cast<int>(soft.at<uchar>(2, 4)) << "\n";
    return 0;
}
