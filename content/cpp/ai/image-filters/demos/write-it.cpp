#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat plate(7, 9, CV_8UC1, cv::Scalar(120));
    plate.at<uchar>(2, 2) = 250;
    plate.at<uchar>(4, 6) = 5;

    cv::Mat soft;
    cv::blur(plate, soft, cv::Size(3, 3));
    double lowest = 0.0;
    double highest = 0.0;
    cv::minMaxLoc(plate, &lowest, &highest);
    std::cout << "photo:  " << lowest << " to " << highest << "\n";
    cv::minMaxLoc(soft, &lowest, &highest);
    std::cout << "blur:   " << lowest << " to " << highest << "\n";
    return 0;
}
