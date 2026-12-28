#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>

int main() {
    cv::Mat plate(7, 10, CV_8UC1, cv::Scalar(180));
    plate.colRange(4, 6).setTo(cv::Scalar(60));

    cv::Mat across;
    cv::Mat down;
    cv::Sobel(plate, across, CV_16S, 1, 0);
    cv::Sobel(plate, down, CV_16S, 0, 1);

    std::cout << "photo, row 3: ";
    for (int c = 0; c < plate.cols; ++c) {
        std::cout << std::setw(5) << static_cast<int>(plate.at<uchar>(3, c));
    }
    std::cout << "\nacross, row 3:";
    for (int c = 0; c < across.cols; ++c) {
        std::cout << std::setw(5) << across.at<short>(3, c);
    }
    std::cout << "\n";

    double lowest = 0.0;
    double highest = 0.0;
    cv::minMaxLoc(down, &lowest, &highest);
    std::cout << "down: from " << lowest << " to " << highest << "\n";

    cv::Mat strong = cv::abs(across) > 300;
    std::cout << "strong edge pixels: " << cv::countNonZero(strong) << "\n";
    return 0;
}
