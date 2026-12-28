#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>
#include <string>

void show(const std::string& name, const cv::Mat& grey) {
    std::cout << name << ":\n";
    for (int r = 0; r < grey.rows; ++r) {
        for (int c = 0; c < grey.cols; ++c) {
            std::cout << std::setw(4) << static_cast<int>(grey.at<uchar>(r, c));
        }
        std::cout << "\n";
    }
}

int main() {
    cv::Mat plate(5, 9, CV_8UC1, cv::Scalar(120));
    plate.at<uchar>(2, 4) = 250;

    cv::Mat soft;
    cv::Mat middle;
    cv::blur(plate, soft, cv::Size(3, 3));
    cv::medianBlur(plate, middle, 3);

    show("photo", plate);
    show("blur 3x3", soft);
    show("median 3", middle);
    return 0;
}
