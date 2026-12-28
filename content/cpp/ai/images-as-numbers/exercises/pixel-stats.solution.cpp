#include <opencv2/core.hpp>
#include <iomanip>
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
    std::cout << "bytes: " << img.total() * img.elemSize() << "\n";
    std::cout << std::fixed << std::setprecision(2) << "mean: " << cv::mean(img)[0] << "\n";
    return 0;
}
