#include <opencv2/core.hpp>
#include <iostream>

int main() {
    cv::Mat photo = cv::Mat::zeros(2, 3, CV_8UC3);
    photo.at<cv::Vec3b>(0, 0) = cv::Vec3b(255, 0, 0);
    photo.at<cv::Vec3b>(0, 1) = cv::Vec3b(0, 255, 0);
    photo.at<cv::Vec3b>(0, 2) = cv::Vec3b(0, 0, 255);

    cv::Vec3b first = photo.at<cv::Vec3b>(0, 0);
    std::cout << "channels: " << photo.channels() << ", bytes: " << photo.total() * photo.elemSize() << "\n";
    std::cout << "first pixel: " << static_cast<int>(first[0]) << " " << static_cast<int>(first[1]) << " " << static_cast<int>(first[2]) << "\n";
    return 0;
}
