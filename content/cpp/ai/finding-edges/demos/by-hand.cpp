#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>

int main() {
    cv::Mat row = (cv::Mat_<uchar>(1, 6) << 40, 40, 40, 200, 200, 200);
    std::cout << "next - before:";
    for (int c = 1; c + 1 < row.cols; ++c) {
        int jump = row.at<uchar>(0, c + 1) - row.at<uchar>(0, c - 1);
        std::cout << std::setw(5) << jump;
    }
    cv::Mat sobel;
    cv::Sobel(row, sobel, CV_16S, 1, 0);
    std::cout << "\nSobel:        ";
    for (int c = 1; c + 1 < row.cols; ++c) {
        std::cout << std::setw(5) << sobel.at<short>(0, c);
    }
    std::cout << "\n";
    return 0;
}
