#include <opencv2/core.hpp>
#include <opencv2/imgproc.hpp>
#include <iomanip>
#include <iostream>

void show(const cv::Mat& grey) {
    for (int r = 0; r < grey.rows; ++r) {
        for (int c = 0; c < grey.cols; ++c) {
            std::cout << std::setw(4) << static_cast<int>(grey.at<uchar>(r, c));
        }
        std::cout << "\n";
    }
}

int main() {
    cv::Mat part = cv::Mat::zeros(5, 8, CV_8UC1);
    cv::rectangle(part, cv::Point(1, 1), cv::Point(6, 3), cv::Scalar(200), cv::FILLED);
    part.at<uchar>(2, 4) = 40;

    std::cout << part.rows << " rows, " << part.cols << " columns, " << part.channels() << " channel\n";
    std::cout << "bytes: " << part.total() * part.elemSize() << "\n";
    show(part);

    std::cout << "pixel at row 2, column 4: " << static_cast<int>(part.at<uchar>(2, 4)) << "\n";
    cv::Mat metal = part(cv::Rect(1, 1, 6, 3));
    double darkest = 0.0;
    double brightest = 0.0;
    cv::Point where;
    cv::minMaxLoc(metal, &darkest, &brightest, &where);
    std::cout << "metal: darkest " << darkest << " at column " << where.x + 1 << ", row " << where.y + 1 << "\n";
    std::cout << "metal: brightest " << brightest << "\n";
    std::cout << std::fixed << std::setprecision(2) << "mean brightness: " << cv::mean(part)[0] << "\n";
    return 0;
}
