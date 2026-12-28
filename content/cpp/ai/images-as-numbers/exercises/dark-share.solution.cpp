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
    int dark = cv::countNonZero(img < 100);
    double share = 100.0 * dark / static_cast<double>(img.total());
    std::cout << "dark: " << dark << " of " << img.total() << "\n";
    std::cout << std::fixed << std::setprecision(1) << "share: " << share << "%\n";
    return 0;
}
