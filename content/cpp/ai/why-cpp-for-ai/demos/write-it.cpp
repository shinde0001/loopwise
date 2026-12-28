#include <iomanip>
#include <iostream>

int main() {
    const int pictures_per_second = 30;
    const int cameras = 4;
    const int width = 1920;
    const int height = 1080;

    const long long pixels_per_second =
        static_cast<long long>(cameras) * pictures_per_second * width * height;
    const double ms_per_picture = 1000.0 / pictures_per_second;

    std::cout << std::fixed << std::setprecision(1);
    std::cout << cameras << " cameras, " << pictures_per_second << " pictures per second each\n";
    std::cout << "one picture every " << ms_per_picture << " ms\n";
    std::cout << "pixels to look at every second: " << pixels_per_second << "\n";
    return 0;
}
