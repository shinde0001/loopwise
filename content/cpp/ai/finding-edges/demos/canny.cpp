#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>

int main() {
    cv::Mat plate(7, 12, CV_8UC1, cv::Scalar(180));
    plate.colRange(4, 6).setTo(cv::Scalar(60));

    cv::Mat soft;
    cv::Mat lines;
    cv::GaussianBlur(plate, soft, cv::Size(3, 3), 0);
    cv::Canny(soft, lines, 50, 150);
    for (int r = 0; r < lines.rows; ++r) {
        for (int c = 0; c < lines.cols; ++c) {
            std::cout << std::setw(4) << static_cast<int>(lines.at<uchar>(r, c));
        }
        std::cout << "\n";
    }
    std::cout << "edge pixels: " << cv::countNonZero(lines) << "\n";
    return 0;
}
