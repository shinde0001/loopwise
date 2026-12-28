#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat table(16, 24, CV_8UC1, cv::Scalar(30));
    cv::circle(table, cv::Point(4, 4), 3, cv::Scalar(200), cv::FILLED);
    cv::circle(table, cv::Point(13, 5), 4, cv::Scalar(200), cv::FILLED);
    cv::circle(table, cv::Point(5, 12), 3, cv::Scalar(200), cv::FILLED);
    table.at<uchar>(14, 20) = 255;

    cv::Mat shapes;
    cv::threshold(table, shapes, 127, 255, cv::THRESH_BINARY);
    cv::Mat labels;
    cv::Mat stats;
    cv::Mat centres;
    int groups = cv::connectedComponentsWithStats(shapes, labels, stats, centres, 8, CV_32S) - 1;
    int total = 0;
    for (int label = 1; label <= groups; ++label) {
        total += stats.at<int>(label, cv::CC_STAT_AREA);
    }
    std::cout << "groups: " << groups << "\n";
    std::cout << "pixels in all groups: " << total << "\n";
    std::cout << "mean area: " << total / groups << "\n";
    return 0;
}
