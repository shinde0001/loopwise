#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>
#include <vector>

int main() {
    cv::Mat shapes = cv::Mat::zeros(9, 9, CV_8UC1);
    cv::rectangle(shapes, cv::Point(1, 1), cv::Point(7, 7), cv::Scalar(255), cv::FILLED);
    cv::rectangle(shapes, cv::Point(3, 3), cv::Point(5, 5), cv::Scalar(0), cv::FILLED);

    std::vector<std::vector<cv::Point>> outer;
    std::vector<std::vector<cv::Point>> both;
    std::vector<cv::Vec4i> tree;
    cv::findContours(shapes, outer, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    cv::findContours(shapes, both, tree, cv::RETR_CCOMP, cv::CHAIN_APPROX_SIMPLE);

    std::cout << "external: " << outer.size() << "\n";
    std::cout << "with holes: " << both.size() << "\n";
    for (std::size_t i = 0; i < both.size(); ++i) {
        std::cout << "contour " << i << (tree[i][3] < 0 ? ": outside\n" : ": hole\n");
    }
    return 0;
}
