#include <iostream>

int main() {
    cv::Mat part = cv::Mat::zeros(3, 3, CV_8UC1);
    std::cout << part.rows << "\n";
    return 0;
}
