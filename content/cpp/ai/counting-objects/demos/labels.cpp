#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat shapes = cv::Mat::zeros(5, 9, CV_8UC1);
    shapes.rowRange(1, 3).colRange(1, 3).setTo(cv::Scalar(255));
    shapes.rowRange(1, 4).colRange(5, 8).setTo(cv::Scalar(255));
    shapes.at<uchar>(4, 0) = 255;

    cv::Mat labels;
    int count = cv::connectedComponents(shapes, labels, 8, CV_32S);
    for (int r = 0; r < labels.rows; ++r) {
        for (int c = 0; c < labels.cols; ++c) {
            std::cout << labels.at<int>(r, c) << " ";
        }
        std::cout << "\n";
    }
    std::cout << "labels including the background: " << count << "\n";
    return 0;
}
