#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat photo = cv::Mat::zeros(1, 3, CV_8UC3);
    photo.at<cv::Vec3b>(0, 0) = cv::Vec3b(255, 0, 0);
    photo.at<cv::Vec3b>(0, 1) = cv::Vec3b(0, 255, 0);
    photo.at<cv::Vec3b>(0, 2) = cv::Vec3b(0, 0, 255);

    cv::Mat grey;
    cv::cvtColor(photo, grey, cv::COLOR_BGR2GRAY);
    std::cout << "blue: " << static_cast<int>(grey.at<uchar>(0, 0)) << "\n";
    std::cout << "green: " << static_cast<int>(grey.at<uchar>(0, 1)) << "\n";
    std::cout << "red: " << static_cast<int>(grey.at<uchar>(0, 2)) << "\n";
    return 0;
}
