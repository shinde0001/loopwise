#include <cstdint>
#include <iomanip>
#include <iostream>
#include <vector>

int main() {
    const int pictures_per_second = 30;
    const int width = 1920;
    const int height = 1080;
    const int pixels = width * height;

    const double budget_ms = 1000.0 / pictures_per_second;
    const double budget_ns = budget_ms * 1'000'000.0;
    const double ns_per_pixel = budget_ns / pixels;

    std::vector<std::uint8_t> picture(pixels, 0);
    for (int i = 0; i < pixels; ++i) {
        picture[i] = static_cast<std::uint8_t>((i * 7 + i / width) % 256);
    }
    int bright = 0;
    for (std::uint8_t value : picture) {
        if (value > 200) {
            ++bright;
        }
    }

    std::cout << std::fixed << std::setprecision(1);
    std::cout << "time for one picture: " << budget_ms << " ms\n";
    std::cout << "pixels in one picture: " << pixels << "\n";
    std::cout << "time for one pixel: " << ns_per_pixel << " ns\n";
    std::cout << "bright pixels: " << bright << "\n";
    std::cout << "bytes as 8-bit numbers: " << picture.size() << "\n";
    std::cout << "bytes as floats: " << picture.size() * sizeof(float) << "\n";
    return 0;
}
