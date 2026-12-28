#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat plate(5, 9, CV_8UC1, cv::Scalar(200));
    for (int r = 0; r < plate.rows; ++r) {
        plate.at<uchar>(r, 4) = 60;
    }
    cv::Mat soft;
    cv::Mat middle;
    cv::blur(plate, soft, cv::Size(3, 3));
    cv::medianBlur(plate, middle, 3);
    std::cout << "crack, row 2:  ";
    for (int c = 2; c <= 6; ++c) std::cout << static_cast<int>(plate.at<uchar>(2, c)) << " ";
    std::cout << "\nafter blur:    ";
    for (int c = 2; c <= 6; ++c) std::cout << static_cast<int>(soft.at<uchar>(2, c)) << " ";
    std::cout << "\nafter median:  ";
    for (int c = 2; c <= 6; ++c) std::cout << static_cast<int>(middle.at<uchar>(2, c)) << " ";
    std::cout << "\n";
    return 0;
}
