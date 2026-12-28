#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    int k = 0;
    std::cin >> k;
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
    cv::Mat out;
    // Blur img into out with a square of k by k pixels.
    out = img.clone();
    for (int r = 0; r < out.rows; ++r) {
        for (int c = 0; c < out.cols; ++c) {
            std::cout << (c > 0 ? " " : "") << static_cast<int>(out.at<uchar>(r, c));
        }
        std::cout << "\n";
    }
    return 0;
}
