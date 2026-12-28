#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat table(12, 20, CV_8UC1, cv::Scalar(30));
    cv::circle(table, cv::Point(5, 6), 4, cv::Scalar(200), cv::FILLED);
    cv::circle(table, cv::Point(13, 6), 4, cv::Scalar(200), cv::FILLED);
    cv::Mat shapes;
    cv::threshold(table, shapes, 100, 255, cv::THRESH_BINARY);

    cv::Mat labels;
    cv::Mat stats;
    cv::Mat centres;
    int before = cv::connectedComponentsWithStats(shapes, labels, stats, centres, 8, CV_32S) - 1;
    std::cout << "groups: " << before << ", area " << stats.at<int>(1, cv::CC_STAT_AREA) << "\n";

    cv::Mat smaller;
    cv::erode(shapes, smaller, cv::getStructuringElement(cv::MORPH_RECT, cv::Size(3, 3)));
    int after = cv::connectedComponentsWithStats(smaller, labels, stats, centres, 8, CV_32S) - 1;
    std::cout << "after erode: " << after << " groups, areas " << stats.at<int>(1, cv::CC_STAT_AREA)
              << " and " << stats.at<int>(2, cv::CC_STAT_AREA) << "\n";
    return 0;
}
