#include <opencv2/core.hpp>
#include <iostream>

int main() {
    cv::Mat across(1, 2, CV_32FC1);
    cv::Mat down(1, 2, CV_32FC1);
    across.at<float>(0, 0) = 300.0F;
    down.at<float>(0, 0) = 400.0F;
    across.at<float>(0, 1) = 0.0F;
    down.at<float>(0, 1) = -90.0F;

    cv::Mat strength;
    cv::magnitude(across, down, strength);
    std::cout << strength.at<float>(0, 0) << " " << strength.at<float>(0, 1) << "\n";
    return 0;
}
