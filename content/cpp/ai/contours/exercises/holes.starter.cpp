#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iostream>
#include <vector>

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
    cv::Mat shapes;
    cv::threshold(photo, shapes, 127, 255, cv::THRESH_BINARY);
    std::vector<std::vector<cv::Point>> outlines;
    std::vector<cv::Vec4i> tree;
    cv::findContours(shapes, outlines, tree, cv::RETR_EXTERNAL, cv::CHAIN_APPROX_SIMPLE);
    // Each contour has a parent in tree[i][3]: -1 means no parent. Count the two kinds.
    int solid = 0;
    int holes = 0;
    std::cout << "Parts: " << solid << ", holes: " << holes << "\n";
    return 0;
}
