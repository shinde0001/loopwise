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
    // Make a picture of only 0 and 255 (limit 127), then find the outer outlines.
    std::vector<std::vector<cv::Point>> outlines;
    std::cout << "Shapes: " << outlines.size() << "\n";
    return 0;
}
