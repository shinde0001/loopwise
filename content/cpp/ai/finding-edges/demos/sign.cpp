#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>

int main() {
    cv::Mat row = (cv::Mat_<uchar>(1, 8) << 200, 200, 200, 60, 60, 200, 200, 200);
    cv::Mat signedEdge;
    cv::Mat byteEdge;
    cv::Sobel(row, signedEdge, CV_16S, 1, 0);
    cv::Sobel(row, byteEdge, CV_8U, 1, 0);
    std::cout << "16-bit, with sign:";
    for (int c = 0; c < row.cols; ++c) std::cout << std::setw(5) << signedEdge.at<short>(0, c);
    std::cout << "\n8-bit:           ";
    for (int c = 0; c < row.cols; ++c) std::cout << std::setw(5) << static_cast<int>(byteEdge.at<uchar>(0, c));
    std::cout << "\n";
    return 0;
}
