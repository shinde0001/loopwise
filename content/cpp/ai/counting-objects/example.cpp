#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat table(19, 32, CV_8UC1, cv::Scalar(30));
    cv::circle(table, cv::Point(4, 4), 3, cv::Scalar(200), cv::FILLED);
    cv::circle(table, cv::Point(13, 4), 3, cv::Scalar(200), cv::FILLED);
    cv::circle(table, cv::Point(24, 5), 4, cv::Scalar(190), cv::FILLED);
    cv::circle(table, cv::Point(7, 13), 4, cv::Scalar(190), cv::FILLED);
    cv::circle(table, cv::Point(22, 14), 3, cv::Scalar(200), cv::FILLED);
    table.at<uchar>(2, 30) = 255;
    table.at<uchar>(16, 14) = 240;
    table.at<uchar>(17, 28) = 240;
    table.at<uchar>(17, 29) = 240;

    cv::Mat black_white;
    double limit = cv::threshold(table, black_white, 0, 255, cv::THRESH_BINARY | cv::THRESH_OTSU);
    std::cout << "limit chosen: " << limit << "\n";

    cv::Mat labels;
    cv::Mat stats;
    cv::Mat centres;
    int groups = cv::connectedComponentsWithStats(black_white, labels, stats, centres, 8, CV_32S) - 1;
    std::cout << "groups of white pixels: " << groups << "\n";

    int coins = 0;
    for (int label = 1; label <= groups; ++label) {
        int area = stats.at<int>(label, cv::CC_STAT_AREA);
        bool is_coin = area >= 10;
        std::cout << "group " << label << ": area " << area << (is_coin ? ", coin\n" : ", dirt\n");
        if (is_coin) {
            ++coins;
        }
    }
    std::cout << "coins: " << coins << "\n";
    return 0;
}
