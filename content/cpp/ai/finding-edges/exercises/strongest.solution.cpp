#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    int rows = 0;
    int cols = 0;
    std::cin >> rows >> cols;
    cv::Mat img(rows, cols, CV_8UC1);
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            int value = 0;
            std::cin >> value;
            img.at<uchar>(r, c) = static_cast<uchar>(value);
        }
    }
    cv::Mat across;
    cv::Sobel(img, across, CV_16S, 1, 0);
    double strongest = 0.0;
    cv::minMaxLoc(cv::abs(across), nullptr, &strongest);
    std::cout << "strongest: " << strongest << "\n";
    return 0;
}
