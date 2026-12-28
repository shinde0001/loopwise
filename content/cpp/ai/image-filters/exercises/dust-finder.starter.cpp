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
    cv::Mat middle;
    cv::medianBlur(img, middle, 3);
    // gap should hold how far each pixel is from its median: use cv::absdiff.
    cv::Mat gap = cv::Mat::zeros(rows, cols, CV_8UC1);
    int found = 0;
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            if (gap.at<uchar>(r, c) > 50) {
                std::cout << "dust at row " << r << ", column " << c << "\n";
                ++found;
            }
        }
    }
    std::cout << "dust pixels: " << found << "\n";
    return 0;
}
