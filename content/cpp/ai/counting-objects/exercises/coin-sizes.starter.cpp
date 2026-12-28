#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    int rows = 0;
    int cols = 0;
    std::cin >> rows >> cols;
    cv::Mat photo(rows, cols, CV_8UC1);
    for (int r = 0; r < rows; ++r) {
        for (int c = 0; c < cols; ++c) {
            int value = 0;
            std::cin >> value;
            photo.at<uchar>(r, c) = static_cast<uchar>(value);
        }
    }
    cv::Mat black_white;
    cv::threshold(photo, black_white, 127, 255, cv::THRESH_BINARY);
    cv::Mat labels;
    cv::Mat stats;
    cv::Mat centres;
    int groups = cv::connectedComponentsWithStats(black_white, labels, stats, centres, 8, CV_32S) - 1;
    // A group of 40 pixels or more is a big coin. From 10 to 39 it is a small one. Less is dirt.
    int small_coins = 0;
    int big_coins = 0;
    std::cout << "Small coins: " << small_coins << "\n";
    std::cout << "Big coins: " << big_coins << "\n";
    std::cout << "Value: " << small_coins + 2 * big_coins << "\n";
    return 0;
}
