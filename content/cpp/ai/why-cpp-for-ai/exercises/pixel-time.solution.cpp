#include <iomanip>
#include <iostream>

// The user types pictures per second, width and height (all at least 1).
// Print the nanoseconds that one pixel may take, with one digit after the point.
// One second has 1000000000 nanoseconds.
int main() {
    int pictures_per_second = 0;
    int width = 0;
    int height = 0;
    std::cin >> pictures_per_second >> width >> height;
    double pixels_per_second = 1.0 * pictures_per_second * width * height;
    double ns_per_pixel = 1'000'000'000.0 / pixels_per_second;
    std::cout << std::fixed << std::setprecision(1);
    std::cout << ns_per_pixel << " ns per pixel\n";
    return 0;
}
