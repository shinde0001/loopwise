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
    // img < 100 is a new picture: 255 where the pixel is dark, 0 where it is not.
    int dark = 0;
    double share = 0.0;
    std::cout << "dark: " << dark << " of " << img.total() << "\n";
    std::cout << std::fixed << std::setprecision(1) << "share: " << share << "%\n";
    return 0;
}
