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
    cv::findContours(shapes, outlines, tree, cv::RETR_CCOMP, cv::CHAIN_APPROX_SIMPLE);
    int solid = 0;
    int holes = 0;
    for (std::size_t i = 0; i < outlines.size(); ++i) {
        if (tree[i][3] < 0) {
            ++solid;
        } else {
            ++holes;
        }
    }
    std::cout << "Parts: " << solid << ", holes: " << holes << "\n";
    return 0;
}
