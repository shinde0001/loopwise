#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat plate(7, 12, CV_8UC1, cv::Scalar(180));
    plate.colRange(4, 6).setTo(cv::Scalar(150));

    cv::Mat soft;
    cv::Mat lines;
    cv::GaussianBlur(plate, soft, cv::Size(3, 3), 0);
    for (int low = 10; low <= 50; low += 10) {
        cv::Canny(soft, lines, low, 3 * low);
        std::cout << "low " << low << ", high " << 3 * low << ": " << cv::countNonZero(lines) << " edge pixels\n";
    }
    return 0;
}
