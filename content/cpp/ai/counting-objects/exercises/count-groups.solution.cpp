#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    int smallest = 0;
    std::cin >> smallest;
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
    int coins = 0;
    for (int label = 1; label <= groups; ++label) {
        if (stats.at<int>(label, cv::CC_STAT_AREA) >= smallest) {
            ++coins;
        }
    }
    std::cout << "Groups: " << groups << "\n";
    std::cout << "Coins: " << coins << "\n";
    return 0;
}
