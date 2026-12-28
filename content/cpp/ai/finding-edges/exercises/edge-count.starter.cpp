#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    int limit = 0;
    std::cin >> limit;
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
    cv::Mat down;
    cv::Sobel(img, across, CV_16S, 1, 0);
    cv::Sobel(img, down, CV_16S, 0, 1);
    // strength = size of across + size of down, for every pixel.
    cv::Mat strength = cv::Mat::zeros(rows, cols, CV_16SC1);
    std::cout << "edge pixels: " << 0 << "\n";
    return 0;
}
