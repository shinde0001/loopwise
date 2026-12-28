#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>
#include <vector>

int main() {
    cv::Mat photo = cv::Mat::zeros(5, 12, CV_8UC1);
    photo.colRange(1, 5).setTo(cv::Scalar(220));
    photo.colRange(5, 7).setTo(cv::Scalar(90));
    photo.colRange(7, 11).setTo(cv::Scalar(220));

    for (int level : {50, 127, 230}) {
        cv::Mat shapes;
        cv::threshold(photo, shapes, level, 255, cv::THRESH_BINARY);
        std::vector<std::vector<cv::Point>> outlines;
        cv::findContours(shapes, outlines, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
        std::cout << "limit " << level << ": " << outlines.size() << " shape(s)\n";
    }
    return 0;
}
