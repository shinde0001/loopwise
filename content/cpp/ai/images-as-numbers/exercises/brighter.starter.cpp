#include <opencv2/core.hpp>
#include <iostream>

int main() {
    int k = 0;
    int rows = 0;
    int cols = 0;
    std::cin >> k >> rows >> cols;
    cv::Mat img(rows, cols, CV_8UC1);
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            int value = 0;
            std::cin >> value;
            img.at<uchar>(r, c) = static_cast<uchar>(value);
        }
    }
    // Make out the same as img, but brighter by k. What happens at 255 and at 0?
    cv::Mat out = img.clone();
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            std::cout << (c > 0 ? " " : "") << static_cast<int>(out.at<uchar>(r, c));
        }
        std::cout << "\n";
    }
    return 0;
}
