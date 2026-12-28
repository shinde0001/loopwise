#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>

int main() {
    cv::Mat table(14, 20, CV_8UC1, cv::Scalar(30));
    cv::circle(table, cv::Point(5, 5), 3, cv::Scalar(200), cv::FILLED);
    cv::circle(table, cv::Point(14, 8), 3, cv::Scalar(200), cv::FILLED);
    table.at<uchar>(12, 3) = 240;
    table.at<uchar>(2, 17) = 240;
    table.at<uchar>(2, 18) = 240;
    table.at<uchar>(12, 9) = 240;
    table.at<uchar>(12, 10) = 240;
    table.at<uchar>(13, 9) = 240;

    cv::Mat shapes;
    cv::threshold(table, shapes, 127, 255, cv::THRESH_BINARY);
    cv::Mat labels;
    cv::Mat stats;
    cv::Mat centres;
    int groups = cv::connectedComponentsWithStats(shapes, labels, stats, centres, 8, CV_32S) - 1;
    for (int smallest : {1, 2, 4, 30}) {
        int counted = 0;
        for (int label = 1; label <= groups; ++label) {
            if (stats.at<int>(label, cv::CC_STAT_AREA) >= smallest) {
                ++counted;
            }
        }
        std::cout << "smallest area " << smallest << ": " << counted << " counted\n";
    }
    return 0;
}
