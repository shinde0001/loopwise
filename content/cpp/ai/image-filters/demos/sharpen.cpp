#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat edge(5, 8, CV_8UC1, cv::Scalar(60));
    edge.colRange(4, 8).setTo(cv::Scalar(180));

    cv::Mat kernel = (cv::Mat_<float>(3, 3) << 0, -1, 0,
                                              -1, 5, -1,
                                               0, -1, 0);
    cv::Mat sharp;
    cv::filter2D(edge, sharp, -1, kernel);
    std::cout << "before: ";
    for (int c = 0; c < edge.cols; ++c) std::cout << static_cast<int>(edge.at<uchar>(2, c)) << " ";
    std::cout << "\nafter:  ";
    for (int c = 0; c < sharp.cols; ++c) std::cout << static_cast<int>(sharp.at<uchar>(2, c)) << " ";
    std::cout << "\n";
    return 0;
}
