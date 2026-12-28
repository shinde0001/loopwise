#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>
#include <vector>

int main() {
    cv::Mat shapes = cv::Mat::zeros(6, 6, CV_8UC1);
    cv::rectangle(shapes, cv::Point(1, 1), cv::Point(4, 4), cv::Scalar(255), cv::FILLED);

    std::vector<std::vector<cv::Point>> few;
    std::vector<std::vector<cv::Point>> all;
    cv::findContours(shapes, few, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    cv::findContours(shapes, all, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_NONE);
    std::cout << "simple: " << few[0].size() << " points\n";
    std::cout << "none:   " << all[0].size() << " points\n";
    for (const cv::Point& p : few[0]) {
        std::cout << "(" << p.x << ", " << p.y << ") ";
    }
    std::cout << "\n";
    return 0;
}
